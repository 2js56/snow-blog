"use client";

import React from "react";
import { motion } from "framer-motion";
import { useAudio } from "./AudioProvider";
import { useHoverSound, useClickSound } from "@/hooks/useAudioSystem";
import { cn } from "@/lib/utils";
import { ChevronRight } from "lucide-react";

export function HeroSection() {
  const { playEffect } = useAudio();
  const { playHoverSound } = useHoverSound();
  const { playClickSound } = useClickSound();

  const handleButtonClick = () => {
    playClickSound();
    const element = document.getElementById("featured-posts");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 bg-gradient-to-br from-snow-50 via-ice-50 to-snow-100 dark:from-night-900 dark:via-night-800 dark:to-night-900" />
      
      {/* Animated background elements */}
      <div className="absolute inset-0">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-ice-400/20 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -20, 0],
              opacity: [0.2, 0.8, 0.2],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 container-custom text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-4xl mx-auto"
        >
          {/* Main title */}
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            <span className="text-gradient">雪影</span>
            <span className="text-night-900 dark:text-snow-100">白帽</span>
          </h1>
          
          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="text-xl md:text-2xl text-snow-600 dark:text-snow-400 mb-8 leading-relaxed"
          >
            清冷白雪系网络安全博客
            <br />
            <span className="text-lg md:text-xl">
              探索数字世界的冰封秘境，守护网络安全的纯净之境
            </span>
          </motion.p>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: "easeOut"}
            className="text-lg text-snow-500 dark:text-snow-400 mb-12 max-w-2xl mx-auto"
          >
            在这里，我们分享前沿的安全研究、渗透测试技巧、
            漏洞分析经验，以及CTF比赛的精彩writeup。
            让每一行代码都如雪般纯净，让每一个漏洞都如冰般透明。
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <motion.button
              onClick={handleButtonClick}
              onMouseEnter={playHoverSound}
              onMouseDown={playClickSound}
              className={cn(
                "group relative px-8 py-4 rounded-xl font-medium",
                "bg-ice-500 text-white",
                "hover:bg-ice-600 hover:shadow-ice",
                "transition-all duration-300",
                "focus:outline-none focus:ring-2 focus:ring-ice-500 focus:ring-offset-2 focus:ring-offset-snow-50"
              )}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="flex items-center gap-2">
                探索文章
                <ChevronRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
              </span>
              
              {/* Glow effect */}
              <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-ice-400 to-ice-600 opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-300" />
            </motion.button>

            <motion.a
              href="/about"
              onMouseEnter={playHoverSound}
              onMouseDown={playClickSound}
              className={cn(
                "group px-8 py-4 rounded-xl font-medium",
                "border-2 border-ice-400 text-ice-400",
                "hover:bg-ice-400 hover:text-white",
                "transition-all duration-300",
                "focus:outline-none focus:ring-2 focus:ring-ice-400 focus:ring-offset-2 focus:ring-offset-snow-50"
              )}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              关于我们
            </motion.a>
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.2, ease: "easeOut" }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <div className="flex flex-col items-center gap-2 text-snow-500 dark:text-snow-400">
            <span className="text-sm">向下滚动</span>
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
              className="w-6 h-10 border-2 border-snow-400 dark:border-snow-600 rounded-full flex justify-center"
            >
              <motion.div
                animate={{ y: [2, 16, 2] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                className="w-1 h-3 bg-snow-400 dark:bg-snow-600 rounded-full mt-2"
              />
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}