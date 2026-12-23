"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import { Menu, Moon, Sun, X, ArrowRight } from "lucide-react";
import { VisionMark } from "./BrandMark";

const NAV_LINKS = [
  { id: "home", label: "Home" },
  { id: "giving", label: "Features" },
  { id: "live-studio", label: "Live Studio" },
  { id: "member-app", label: "Member App" },
  { id: "pricing", label: "Pricing" },
  { id: "footer", label: "Contact" },
];

export const VisionNavbar: React.FC = () => {
  const { resolvedTheme, setTheme } = useTheme();
  const pathname = usePathname();
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };

    const onPointerDownOutside = (e: MouseEvent | TouchEvent) => {
      const target = e.target as Node | null;
      if (headerRef.current && target && !headerRef.current.contains(target)) {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onPointerDownOutside);
    document.addEventListener("touchstart", onPointerDownOutside, { passive: true });
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onPointerDownOutside);
      document.removeEventListener("touchstart", onPointerDownOutside);
    };
  }, [mobileMenuOpen]);

  const isDark = mounted && resolvedTheme === "dark";

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    if (pathname !== "/") {
      router.push(id === "home" ? "/" : `/#${id}`);
      return;
    }

    if (id === "home") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <div
        aria-hidden="true"
        onClick={() => setMobileMenuOpen(false)}
        className={`lg:hidden fixed inset-0 z-30 bg-slate-950/35 dark:bg-slate-950/60 backdrop-blur-[2px] transition-opacity duration-300 ease-out ${
          mobileMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      />

      <header
        ref={headerRef}
        className="sticky top-0 z-40 w-full bg-white/95 dark:bg-[#0B0F19]/95 backdrop-blur-md border-b border-slate-100 dark:border-slate-800/80 transition-colors"
      >
        <div className="relative z-10 max-w-[1260px] mx-auto px-3 sm:px-8 h-[64px] sm:h-[72px] flex items-center justify-between gap-1.5 sm:gap-4">
          <Link
            href="/"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center gap-1.5 sm:gap-2.5 text-left shrink-0"
          >
            <VisionMark size={26} />
            <span className="font-display font-extrabold text-[15.5px] sm:text-[19px] tracking-[0.1em] sm:tracking-[0.14em] text-slate-900 dark:text-white">
              VISION
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-7 text-[14.5px] font-medium text-slate-600 dark:text-slate-300">
            {NAV_LINKS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                className="hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer"
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-1.5 sm:gap-3">
            <button
              type="button"
              onClick={() => setTheme(isDark ? "light" : "dark")}
              aria-label="Toggle dark mode"
              title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
              className="w-9 h-9 rounded-full flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer shrink-0"
            >
              {isDark ? (
                <Sun className="w-[18px] h-[18px]" />
              ) : (
                <Moon className="w-[18px] h-[18px]" />
              )}
            </button>

            <Link
              href="/login"
              className="hidden sm:inline-flex px-3.5 py-2 text-[14px] font-semibold text-slate-700 dark:text-slate-200 hover:text-slate-950 dark:hover:text-white transition-colors"
            >
              Log in
            </Link>

            <Link
              href="/register"
              className="inline-flex items-center justify-center px-3 py-1.5 sm:px-5 sm:py-2.5 rounded-full text-[12px] sm:text-[14px] font-semibold text-white bg-[#5B46F6] hover:bg-[#4C38E6] shadow-[0_8px_22px_-4px_rgba(91,70,246,0.48)] transition-all whitespace-nowrap shrink-0"
            >
              <span className="sm:hidden">Get Started</span>
              <span className="hidden sm:inline">Get Started Free</span>
            </Link>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((open) => !open)}
              aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileMenuOpen}
              className="lg:hidden w-9 h-9 rounded-full flex items-center justify-center text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all duration-200 cursor-pointer shrink-0"
            >
              <span
                className={`transition-transform duration-300 ${
                  mobileMenuOpen ? "rotate-90 scale-95" : "rotate-0 scale-100"
                }`}
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </span>
            </button>
          </div>
        </div>

        <div
          aria-hidden={!mobileMenuOpen}
          className={`lg:hidden absolute top-full left-0 right-0 z-40 px-3 sm:px-6 pt-2 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] origin-top ${
            mobileMenuOpen
              ? "opacity-100 translate-y-0 scale-100 pointer-events-auto"
              : "opacity-0 -translate-y-3 scale-[0.98] pointer-events-none"
          }`}
        >
          <div className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white/95 dark:bg-[#0E1424]/95 backdrop-blur-xl p-4 shadow-[0_24px_60px_-12px_rgba(15,23,42,0.28)]">
            <nav className="flex flex-col gap-1" aria-label="Mobile Navigation">
              {NAV_LINKS.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToSection(item.id)}
                  style={{
                    transitionDelay: mobileMenuOpen ? `${idx * 30}ms` : "0ms",
                  }}
                  className={`w-full text-left px-3.5 py-2.5 rounded-xl text-[15px] font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800/70 transition-all duration-200 cursor-pointer ${
                    mobileMenuOpen ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-2"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </nav>

            <div className="mt-3.5 pt-3.5 border-t border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row gap-2.5">
              <Link
                href="/login"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full sm:flex-1 py-2.5 px-4 rounded-full border border-slate-200 dark:border-slate-700 text-sm font-semibold text-center text-slate-800 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
              >
                Log in
              </Link>
              <Link
                href="/register"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full sm:flex-1 py-2.5 px-4 rounded-full bg-[#5B46F6] hover:bg-[#4C38E6] text-white text-sm font-semibold inline-flex items-center justify-center gap-1.5 transition-colors"
              >
                Get Started Free
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </header>
    </>
  );
};
