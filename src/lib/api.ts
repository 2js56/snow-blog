import { prisma } from "./prisma";
import { Post, Category, Tag, User, Comment, SiteConfig } from "@/types";
import { calculateReadingTime, generateSlug } from "./utils";

// Posts
export async function getPosts({
  published = true,
  limit = 10,
  page = 1,
  category,
  tag,
  author,
  search,
  sortBy = "createdAt",
  order = "desc"
}: {
  published?: boolean;
  limit?: number;
  page?: number;
  category?: string;
  tag?: string;
  author?: string;
  search?: string;
  sortBy?: "createdAt" | "updatedAt" | "publishedAt" | "views" | "title";
  order?: "asc" | "desc";
} = {}): Promise<Post[]> {
  try {
    const posts = await prisma.post.findMany({
      where: {
        published: published ? true : undefined,
        categories: category ? { some: { slug: category } } : undefined,
        tags: tag ? { some: { slug: tag } } : undefined,
        author: author ? { email: author } : undefined,
        OR: search ? [
          { title: { contains: search, mode: "insensitive" } },
          { content: { contains: search, mode: "insensitive" } },
          { excerpt: { contains: search, mode: "insensitive" } }
        ] : undefined
      },
      include: {
        author: true,
        categories: true,
        tags: true,
        _count: {
          select: { comments: true }
        }
      },
      orderBy: {
        [sortBy]: order
      },
      take: limit,
      skip: (page - 1) * limit
    });

    return posts as Post[];
  } catch (error) {
    console.error("Failed to fetch posts:", error);
    return [];
  }
}

export async function getPostBySlug(slug: string): Promise<Post | null> {
  try {
    const post = await prisma.post.findUnique({
      where: { slug },
      include: {
        author: true,
        categories: true,
        tags: true,
        comments: {
          where: { approved: true },
          include: {
            author: true,
            replies: true
          }
        }
      }
    });

    if (!post) return null;

    // Increment view count
    await prisma.post.update({
      where: { id: post.id },
      data: { views: { increment: 1 } }
    });

    return post as Post;
  } catch (error) {
    console.error("Failed to fetch post:", error);
    return null;
  }
}

export async function createPost(data: {
  title: string;
  content: string;
  excerpt?: string;
  coverImage?: string;
  published?: boolean;
  authorId: string;
  categoryIds?: string[];
  tagNames?: string[];
}): Promise<Post | null> {
  try {
    const slug = generateSlug(data.title);
    const readingTime = calculateReadingTime(data.content);

    // Create or connect tags
    const tagConnections = data.tagNames?.map(name => ({
      connectOrCreate: {
        where: { slug: generateSlug(name) },
        create: { name, slug: generateSlug(name) }
      }
    })) || [];

    const post = await prisma.post.create({
      data: {
        ...data,
        slug,
        readingTime,
        publishedAt: data.published ? new Date() : undefined,
        categories: data.categoryIds ? {
          connect: data.categoryIds.map(id => ({ id }))
        } : undefined,
        tags: {
          connectOrCreate: tagConnections
        }
      },
      include: {
        author: true,
        categories: true,
        tags: true
      }
    });

    return post as Post;
  } catch (error) {
    console.error("Failed to create post:", error);
    return null;
  }
}

// Categories
export async function getCategories(): Promise<Category[]> {
  try {
    const categories = await prisma.category.findMany({
      include: {
        _count: {
          select: { posts: true }
        },
        parent: true,
        children: true
      },
      orderBy: { order: "asc" }
    });

    return categories as Category[];
  } catch (error) {
    console.error("Failed to fetch categories:", error);
    return [];
  }
}

export async function getCategoryBySlug(slug: string): Promise<Category | null> {
  try {
    const category = await prisma.category.findUnique({
      where: { slug },
      include: {
        posts: {
          where: { published: true },
          include: { author: true }
        },
        parent: true,
        children: true
      }
    });

    return category as Category;
  } catch (error) {
    console.error("Failed to fetch category:", error);
    return null;
  }
}

// Tags
export async function getTags(): Promise<Tag[]> {
  try {
    const tags = await prisma.tag.findMany({
      include: {
        _count: {
          select: { posts: true }
        }
      },
      orderBy: { name: "asc" }
    });

    return tags as Tag[];
  } catch (error) {
    console.error("Failed to fetch tags:", error);
    return [];
  }
}

