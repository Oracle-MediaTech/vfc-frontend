"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  MapPin,
  HeartHandshake,
  QrCode,
  BookOpen,
  Sparkles,
  Check,
  Search,
  Bell,
  Users,
  CheckSquare,
  Calendar,
  Landmark,
  MessageSquare,
  Smartphone,
  Shield,
  Settings,
  ArrowUpRight,
} from "lucide-react";
import { VisionMark } from "./BrandMark";
import { ScrollReveal } from "./ScrollReveal";

const PALETTES = [
  { name: "Royal Indigo", primary: "#5B46F6", secondary: "#10B981" },
  { name: "Covenant Gold", primary: "#2563EB", secondary: "#F59E0B" },
  { name: "Emerald Grace", primary: "#059669", secondary: "#6366F1" },
  { name: "Crimson Glory", primary: "#E11D48", secondary: "#8B5CF6" },
];

export const BrandedAppShowcase: React.FC = () => {
  const [viewMode, setViewMode] = useState<"public" | "member">("public");
  const [layoutStyle, setLayoutStyle] = useState<"classic" | "modern">(
    "classic",
  );
  const [paletteIdx, setPaletteIdx] = useState(0);
  const [savedPulse, setSavedPulse] = useState(false);

  const palette = PALETTES[paletteIdx];

  const handleSave = () => {
    setSavedPulse(true);
    setTimeout(() => setSavedPulse(false), 1800);
  };

  return (
    <section
      id="member-app"
      className="py-20 lg:py-28 bg-white dark:bg-[#0B0F19] border-t border-slate-100 dark:border-slate-800/80"
    >
      <div className="max-w-[1160px] mx-auto px-5 sm:px-8">
        <ScrollReveal variant="fade-up" className="grid lg:grid-cols-[1.15fr_1fr] gap-8 items-end mb-10">
          <div>
            <div className="text-[13px] font-semibold text-[#5B46F6] dark:text-indigo-400 mb-3">
              Make it yours
            </div>
            <h2 className="font-display font-extrabold text-[34px] sm:text-[44px] leading-[1.1] tracking-[-0.03em] text-slate-900 dark:text-white">
              Your church&apos;s own branded app. Not just a login screen.
            </h2>
          </div>
          <div className="space-y-3">
            <p className="text-[15.5px] leading-[1.65] text-slate-600 dark:text-slate-300">
              Pick two colours and Vision builds the whole palette. Choose a
              layout for each page with a live preview, on your own web address.
              Members give, check in, learn, RSVP and send prayer requests, all
              under your name.
            </p>
            <Link
              href="/custom"
              className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#5B46F6] dark:text-indigo-400 hover:underline"
            >
              Preview Vision Family Church live site
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </ScrollReveal>

        {/* Public page / Member dashboard Pill Switcher */}
        <div className="flex justify-center mb-8">
          <div className="inline-flex items-center p-1 rounded-full bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
            <button
              type="button"
              onClick={() => setViewMode("public")}
              className={`px-5 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                viewMode === "public"
                  ? "bg-slate-900 dark:bg-white text-white dark:text-slate-900 shadow-sm"
                  : "text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
              }`}
            >
              Public page
            </button>
            <button
              type="button"
              onClick={() => setViewMode("member")}
              className={`px-5 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                viewMode === "member"
                  ? "bg-slate-900 dark:bg-white text-white dark:text-slate-900 shadow-sm"
                  : "text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
              }`}
            >
              Member dashboard
            </button>
          </div>
        </div>

        <ScrollReveal variant="zoom-in" delayMs={100} className="rounded-[24px] bg-[#0B0E17] border border-slate-800 shadow-[0_32px_90px_-20px_rgba(15,23,42,0.45)] overflow-hidden text-slate-100">
          {/* Top App Chrome */}
          <div className="px-4 sm:px-6 py-3 border-b border-slate-800/90 flex items-center justify-between gap-3 bg-[#090C14]">
            <div className="flex items-center gap-2.5">
              <VisionMark size={20} inverted />
              <div className="text-xs font-semibold text-white">
                Vision Ministries
              </div>
              <span className="hidden sm:inline text-[11px] text-slate-500">
                · Branding &amp; Domain Studio
              </span>
            </div>
            <div className="hidden md:flex items-center gap-2 px-3 py-1 rounded-lg bg-slate-900 border border-slate-800 text-[11px] text-slate-400 w-56">
              <Search className="w-3 h-3" />
              <span>Search anything...</span>
            </div>
            <div className="flex items-center gap-2">
              <Bell className="w-3.5 h-3.5 text-slate-400" />
              <div className="w-6 h-6 rounded-full bg-indigo-600 text-[10px] font-bold flex items-center justify-center">
                VA
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[190px_245px_1fr] lg:min-h-[430px]">
            <aside className="hidden lg:flex flex-col gap-1 p-3 border-r border-slate-800/80 text-[11px] text-slate-400">
              {[
                { icon: <Users className="w-3.5 h-3.5" />, label: "Members" },
                {
                  icon: <CheckSquare className="w-3.5 h-3.5" />,
                  label: "Attendance",
                },
                { icon: <Calendar className="w-3.5 h-3.5" />, label: "Events" },
                {
                  icon: <HeartHandshake className="w-3.5 h-3.5" />,
                  label: "Giving",
                },
                {
                  icon: <Landmark className="w-3.5 h-3.5" />,
                  label: "Giving Accounts",
                },
                {
                  icon: <MessageSquare className="w-3.5 h-3.5" />,
                  label: "Messages",
                },
                {
                  icon: <BookOpen className="w-3.5 h-3.5" />,
                  label: "Courses & Library",
                },
                {
                  icon: <Smartphone className="w-3.5 h-3.5" />,
                  label: "Member App",
                  active: true,
                },
                {
                  icon: <Shield className="w-3.5 h-3.5" />,
                  label: "Admins & Roles",
                },
                {
                  icon: <Settings className="w-3.5 h-3.5" />,
                  label: "General Settings",
                },
              ].map((item) => (
                <div
                  key={item.label}
                  className={`flex items-center gap-2 px-2.5 py-1.5 rounded-lg ${
                    item.active
                      ? "bg-indigo-500/20 text-indigo-300 font-semibold border border-indigo-500/30"
                      : "text-slate-400"
                  }`}
                >
                  {item.icon}
                  {item.label}
                </div>
              ))}
            </aside>

            <div className="p-4 sm:p-5 border-b lg:border-b-0 lg:border-r border-slate-800/80 flex flex-col justify-between gap-5 min-w-0">
              <div className="space-y-5">
                <div>
                  <div className="text-xs font-bold text-white">
                    Choose a style
                  </div>
                  <div className="text-[11px] text-slate-400 mb-3">
                    The first thing visitors see.
                  </div>
                  <div className="space-y-2.5">
                    <button
                      type="button"
                      onClick={() => setLayoutStyle("classic")}
                      className={`w-full text-left p-3 rounded-xl border transition-all cursor-pointer ${
                        layoutStyle === "classic"
                          ? "border-indigo-500 bg-indigo-500/10"
                          : "border-slate-800 bg-slate-900/50 hover:border-slate-700"
                      }`}
                    >
                      <div className="flex items-center justify-between text-xs font-semibold text-white">
                        Classic
                        {layoutStyle === "classic" && (
                          <Check className="w-3.5 h-3.5 text-indigo-400" />
                        )}
                      </div>
                      <div className="text-[10.5px] text-slate-400 mt-0.5">
                        Centered hero, timeless and welcoming.
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => setLayoutStyle("modern")}
                      className={`w-full text-left p-3 rounded-xl border transition-all cursor-pointer ${
                        layoutStyle === "modern"
                          ? "border-indigo-500 bg-indigo-500/10"
                          : "border-slate-800 bg-slate-900/50 hover:border-slate-700"
                      }`}
                    >
                      <div className="flex items-center justify-between text-xs font-semibold text-white">
                        Modern
                        {layoutStyle === "modern" && (
                          <Check className="w-3.5 h-3.5 text-indigo-400" />
                        )}
                      </div>
                      <div className="text-[10.5px] text-slate-400 mt-0.5">
                        Bold split layout with a dynamic hero.
                      </div>
                    </button>
                  </div>
                </div>

                <div>
                  <div className="text-xs font-bold text-white mb-2">
                    Pick two colours
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {PALETTES.map((p, idx) => (
                      <button
                        key={p.name}
                        type="button"
                        onClick={() => setPaletteIdx(idx)}
                        className={`p-2 rounded-xl border text-left transition-all cursor-pointer ${
                          paletteIdx === idx
                            ? "border-white/50 bg-slate-800/80"
                            : "border-slate-800 bg-slate-900/40 hover:border-slate-700"
                        }`}
                      >
                        <div className="flex items-center gap-1.5 mb-1">
                          <span
                            className="w-3.5 h-3.5 rounded-full"
                            style={{ backgroundColor: p.primary }}
                          />
                          <span
                            className="w-3.5 h-3.5 rounded-full"
                            style={{ backgroundColor: p.secondary }}
                          />
                        </div>
                        <div className="text-[10px] font-medium text-slate-300 truncate">
                          {p.name}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={handleSave}
                className="w-full py-2 rounded-xl text-xs font-semibold text-white transition-all cursor-pointer"
                style={{ backgroundColor: palette.primary }}
              >
                {savedPulse
                  ? " Published to live church app"
                  : "Save & Publish Theme"}
              </button>
            </div>

            <div className="p-4 sm:p-6 bg-[#0E1320] grid grid-cols-1 md:grid-cols-[260px_1fr] gap-5 items-center min-w-0">
              <div className="mx-auto w-full max-w-[252px] rounded-[26px] border-[3px] border-slate-700/80 bg-[#070A12] p-3 shadow-2xl">
                <div className="flex items-center justify-between text-[9px] text-slate-400 px-1 mb-2">
                  <span>9:41</span>
                  <span className="font-mono-code text-[8.5px] text-slate-500">
                    visionministries.cc
                  </span>
                </div>

                {viewMode === "public" ? (
                  <div className="space-y-2.5">
                    <div
                      className={`rounded-2xl p-3.5 text-white ${
                        layoutStyle === "classic" ? "text-center" : "text-left"
                      }`}
                      style={{
                        background: `linear-gradient(135deg, ${palette.primary}, #0F172A)`,
                      }}
                    >
                      <div className="text-[9px] uppercase tracking-wider opacity-80">
                        Vision Ministries
                      </div>
                      <div className="text-sm font-extrabold mt-0.5">
                        Plan Your Visit
                      </div>
                      <div className="text-[9.5px] opacity-85 mt-1 leading-snug">
                        Sundays · 8:00 AM &amp; 10:30 AM · Amassoma / Port
                        Harcourt
                      </div>
                    </div>

                    <div className="rounded-xl bg-slate-900 border border-slate-800 p-2.5 relative overflow-hidden">
                      <div className="h-20 rounded-lg bg-[#141B2D] relative flex items-center justify-center">
                        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#94a3b8_1px,transparent_1px)] [background-size:10px_10px]" />
                        <div
                          className="w-7 h-7 rounded-full flex items-center justify-center text-white shadow-lg"
                          style={{ backgroundColor: palette.secondary }}
                        >
                          <MapPin className="w-3.5 h-3.5" />
                        </div>
                      </div>
                      <div className="mt-2 text-[10px] font-semibold text-white">
                        Vision Family Church Auditorium
                      </div>
                      <div className="text-[9px] text-slate-400">
                        Tap for Google Maps directions
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => setViewMode("member")}
                      className="w-full py-2 rounded-xl text-[11px] font-semibold text-white cursor-pointer"
                      style={{ backgroundColor: palette.primary }}
                    >
                      RSVP for Sunday Service →
                    </button>
                  </div>
                ) : (
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between px-1">
                      <div>
                        <div className="text-[9px] text-slate-400">
                          Welcome back,
                        </div>
                        <div className="text-xs font-bold text-white">
                          Deaconess Adaobi
                        </div>
                      </div>
                      <span
                        className="px-2 py-0.5 rounded-full text-[9px] font-semibold text-white"
                        style={{ backgroundColor: palette.secondary }}
                      >
                        Active
                      </span>
                    </div>

                    <div
                      className="rounded-2xl p-3 text-white space-y-2"
                      style={{
                        background: `linear-gradient(135deg, ${palette.primary}, #1E1B4B)`,
                      }}
                    >
                      <div className="flex items-center justify-between text-[10px]">
                        <span className="opacity-85">My Member Pass</span>
                        <QrCode className="w-4 h-4" />
                      </div>
                      <div className="text-xs font-bold">
                        Quick Check-In Ready
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <div className="rounded-xl bg-slate-900 border border-slate-800 p-2.5">
                        <HeartHandshake
                          className="w-3.5 h-3.5 mb-1"
                          style={{ color: palette.secondary }}
                        />
                        <div className="text-[10px] font-bold text-white">
                          Give Now
                        </div>
                        <div className="text-[8.5px] text-slate-400">
                          Tithe &amp; Offering
                        </div>
                      </div>
                      <div className="rounded-xl bg-slate-900 border border-slate-800 p-2.5">
                        <Sparkles
                          className="w-3.5 h-3.5 mb-1"
                          style={{ color: palette.primary }}
                        />
                        <div className="text-[10px] font-bold text-white">
                          Prayer Wall
                        </div>
                        <div className="text-[8.5px] text-slate-400">
                          Send request
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <div className="rounded-2xl bg-[#070A12] border border-slate-800/90 p-4 font-mono-code text-[10.5px] leading-relaxed text-slate-400 space-y-1 overflow-x-auto min-w-0 break-words">
                <div className="flex items-center gap-1.5 pb-2 mb-2 border-b border-slate-800">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                  <span className="ml-2 text-[10px] text-slate-500">
                    preview-runtime
                  </span>
                </div>
                <div>
                  <span className="text-slate-500">$</span> vision preview
                  --view=
                  <span className="text-emerald-400">{viewMode}</span> --layout=
                  <span className="text-indigo-400">{layoutStyle}</span>
                </div>
                <div>Resolving tenant → visionministries.vision.cc</div>
                <div>
                  Palette tokens: primary:
                  <span className="text-white">{palette.primary}</span> accent:
                  <span className="text-white">{palette.secondary}</span>
                </div>
                <div>Compiling WCAG AA contrast scale...</div>
                <div className="text-emerald-400">
                  ✓ Render complete (118ms)
                </div>
                <div className="text-emerald-400">
                  ✓ Live mobile preview synced
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};
