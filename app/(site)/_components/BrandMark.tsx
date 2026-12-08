"use client";

import React, { useId } from "react";

export const VisionMark: React.FC<{ size?: number; inverted?: boolean }> = ({
  size = 28,
  inverted = false,
}) => {
  const uid = useId().replace(/:/g, "");
  const leftGradId = `vision-left-${uid}`;
  const rightGradId = `vision-right-${uid}`;
  const sparkGradId = `vision-spark-${uid}`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="VISION Logo"
    >
      <defs>
        <linearGradient
          id={leftGradId}
          x1="6"
          y1="8"
          x2="22"
          y2="35"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor={inverted ? "#A5B4FC" : "#6366F1"} />
          <stop offset="100%" stopColor={inverted ? "#FFFFFF" : "#4338CA"} />
        </linearGradient>
        <linearGradient
          id={rightGradId}
          x1="34"
          y1="8"
          x2="18"
          y2="35"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor={inverted ? "#6EE7B7" : "#10B981"} />
          <stop offset="100%" stopColor={inverted ? "#93C5FD" : "#2563EB"} />
        </linearGradient>
        <linearGradient
          id={sparkGradId}
          x1="20"
          y1="5"
          x2="20"
          y2="19"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#FDE68A" />
          <stop offset="100%" stopColor="#F59E0B" />
        </linearGradient>
      </defs>

      {/*  backdrop  */}
      <rect
        x="1.5"
        y="1.5"
        width="37"
        height="37"
        rx="11"
        fill={inverted ? "rgba(255,255,255,0.08)" : "rgba(91,70,246,0.08)"}
        stroke={inverted ? "rgba(255,255,255,0.16)" : "rgba(91,70,246,0.16)"}
        strokeWidth="1.2"
      />

      {/* Left  */}
      <path
        d="M8.5 11.5C8.5 10.4 9.4 9.5 10.5 9.5H13.6C14.4 9.5 15.1 10 15.4 10.7L20.3 23.6L17.4 31C16.8 32.3 14.9 32.2 14.4 30.8L8.6 12.6C8.5 12.2 8.5 11.9 8.5 11.5Z"
        fill={`url(#${leftGradId})`}
      />

      {/* Right  */}
      <path
        d="M31.5 11.5C31.5 10.4 30.6 9.5 29.5 9.5H26.4C25.6 9.5 24.9 10 24.6 10.7L18.2 27.6C17.6 29.1 18.7 32.1 20 32.1C21.1 32.1 22 31.4 22.4 30.4L31.4 12.6C31.5 12.2 31.5 11.9 31.5 11.5Z"
        fill={`url(#${rightGradId})`}
      />

      <path
        d="M20 5.6L21.5 10.1L26 11.6L21.5 13.1L20 17.6L18.5 13.1L14 11.6L18.5 10.1L20 5.6Z"
        fill={`url(#${sparkGradId})`}
      />
      <circle cx="20" cy="11.6" r="1.4" fill="#FFFFFF" />
    </svg>
  );
};

export const CreditsCoinIllustration: React.FC = () => (
  <div className="relative flex items-center justify-center w-56 h-56 sm:w-72 sm:h-72 select-none">
    <div className="absolute inset-0 rounded-full border border-slate-200/70 dark:border-slate-700/60" />
    <div className="absolute inset-5 sm:inset-6 rounded-full border border-slate-200/50 dark:border-slate-700/40" />

    <span className="absolute top-3 right-8 w-2.5 h-2.5 rounded-full bg-indigo-500 shadow-sm" />
    <span className="absolute top-7 right-20 w-1.5 h-1.5 rounded-full bg-emerald-400" />
    <span className="absolute left-3 top-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-amber-500 shadow-sm" />
    <span className="absolute bottom-6 left-20 w-1.5 h-1.5 rounded-full bg-indigo-400" />
    <span className="absolute bottom-3 right-20 w-2 h-2 rounded-full bg-teal-500" />

    <div
      className="relative w-36 h-36 sm:w-44 sm:h-44 rounded-full flex items-center justify-center shadow-[0_24px_50px_-12px_rgba(217,119,6,0.38)]"
      style={{
        background:
          "repeating-conic-gradient(from 0deg, #F59E0B 0deg 4deg, #D97706 4deg 8deg)",
        padding: "10px",
      }}
    >
      <div className="w-full h-full rounded-full bg-gradient-to-br from-amber-300 via-amber-500 to-amber-700 p-2 flex items-center justify-center shadow-inner">
        <div className="w-full h-full rounded-full bg-gradient-to-br from-slate-800 via-slate-900 to-slate-950 flex items-center justify-center relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_25%,rgba(255,255,255,0.18),transparent_55%)]" />
          <VisionMark size={68} inverted />
        </div>
      </div>
    </div>

    <div className="absolute bottom-4 sm:bottom-7 right-0 sm:right-1 bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 rounded-2xl px-3.5 sm:px-4 py-2 sm:py-2.5 shadow-[0_14px_34px_-6px_rgba(15,23,42,0.16)] vision-float-slow">
      <div className="text-[10.5px] sm:text-[11px] font-medium text-slate-400 leading-tight">
        Gift from Vision
      </div>
      <div className="text-base sm:text-xl font-extrabold text-slate-900 dark:text-white tracking-tight tabular-nums">
        +30 credits
      </div>
    </div>
  </div>
);