// Comments
export async function getComments(postId: string): Promise<Comment[]> {
  try {
    const comments = await prisma.comment.findMany({
      where: { 
        postId,
        approved: true,
        parentId: null 
      },
      include: {
        replies: {
          where: { approved: true },
          include: { author: true }
        },
        author: true
      },
      orderBy: { createdAt: "desc" }
    });

    return comments as Comment[];
  } catch (error) {
    console.error("Failed to fetch comments:", error);
    return [];
  }
}

export async function createComment(data: {
  content: string;
  authorName: string;
  authorEmail: string;
  authorWebsite?: string;
  postId: string;
  parentId?: string;
}): Promise<Comment | null> {
  try {
    const comment = await prisma.comment.create({
      data: {
        ...data,
        approved: false // Comments require approval
      },
      include: {
        author: true,
        replies: true
      }
    });

    return comment as Comment;
  } catch (error) {
    console.error("Failed to create comment:", error);
    return null;
  }
}

// Site Config
export async function getSiteConfig(): Promise<SiteConfig> {
  try {
    const config = await prisma.siteConfig.findFirst();
    
    if (!config) {
      // Return default config if none exists
      return {
        siteName: "雪影白帽",
        siteDescription: "清冷白雪系网络安全博客",
        siteUrl: "http://localhost:3000",
        heroTitle: "雪影白帽",
        heroSubtitle: "清冷白雪系网络安全博客",
        aboutContent: "关于我们...",
        footerCopyright: "© 2024 雪影白帽. All rights reserved.",
        defaultBgmVolume: 30,
        enableAudioEffects: true
      };
    }

    return config as SiteConfig;
  } catch (error) {
    console.error("Failed to fetch site config:", error);
    return {
      siteName: "雪影白帽",
      siteDescription: "清冷白雪系网络安全博客",
      siteUrl: "http://localhost:3000",
      heroTitle: "雪影白帽",
      heroSubtitle: "清冷白雪系网络安全博客",
      aboutContent: "关于我们...",
      footerCopyright: "© 2024 雪影白帽. All rights reserved.",
      defaultBgmVolume: 30,
      enableAudioEffects: true
    };
  }
}

export async function updateSiteConfig(data: Partial<SiteConfig>): Promise<SiteConfig | null> {
  try {
    const config = await prisma.siteConfig.upsert({
      where: { id: "default" },
      update: data,
      create: { id: "default", ...data }
    });

    return config as SiteConfig;
  } catch (error) {
    console.error("Failed to update site config:", error);
    return null;
  }
}

// Stats
export async function getStats(): Promise<{
  totalPosts: number;
  totalViews: number;
  totalComments: number;
  totalCategories: number;
}> {
  try {
    const [
      totalPosts,
      totalViews,
      totalComments,
      totalCategories
    ] = await Promise.all([
      prisma.post.count({ where: { published: true } }),
      prisma.post.aggregate({
        where: { published: true },
        _sum: { views: true }
      }),
      prisma.comment.count({ where: { approved: true } }),
      prisma.category.count()
    ]);

    return {
      totalPosts,
      totalViews: totalViews._sum.views || 0,
      totalComments,
      totalCategories
    };
  } catch (error) {
    console.error("Failed to fetch stats:", error);
    return {
      totalPosts: 0,
      totalViews: 0,
      totalComments: 0,
      totalCategories: 0
    };
  }
}

// Search
export async function searchPosts(query: string): Promise<Post[]> {
  try {
    const posts = await prisma.post.findMany({
      where: {
        published: true,
        OR: [
          { title: { contains: query, mode: "insensitive" } },
          { content: { contains: query, mode: "insensitive" } },
          { excerpt: { contains: query, mode: "insensitive" } },
          { tags: { some: { name: { contains: query, mode: "insensitive" } } } }
        ]
      },
      include: {
        author: true,
        categories: true,
        tags: true
      },
      orderBy: { createdAt: "desc" }
    });

    return posts as Post[];
  } catch (error) {
    console.error("Failed to search posts:", error);
    return [];
  }
}