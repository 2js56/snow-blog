"use client";

import React from "react";
import { motion } from "framer-motion";
import { Post } from "@/types";
import { formatDate } from "@/lib/utils";
import { useAudio } from "./AudioProvider";
import { useHoverSound, useClickSound } from "@/hooks/useAudioSystem";
import { Eye, Clock, MessageCircle } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

interface PostCardProps {
  post: Post;
  className?: string;
}

export function PostCard({ post, className }: PostCardProps) {
  const { playEffect } = useAudio();
  const { playHoverSound } = useHoverSound();
  const { playClickSound } = useClickSound();

  const handleClick = () => {
    playClickSound();
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3 }}
      className={cn(
        "group relative glass backdrop-blur-xl",
        "border border-white/10",
        "rounded-2xl overflow-hidden",
        "hover:border-white/20 hover:shadow-ice",
        "transition-all duration-300",
        className
      )}
      onMouseEnter={playHoverSound}
    >
      {/* Cover Image */}
      {post.coverImage && (
        <div className="relative h-48 overflow-hidden">
          <Image
            src={post.coverImage}
            alt={post.title}
            fill
            className="object-cover group-hover:scale-110 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
          
          {/* Category badges */}
          <div className="absolute top-4 left-4 flex flex-wrap gap-2">
            {post.categories.slice(0, 2).map((category) => (
              <span
                key={category.id}
                className="px-2 py-1 text-xs font-medium bg-ice-500/90 text-white rounded-full"
                style={{ backgroundColor: category.color }}
              >
                {category.name}
              </span>
            ))}
          </div>
        </div>
      )}

      <div className="p-6">
        {/* Title */}
        <h2 className="text-xl font-bold text-snow-800 dark:text-snow-200 mb-3 line-clamp-2">
          <Link
            href={`/posts/${post.slug}`}
            onClick={handleClick}
            className="hover:text-ice-500 transition-colors"
          >
            {post.title}
          </Link>
        </h2>

        {/* Excerpt */}
        <p className="text-snow-600 dark:text-snow-400 mb-4 line-clamp-3">
          {post.excerpt}
        </p>

        {/* Meta info */}
        <div className="flex items-center justify-between text-sm text-snow-500 dark:text-snow-500 mb-4">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              {post.readingTime}分钟
            </span>
            <span className="flex items-center gap-1">
              <Eye className="w-4 h-4" />
              {post.views}
            </span>
          </div>
          
          <span>
            {formatDate(post.createdAt)}
          </span>
        </div>

        {/* Tags */}
        {post.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-4">
            {post.tags.slice(0, 3).map((tag) => (
              <span
                key={tag.id}
                className="px-2 py-1 text-xs bg-snow-100 dark:bg-night-700 text-snow-600 dark:text-snow-400 rounded-full"
              >
                #{tag.name}
              </span>
            ))}
          </div>
        )}

        {/* Author */}
        <div className="flex items-center gap-3 pt-4 border-t border-snow-200 dark:border-night-600">
          {post.author.image && (
            <Image
              src={post.author.image}
              alt={post.author.name || "Author"}
              width={32}
              height={32}
              className="rounded-full"
            />
          )}
          <div>
            <p className="text-sm font-medium text-snow-700 dark:text-snow-300">
              {post.author.name || "匿名作者"}
            </p>
            <p className="text-xs text-snow-500 dark:text-snow-500">
              {post.author.role === "admin" ? "管理员" : "作者"}
            </p>
          </div>
        </div>
      </div>

      {/* Hover effect overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-ice-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
    </motion.article>
  );
}

function cn(...classes: (string | undefined | null | boolean)[]): string {
  return classes.filter(Boolean).join(" ");
}