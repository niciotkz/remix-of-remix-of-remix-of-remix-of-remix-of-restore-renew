import { Link } from "@tanstack/react-router";
import { useId } from "react";

import { cn } from "@/lib/utils";

export function LogoMark({ className }: { className?: string }) {
  // Each mark owns its gradient: a shared id breaks when the first copy sits in a hidden sidebar.
  const gradient = useId();
  return (
    <svg viewBox="0 0 40 40" aria-hidden className={cn("size-9 shrink-0", className)}>
      <defs>
        <linearGradient id={gradient} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#4f7dff" />
          <stop offset="0.55" stopColor="#2f4bff" />
          <stop offset="1" stopColor="#8b5cf6" />
        </linearGradient>
      </defs>
      <rect width="40" height="40" rx="11" fill={`url(#${gradient})`} />
      <path
        d="M13 29V11h8.2a6 6 0 0 1 0 12H13"
        fill="none"
        stroke="#fff"
        strokeWidth="3.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="29.5" cy="28.5" r="3" fill="#7fe7ff" />
    </svg>
  );
}

export function Logo({ className, inverted }: { className?: string; inverted?: boolean }) {
  return (
    <Link to="/" className={cn("flex items-center gap-2.5", className)}>
      <LogoMark />
      <span
        className={cn(
          "font-display text-lg font-extrabold tracking-tight",
          inverted ? "text-white" : "text-foreground",
        )}
      >
        Proto<span className="text-primary"> AI</span>
      </span>
    </Link>
  );
}
