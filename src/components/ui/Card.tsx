"use client";

import { clsx } from "clsx";
import type { CSSProperties, ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  onClick?: () => void;
  pressable?: boolean;
}

export function Card({ children, className, style, onClick, pressable }: CardProps) {
  return (
    <div
      onClick={onClick}
      style={style}
      className={clsx(
        "rounded-2xl border",
        "bg-[var(--bg-surface)] border-[var(--border)]",
        pressable && "pressable cursor-pointer",
        className
      )}
    >
      {children}
    </div>
  );
}

interface BadgeProps {
  children: ReactNode;
  variant?: "success" | "warning" | "error" | "neutral" | "primary";
  className?: string;
}

export function Badge({ children, variant = "neutral", className }: BadgeProps) {
  const variantClass = {
    success: "bg-[var(--success-bg)] text-[var(--success)]",
    warning: "bg-[var(--warning-bg)] text-[var(--warning)]",
    error: "bg-[var(--error-bg)] text-[var(--error)]",
    neutral: "bg-[var(--bg-sunken)] text-[var(--text-2)]",
    primary: "bg-[var(--primary)] text-[var(--on-primary)]",
  }[variant];

  return (
    <span
      className={clsx(
        "inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold tracking-wide",
        variantClass,
        className
      )}
    >
      {children}
    </span>
  );
}

export function Divider({ className }: { className?: string }) {
  return <div className={clsx("h-px w-full bg-[var(--border)]", className)} />;
}
