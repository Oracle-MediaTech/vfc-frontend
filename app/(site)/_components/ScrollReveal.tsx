"use client";

import React, { useEffect, useRef, useState } from "react";

type RevealVariant = "fade-up" | "fade-left" | "fade-right" | "zoom-in";

interface ScrollRevealProps {
  children: React.ReactNode;
  variant?: RevealVariant;
  delayMs?: number;
  className?: string;
}

export const ScrollReveal: React.FC<ScrollRevealProps> = ({
  children,
  variant = "fade-up",
  delayMs = 0,
  className = "",
}) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (typeof window !== "undefined") {
      const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
      if (reduced || typeof IntersectionObserver === "undefined") {
        setVisible(true);
        return;
      }

      // Immediate reveal 
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.95) {
        setVisible(true);
        return;
      }
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.02, rootMargin: "0px 0px 40px 0px" }
    );

    const onScrollFallback = () => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight + 30) {
        setVisible(true);
        observer.disconnect();
        window.removeEventListener("scroll", onScrollFallback);
      }
    };

    observer.observe(el);
    window.addEventListener("scroll", onScrollFallback, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScrollFallback);
    };
  }, []);

  const hiddenTransform: Record<RevealVariant, string> = {
    "fade-up": "opacity-0 translate-y-6 scale-[0.985]",
    "fade-left": "opacity-0 -translate-x-5",
    "fade-right": "opacity-0 translate-x-5",
    "zoom-in": "opacity-0 scale-[0.96] translate-y-3",
  };

  return (
    <div
      ref={ref}
      style={{
        transitionDuration: "680ms",
        transitionDelay: `${delayMs}ms`,
        transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
      }}
      className={`transition-all will-change-transform ${
        visible ? "opacity-100 translate-x-0 translate-y-0 scale-100" : hiddenTransform[variant]
      } ${className}`}
    >
      {children}
    </div>
  );
};

export const ScrollProgressBar: React.FC = () => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const doc = document.documentElement;
      const scrollTop = window.scrollY || doc.scrollTop;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      setProgress(Math.min(100, Math.max(0, (scrollTop / maxScroll) * 100)));
    };

    const onScroll = () => {
      if (!frame) {
        frame = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 z-50 h-[2.5px] pointer-events-none bg-transparent"
    >
      <div
        className="h-full bg-gradient-to-r from-[#5B46F6] via-[#10B981] to-[#F59E0B] transition-[width] duration-75 ease-out"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
};
