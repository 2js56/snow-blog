"use client";

import React, { useEffect, useRef, useState } from "react";
import { useAudio } from "./AudioProvider";

export function CursorProvider({ children }: { children: React.ReactNode }) {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isVisible, setIsVisible] = useState(true);
  const [showAurora, setShowAurora] = useState(false);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const { playEffect } = useAudio();

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
      setIsVisible(true);

      // Reset timeout for hiding cursor
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
      
      timeoutRef.current = setTimeout(() => {
        setIsVisible(false);
      }, 3000);
    };

    const handleMouseEnter = () => {
      setIsVisible(true);
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    window.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseenter", handleMouseEnter);
    document.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseenter", handleMouseEnter);
      document.removeEventListener("mouseleave", handleMouseLeave);
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  // Aurora cursor effect
  useEffect(() => {
    let auroraTimeout: NodeJS.Timeout;
    
    const showAuroraEffect = () => {
      setShowAurora(true);
      
      if (auroraTimeout) {
        clearTimeout(auroraTimeout);
      }
      
      auroraTimeout = setTimeout(() => {
        setShowAurora(false);
      }, 3000);
    };
    
    const interval = setInterval(() => {
      const isMoving = Math.random() > 0.7;
      if (!isMoving) {
        showAuroraEffect();
      }
    }, 5000);
    
    return () => {
      clearInterval(interval);
      if (auroraTimeout) {
        clearTimeout(auroraTimeout);
      }
    };
  }, []);

  return (
    <>
      {children}
      
      {/* Custom cursor */}
      <div
        className="custom-cursor"
        style={{
          left: `${mousePosition.x}px`,
          top: `${mousePosition.y}px`,
          opacity: isVisible ? 1 : 0,
          transform: `translate(-50%, -50%)`,
        }}
      />
      
      {/* Aurora cursor effect */}
      <div
        className={cn(
          "aurora-cursor",
          showAurora && "active"
        )}
        style={{
          left: `${mousePosition.x}px`,
          top: `${mousePosition.y}px`,
          transform: `translate(-50%, -50%)`,
        }}
      />
    </>
  );
}

function cn(...classes: (string | undefined | null | boolean)[]): string {
  return classes.filter(Boolean).join(" ");
}