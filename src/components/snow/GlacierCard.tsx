"use client";

import React from "react";
import { cn } from "@/lib/utils";

interface GlacierCardProps {
  children: React.ReactNode;
  className?: string;
  title?: string;
  subtitle?: string;
  icon?: React.ReactNode;
  interactive?: boolean;
  glow?: boolean;
  padding?: "sm" | "md" | "lg";
}

export default function GlacierCard({
  children,
  className,
  title,
  subtitle,
  icon,
  interactive = true,
  glow = false,
  padding = "md"
}: GlacierCardProps) {
  const paddingClasses = {
    sm: "p-4",
    md: "p-6",
    lg: "p-8"
  };

  return (
    <div
      className={cn(
        "relative group",
        className
      )}
    >
      {/* Glass morphism background */}
      <div
        className={cn(
          "relative z-10",
          "glass backdrop-blur-xl",
          "border border-white/10",
          "rounded-2xl",
          paddingClasses[padding],
          interactive && [
            "transition-all duration-300",
            "hover:border-white/20 hover:shadow-ice",
            "hover:-translate-y-1"
          ],
          glow && "shadow-ice animate-ice-glow"
        )}
      >
        {/* Header section */}
        {(title || subtitle || icon) && (
          <div className="flex items-start gap-4 mb-6">
            {icon && (
              <div className="flex-shrink-0 text-ice-400 group-hover:text-ice-300 transition-colors">
                {icon}
              </div>
            )}
            
            {(title || subtitle) && (
              <div className="flex-1">
                {title && (
                  <h3 className="text-lg font-semibold text-snow-800 dark:text-snow-200 mb-1">
                    {title}
                  </h3>
                )}
                {subtitle && (
                  <p className="text-sm text-snow-600 dark:text-snow-400">
                    {subtitle}
                  </p>
                )}
              </div>
            )}
          </div>
        )}

        {/* Content */}
        <div className="text-snow-700 dark:text-snow-300">
          {children}
        </div>
      </div>

      {/* Decorative elements */}
      <div className="absolute -inset-1 bg-gradient-to-r from-ice-500/10 to-transparent rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      
      {/* Corner accents */}
      <div className="absolute top-2 right-2 w-2 h-2 border-t-2 border-r-2 border-ice-400/30 rounded-tr-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      <div className="absolute bottom-2 left-2 w-2 h-2 border-b-2 border-l-2 border-ice-400/30 rounded-bl-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
    </div>
  );
}

// Specialized CVE card component
export function CVECard({
  cveId,
  title,
  severity,
  description,
  publishedDate,
  className
}: {
  cveId: string;
  title: string;
  severity: "low" | "medium" | "high" | "critical";
  description: string;
  publishedDate: string;
  className?: string;
}) {
  const severityConfig = {
    low: { color: "text-green-400", bgColor: "bg-green-400/10", label: "低危" },
    medium: { color: "text-yellow-400", bgColor: "bg-yellow-400/10", label: "中危" },
    high: { color: "text-orange-400", bgColor: "bg-orange-400/10", label: "高危" },
    critical: { color: "text-danger-400", bgColor: "bg-danger-400/10", label: "严重" }
  };

  const config = severityConfig[severity];

  return (
    <GlacierCard
      className={className}
      glow
      padding="md"
    >
      <div className="space-y-4">
        {/* CVE ID and severity */}
        <div className="flex items-start justify-between gap-4">
          <div>
            <h4 className="font-mono text-sm text-ice-400 mb-1">
              {cveId}
            </h4>
            <h3 className="font-semibold text-snow-800 dark:text-snow-200">
              {title}
            </h3>
          </div>
          
          <div className={cn(
            "px-3 py-1 rounded-full text-xs font-medium",
            config.color,
            config.bgColor
          )}>
            {config.label}
          </div>
        </div>

        {/* Description */}
        <p className="text-sm text-snow-600 dark:text-snow-400 leading-relaxed">
          {description}
        </p>

        {/* Footer */}
        <div className="flex items-center justify-between text-xs text-snow-500 dark:text-snow-500">
          <span>发布时间: {publishedDate}</span>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-ice-400 rounded-full animate-pulse" />
            <span>活跃</span>
          </div>
        </div>
      </div>
    </GlacierCard>
  );
}

// Stats card component
export function StatsCard({
  label,
  value,
  icon,
  trend,
  trendDirection,
  className
}: {
  label: string;
  value: string | number;
  icon: React.ReactNode;
  trend?: number;
  trendDirection?: "up" | "down";
  className?: string;
}) {
  const trendConfig = {
    up: { color: "text-green-400", symbol: "↗" },
    down: { color: "text-danger-400", symbol: "↘" }
  };

  return (
    <GlacierCard
      className={className}
      interactive
      padding="lg"
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-snow-600 dark:text-snow-400 mb-1">
            {label}
          </p>
          <p className="text-2xl font-bold text-snow-800 dark:text-snow-200">
            {value}
          </p>
          
          {trend !== undefined && trendDirection && (
            <div className={cn(
              "flex items-center gap-1 mt-2 text-xs",
              trendConfig[trendDirection].color
            )}>
              <span>{trendConfig[trendDirection].symbol}</span>
              <span>{Math.abs(trend)}%</span>
            </div>
          )}
        </div>
        
        <div className="text-ice-400">
          {icon}
        </div>
      </div>
    </GlacierCard>
  );
}