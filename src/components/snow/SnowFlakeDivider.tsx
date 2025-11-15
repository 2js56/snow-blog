"use client";

import React from "react";
import { cn } from "@/lib/utils";

interface SnowFlakeDividerProps {
  className?: string;
  size?: "sm" | "md" | "lg";
  animated?: boolean;
  color?: string;
}

export default function SnowFlakeDivider({ 
  className, 
  size = "md", 
  animated = true,
  color = "currentColor"
}: SnowFlakeDividerProps) {
  const sizeClasses = {
    sm: "w-8 h-8",
    md: "w-12 h-12",
    lg: "w-16 h-16"
  };

  return (
    <div className={cn(
      "flex items-center justify-center my-8",
      className
    )}>
      <div className="relative">
        <svg
          className={cn(
            sizeClasses[size],
            animated && "animate-spin",
            "text-ice-400"
          )}
          viewBox="0 0 24 24"
          fill="none"
          stroke={color}
          strokeWidth="1"
          style={{ 
            animationDuration: animated ? "10s" : "0s",
            animationTimingFunction: "linear"
          }}
          aria-hidden="true"
        >
          {/* Main hexagon structure */}
          <path d="M12 2L14.5 7.5L20.5 9L17 14L18.5 20L12 17.5L5.5 20L7 14L3.5 9L9.5 7.5L12 2Z" />
          
          {/* Inner details */}
          <circle cx="12" cy="12" r="1" fill={color} />
          <path d="M12 2L12 22" strokeWidth="0.5" />
          <path d="M2 12L22 12" strokeWidth="0.5" />
          <path d="M6 6L18 18" strokeWidth="0.5" />
          <path d="M18 6L6 18" strokeWidth="0.5" />
          
          {/* Decorative circles */}
          <circle cx="7" cy="7" r="0.5" fill={color} />
          <circle cx="17" cy="7" r="0.5" fill={color} />
          <circle cx="7" cy="17" r="0.5" fill={color} />
          <circle cx="17" cy="17" r="0.5" fill={color} />
        </svg>
        
        {/* Glow effect */}
        <div className={cn(
          "absolute inset-0 rounded-full",
          "bg-ice-400/20 blur-xl",
          animated && "animate-pulse"
        )} />
      </div>
    </div>
  );
}

// Alternative simpler snowflake design
export function SimpleSnowFlake({ className, size = "md" }: SnowFlakeDividerProps) {
  const sizeClasses = {
    sm: "w-6 h-6",
    md: "w-8 h-8",
    lg: "w-10 h-10"
  };

  return (
    <div className={cn("flex items-center justify-center", className)}>
      <svg
        className={cn(sizeClasses[size], "text-ice-400")}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        aria-hidden="true"
      >
        <path d="M12 2L12 22" />
        <path d="M2 12L22 12" />
        <path d="M6 6L18 18" />
        <path d="M18 6L6 18" />
        <path d="M12 2L14.5 7.5L20.5 9L17 14L18.5 20L12 17.5L5.5 20L7 14L3.5 9L9.5 7.5L12 2Z" />
      </svg>
    </div>
  );
}