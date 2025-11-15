export interface User {
  id: string;
  email: string;
  name?: string;
  image?: string;
  role: 'admin' | 'user';
  createdAt: Date;
  updatedAt: Date;
}

export interface Post {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  coverImage?: string;
  published: boolean;
  publishedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
  authorId: string;
  author: User;
  categories: Category[];
  tags: Tag[];
  readingTime: number;
  views: number;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description?: string;
  color: string;
  coverImage?: string;
  parentId?: string;
  parent?: Category;
  children: Category[];
  posts: Post[];
  order: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface Tag {
  id: string;
  name: string;
  slug: string;
  posts: Post[];
  createdAt: Date;
}

export interface SiteConfig {
  siteName: string;
  siteDescription: string;
  siteUrl: string;
  heroTitle: string;
  heroSubtitle: string;
  aboutContent: string;
  footerCopyright: string;
  logo?: string;
  favicon?: string;
  heroBackground?: string;
  defaultCoverImage?: string;
  notFoundImage?: string;
  defaultBgmVolume: number;
  enableAudioEffects: boolean;
  customCSS?: string;
}

export interface MediaFile {
  id: string;
  filename: string;
  originalName: string;
  mimeType: string;
  size: number;
  url: string;
  thumbnailUrl?: string;
  uploadedBy: string;
  uploadedAt: Date;
}

export interface Comment {
  id: string;
  content: string;
  authorName: string;
  authorEmail: string;
  authorWebsite?: string;
  postId: string;
  post: Post;
  parentId?: string;
  parent?: Comment;
  children: Comment[];
  approved: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface Session {
  user: {
    id: string;
    email: string;
    name?: string;
    image?: string;
    role: 'admin' | 'user';
  };
  expires: string;
}

export interface AudioState {
  isMuted: boolean;
  bgmVolume: number;
  currentTrack?: string;
  isPlaying: boolean;
}

export interface ThemeState {
  theme: 'light' | 'dark' | 'system';
  customCursor: boolean;
  reducedMotion: boolean;
}

export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginatedResponse<T = any> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface SearchParams {
  q?: string;
  category?: string;
  tag?: string;
  page?: string;
  limit?: string;
  sort?: 'createdAt' | 'updatedAt' | 'views' | 'title';
  order?: 'asc' | 'desc';
}

export interface MDXComponents {
  [key: string]: React.ComponentType<any>;
}

export interface SnowComponentProps {
  className?: string;
  style?: React.CSSProperties;
}

export interface DecorativeComponent extends SnowComponentProps {
  id?: string;
  animation?: boolean;
}

export type ToastType = 'success' | 'error' | 'warning' | 'info';

export interface ToastMessage {
  id: string;
  type: ToastType;
  title: string;
  message?: string;
  duration?: number;
}

export type RouteChangeCallback = (url: string) => void;