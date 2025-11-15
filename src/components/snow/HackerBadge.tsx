"use client";

import React from "react";
import { cn } from "@/lib/utils";

interface HackerBadgeProps {
  icon: React.ReactNode;
  label: string;
  variant?: "default" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  glow?: boolean;
  frozen?: boolean;
  className?: string;
}

export default function HackerBadge({
  icon,
  label,
  variant = "default",
  size = "md",
  glow = false,
  frozen = true,
  className
}: HackerBadgeProps) {
  const sizeClasses = {
    sm: "px-3 py-1 text-xs",
    md: "px-4 py-2 text-sm",
    lg: "px-6 py-3 text-base"
  };

  const variantClasses = {
    default: [
      "bg-ice-500/10 text-ice-400",
      "border border-ice-400/30",
      "hover:bg-ice-500/20 hover:border-ice-400/50"
    ],
    outline: [
      "bg-transparent text-ice-400",
      "border-2 border-ice-400/50",
      "hover:bg-ice-400/10 hover:border-ice-400/70"
    ],
    ghost: [
      "bg-transparent text-ice-400/70",
      "border border-transparent",
      "hover:bg-ice-400/10 hover:text-ice-400"
    ]
  };

  return (
    <div
      className={cn(
        "relative inline-flex items-center gap-2",
        "rounded-lg font-medium",
        "transition-all duration-300",
        "cursor-pointer select-none",
        sizeClasses[size],
        variantClasses[variant],
        glow && "shadow-ice animate-ice-glow",
        frozen && "backdrop-blur-sm",
        className
      )}
    >
      {/* Icon with freeze filter */}
      <div
        className={cn(
          "flex-shrink-0",
          "transition-transform duration-300",
          "group-hover:scale-110"
        )}
        style={{
          filter: frozen ? 
            "drop-shadow(0 0 4px rgba(0, 208, 255, 0.5)) drop-shadow(0 0 8px rgba(0, 208, 255, 0.3))" : 
            "none"
        }}
      >
        {icon}
      </div>

      {/* Label */}
      <span className="font-mono tracking-wider">{label}</span>

      {/* Frozen effect overlay */}
      {frozen && (
        <div
          className={cn(
            "absolute inset-0 rounded-lg pointer-events-none",
            "bg-gradient-to-br from-white/5 to-transparent",
            "opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          )}
        />
      )}

      {/* Hover glow */}
      <div
        className={cn(
          "absolute -inset-1 rounded-lg pointer-events-none",
          "bg-gradient-to-r from-ice-500/0 via-ice-500/10 to-ice-500/0",
          "opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-md"
        )}
      />
    </div>
  );
}

// Specialized security badges
export function SecurityBadge({ 
  type, 
  size = "md",
  className 
}: { 
  type: "firewall" | "encryption" | "secure" | "warning" | "info";
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const badges = {
    firewall: {
      icon: (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      ),
      label: "FIREWALL"
    },
    encryption: {
      icon: (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
        </svg>
      ),
      label: "ENCRYPTED"
    },
    secure: {
      icon: (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      label: "SECURE"
    },
    warning: {
      icon: (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
        </svg>
      ),
      label: "WARNING"
    },
    info: {
      icon: (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      label: "INFO"
    }
  };

  const badge = badges[type];

  return (
    <HackerBadge
      icon={badge.icon}
      label={badge.label}
      size={size}
      variant={type === "warning" ? "outline" : "default"}
      glow={type === "warning"}
      className={className}
    />
  );
}

// Tech stack badge
export function TechBadge({ 
  tech, 
  size = "md",
  className 
}: { 
  tech: "nextjs" | "react" | "typescript" | "tailwind" | "postgresql" | "docker";
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const techIcons = {
    nextjs: (
      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
        <path d="M11.572 0c-.176 0-.343.034-.508.077L.063 4.624c-.18.073-.312.22-.312.412v14.832c0 .198.134.345.312.418l10.907 4.54c.165.07.332.07.508.07.176 0 .343-.034.508-.07l10.907-4.54c.18-.073.312-.22.312-.418V5.036c0-.198-.134-.345-.312-.418L12.08.077A1.444 1.444 0 0011.572 0z" />
      </svg>
    ),
    react: (
      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
      </svg>
    ),
    typescript: (
      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
        <path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0H1.125zM8.493 15.29c0 1.965 1.15 2.883 2.88 2.883.93 0 1.6-.258 2.25-.738l.738.922c-.795.645-1.813.984-3.047.984-2.55 0-4.11-1.563-4.11-4.24 0-2.48 1.422-4.24 3.9-4.24 2.55 0 3.66 1.8 3.66 4.24v.258H8.493v.787zm3.117-1.563c0-1.2-.645-2.04-1.8-2.04-1.2 0-1.92.84-1.92 2.04h3.72z" />
      </svg>
    ),
    tailwind: (
      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12.001 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.666 10.618 15.027 12 18.001 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C16.337 6.382 14.976 4.8 12.001 4.8zM6.001 12c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624 1.397 1.757 2.758 3.139 5.712 3.139 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624-1.397-1.757-2.758-3.139-5.712-3.139z" />
      </svg>
    ),
    postgresql: (
      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
        <path d="M23.559 13.883c-.51-.372-1.5-.848-2.5-1.015.3-.138.5-.412.5-.912 0-.5-.2-.8-.5-.912.8-.2 1.5-.5 2-1 .5-.5.8-1.2.8-2 0-1-.3-1.8-.8-2.4-.5-.6-1.2-1-2-1.2-.8-.2-1.8-.3-2.8-.3-1 0-2 .1-2.8.3-.8.2-1.5.6-2 1.2-.5.6-.8 1.4-.8 2.4 0 .8.3 1.5.8 2 .5.5 1.2.8 2 1-.3.112-.5.412-.5.912s.2.774.5.912c-1 .167-1.99.643-2.5 1.015-1.1.8-1.7 2-1.7 3.3 0 1.5.6 2.7 1.7 3.6 1.1.9 2.7 1.4 4.8 1.4 2.1 0 3.7-.5 4.8-1.4 1.1-.9 1.7-2.1 1.7-3.6 0-1.3-.6-2.5-1.7-3.3z" />
      </svg>
    ),
    docker: (
      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
        <path d="M13.983 11.078h2.119a.186.186 0 00.186-.185V9.006a.186.186 0 00-.186-.186h-2.119a.186.186 0 00-.186.186v1.888c0 .102.084.185.186.185zm-2.954-5.43h2.118a.186.186 0 00.186-.186V3.574a.186.186 0 00-.186-.185h-2.118a.185.185 0 00-.185.185v1.888c0 .102.083.185.185.185zm0 2.716h2.118a.187.187 0 00.186-.186V6.29a.186.186 0 00-.186-.185h-2.118a.185.185 0 00-.185.185v1.888c0 .102.083.184.185.184zm-2.93 0h2.12a.186.186 0 00.185-.186V6.29a.185.185 0 00-.185-.185h-2.12a.185.185 0 00-.184.185v1.888c0 .102.083.184.185.184zm-2.964 0h2.119a.186.186 0 00.185-.186V6.29a.185.185 0 00-.185-.185H5.13a.185.185 0 00-.185.185v1.888c0 .102.084.184.186.184zm5.893 2.715h2.118a.186.186 0 00.186-.185V9.006a.186.186 0 00-.186-.186h-2.118a.185.185 0 00-.185.186v1.888c0 .102.084.185.185.185zm-2.93 0h2.12a.185.185 0 00.185-.185V9.006a.185.185 0 00-.185-.186h-2.12a.186.186 0 00-.186.186v1.888c0 .102.084.185.186.185zm-2.964 0h2.119a.185.185 0 00.185-.185V9.006a.185.185 0 00-.184-.186h-2.12a.186.186 0 00-.185.186v1.888c.001.102.084.185.186.185zm0 2.716h2.119a.186.186 0 00.185-.186v-1.888a.185.185 0 00-.185-.185h-2.12a.186.186 0 00-.185.185v1.888c.001.102.084.186.186.186zm-2.93 0h2.12a.185.185 0 00.184-.186v-1.888a.185.185 0 00-.184-.185h-2.12a.186.186 0 00-.186.185v1.888c0 .102.084.186.186.186z" />
      </svg>
    )
  };

  const techNames = {
    nextjs: "NEXTJS",
    react: "REACT",
    typescript: "TYPESCRIPT",
    tailwind: "TAILWIND",
    postgresql: "POSTGRESQL",
    docker: "DOCKER"
  };

  return (
    <HackerBadge
      icon={techIcons[tech]}
      label={techNames[tech]}
      size={size}
      variant="ghost"
      className={className}
    />
  );
}