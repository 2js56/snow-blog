"use client";

import React from "react";
import { Post } from "@/types";
import { PostCard } from "./PostCard";
import { cn } from "@/lib/utils";

interface PostGridProps {
  posts: Post[];
  className?: string;
  columns?: 1 | 2 | 3 | 4;
  gap?: "sm" | "md" | "lg";
}

export function PostGrid({ 
  posts, 
  className, 
  columns = 3, 
  gap = "lg" 
}: PostGridProps) {
  const gridClasses = {
    1: "grid-cols-1",
    2: "grid-cols-1 md:grid-cols-2",
    3: "grid-cols-1 md:grid-cols-2 lg:grid-cols-3",
    4: "grid-cols-1 md:grid-cols-2 lg:grid-cols-4"
  };

  const gapClasses = {
    sm: "gap-4",
    md: "gap-6",
    lg: "gap-8"
  };

  if (posts.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-6xl mb-4">❄️</div>
        <h3 className="text-xl font-semibold text-snow-700 dark:text-snow-300 mb-2">
          暂无文章
        </h3>
        <p className="text-snow-600 dark:text-snow-400">
          雪还在下，文章即将发布...
        </p>
      </div>
    );
  }

  return (
    <div className={cn(
      "grid",
      gridClasses[columns],
      gapClasses[gap],
      className
    )}>
      {posts.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}
    </div>
  );
}