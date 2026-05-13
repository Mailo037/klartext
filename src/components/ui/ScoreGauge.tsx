"use client";

import { useEffect, useState } from "react";

interface ScoreGaugeProps {
  score: number;
  size?: number;
  strokeWidth?: number;
}

export function ScoreGauge({ score, size = 160, strokeWidth = 10 }: ScoreGaugeProps) {
  const [animated, setAnimated] = useState(0);
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  // Use 270° arc (from 135° to 405°, leaving gap at bottom)
  const arcLength = circumference * 0.75;

  useEffect(() => {
    const t = setTimeout(() => setAnimated(score), 100);
    return () => clearTimeout(t);
  }, [score]);

  const fill = (animated / 100) * arcLength;
  const dashOffset = arcLength - fill;

  const color =
    score >= 70 ? "var(--success)" : score >= 40 ? "var(--warning)" : "var(--error)";

  const label =
    score >= 70
      ? score >= 90
        ? "Stark"
        : "Gut"
      : score >= 40
      ? "Solide"
      : "Kritisch";

  return (
    <div className="flex flex-col items-center gap-1">
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        style={{ transform: "rotate(135deg)" }}
      >
        {/* Track */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="var(--border)"
          strokeWidth={strokeWidth}
          strokeDasharray={`${arcLength} ${circumference}`}
          strokeLinecap="round"
        />
        {/* Fill */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeDasharray={`${arcLength} ${circumference}`}
          strokeDashoffset={dashOffset}
          strokeLinecap="round"
          style={{ transition: "stroke-dashoffset 1s cubic-bezier(0.2,0,0,1)" }}
        />
      </svg>
      {/* Center text — positioned absolutely over the SVG */}
      <div
        style={{
          position: "absolute",
          width: size,
          height: size,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <span
          className="font-bold tabular"
          style={{ fontSize: size * 0.22, lineHeight: 1, color }}
        >
          {score}
        </span>
        <span
          className="text-[var(--text-2)]"
          style={{ fontSize: size * 0.085 }}
        >
          {label}
        </span>
      </div>
    </div>
  );
}

export function InlineScoreGauge({ score, size = 60 }: { score: number; size?: number }) {
  return (
    <div style={{ position: "relative", width: size, height: size }}>
      <ScoreGauge score={score} size={size} strokeWidth={6} />
    </div>
  );
}
