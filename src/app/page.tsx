import { Suspense } from "react";
import { getPosts, getCategories } from "@/lib/api";
import { HeroSection } from "@/components/HeroSection";
import { PostGrid } from "/components/PostGrid";
import { CategoryCloud } from "@/components/CategoryCloud";
import { StatsSection } from "@/components/StatsSection";
import { FeaturedPosts } from "@/components/FeaturedPosts";
import { NewsletterSignup } from "@/components/NewsletterSignup";
import SnowFlakeDivider from "@/components/snow/SnowFlakeDivider";

export default async function HomePage() {
  const [posts, categories] = await Promise.all([
    getPosts({ published: true, limit: 12 }),
    getCategories()
  ]);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <HeroSection />
      
      {/* Featured Posts */}
      <section className="py-16">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gradient mb-4">
              精选文章
            </h2>
            <p className="text-lg text-snow-600 dark:text-snow-400 max-w-2xl mx-auto">
              深入探索网络安全的前沿技术，分享实战经验与独到见解
            </p>
          </div>
          
          <Suspense fallback={<div className="snow-loading min-h-[400px]" />}>
            <FeaturedPosts posts={posts.slice(0, 3)} />
          </Suspense>
        </div>
      </section>

      <SnowFlakeDivider size="lg" animated />

      {/* Latest Posts */}
      <section className="py-16">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gradient mb-4">
              最新发布
            </h2>
            <p className="text-lg text-snow-600 dark:text-snow-400">
              保持更新，掌握最新的安全动态
            </p>
          </div>
          
          <Suspense fallback={<div className="snow-loading min-h-[400px]" />}>
            <PostGrid posts={posts} />
          </Suspense>
        </div>
      </section>

      <SnowFlakeDivider size="lg" animated />

      {/* Categories */}
      <section className="py-16 bg-snow-100/50 dark:bg-night-800/50">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gradient mb-4">
              分类浏览
            </h2>
            <p className="text-lg text-snow-600 dark:text-snow-400">
              按主题探索我们的技术文章
            </p>
          </div>
          
          <Suspense fallback={<div className="snow-loading min-h-[200px]" />}>
            <CategoryCloud categories={categories} />
          </Suspense>
        </div>
      </section>

      <SnowFlakeDivider size="lg" animated />

      {/* Stats Section */}
      <section className="py-16">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gradient mb-4">
              数据概览
            </h2>
            <p className="text-lg text-snow-600 dark:text-snow-400">
              我们的技术沉淀与社区成长
            </p>
          </div>
          
          <StatsSection />
        </div>
      </section>

      <SnowFlakeDivider size="lg" animated />

      {/* Newsletter */}
      <section className="py-16 bg-snow-100/50 dark:bg-night-800/50">
        <div className="container-custom">
          <NewsletterSignup />
        </div>
      </section>
    </div>
  );
}