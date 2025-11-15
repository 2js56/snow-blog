"use client";

import React, { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { useAudio } from "./AudioProvider";

export function ProgressBar() {
  const [progress, setProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const pathname = usePathname();
  const { playEffect } = useAudio();

  useEffect(() => {
    let timer: NodeJS.Timeout;
    
    const startProgress = () => {
      setIsVisible(true);
      setProgress(0);
      
      // Simulate progress
      const interval = setInterval(() => {
        setProgress(prev => {
          if (prev >= 90) {
            clearInterval(interval);
            return prev;
          }
          return prev + 10;
        });
      }, 100);
      
      timer = setTimeout(() => {
        setProgress(100);
        setTimeout(() => {
          setIsVisible(false);
          setProgress(0);
        }, 300);
      }, 1000);
    };

    // Start progress on route change
    startProgress();
    playEffect("click");

    return () => {
      clearTimeout(timer);
    };
  }, [pathname, playEffect]);

  if (!isVisible) return null;

  return (
    <div className="fixed top-0 left-0 w-full h-1 bg-snow-200 z-50">
      <div 
        className="h-full bg-gradient-to-r from-ice-400 to-ice-600 transition-all duration-300 ease-out"
        style={{ 
          width: `${progress}%`,
          boxShadow: "0 0 10px rgba(0, 208, 255, 0.5)"
        }}
      />
    </div>
  );
}