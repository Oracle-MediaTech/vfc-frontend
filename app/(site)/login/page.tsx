"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import {
  ArrowLeft,
  Eye,
  EyeOff,
  Loader2,
  LogIn,
  Mic,
  Pause,
  Play,
} from "lucide-react";
import { authService } from "@/services/authService";
import { userService } from "@/services/userService";
import { resetCurrentUserCache } from "@/hooks/use-current-user";
import { VisionMark } from "../_components/BrandMark";
import { VisionNavbar } from "../_components/VisionNavbar";
import { VisionFooter } from "../_components/VisionFooter";
import { FindChurchModal } from "../_components/VisionModals";

const loginSchema = z.object({
  email: z.string().email("Please enter a valid email address"),
  password: z.string().min(1, "Password is required"),
});

type LoginForm = z.infer<typeof loginSchema>;

interface LiveDetectedScripture {
  id: string;
  reference: string;
  tag: string;
  tagStyle: "emerald" | "amber";
  actionLabel: string;
  transcriptBefore: string;
  transcriptHighlight: string;
  transcriptAfter: string;
  verseText: string;
  confidencePct: number;
}

const DETECTED_SCRIPTURES: LiveDetectedScripture[] = [
  {
    id: "heb-11-1",
    reference: "Hebrews 11:1",
    tag: "SAID",
    tagStyle: "emerald",
    actionLabel: "Showing",
    transcriptBefore: "Hebrews eleven and verse one says it plainly — ",
    transcriptHighlight: "now faith is the substance of things hoped for",
    transcriptAfter: ".",
    verseText:
      "Now faith is the substance of things hoped for, the evidence of things not seen.",
    confidencePct: 100,
  },
  {
    id: "ps-23-1",
    reference: "Psalm 23:1",
    tag: "QUOTED 97%",
    tagStyle: "amber",
    actionLabel: "Present",
    transcriptBefore: "Even in the valley, He is still with you. ",
    transcriptHighlight: "The Lord is my shepherd",
    transcriptAfter: ", I shall not want.",
    verseText:
      "The LORD is my shepherd; I shall not want. He makes me to lie down in green pastures.",
    confidencePct: 97,
  },
  {
    id: "rom-8-28",
    reference: "Romans 8:28",
    tag: "QUOTED 94%",
    tagStyle: "emerald",
    actionLabel: "Ready",
    transcriptBefore: "And we know that ",
    transcriptHighlight: "all things work together for good",
    transcriptAfter: " to them that love God.",
    verseText:
      "And we know that all things work together for good to those who love God.",
    confidencePct: 94,
  },
];

const EQ_DELAYS = [0, 0.18, 0.34, 0.12, 0.42, 0.25, 0.08, 0.3, 0.16, 0.38];

export default function VisionLoginPage() {
  const router = useRouter();

  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [forgotNotice, setForgotNotice] = useState(false);
  const [findChurchOpen, setFindChurchOpen] = useState(false);

  // Interactive Listening Mode states
  const [straightToLive, setStraightToLive] = useState(true);
  const [isPaused, setIsPaused] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const form = useForm<LoginForm>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % DETECTED_SCRIPTURES.length);
    }, 4200);
    return () => clearInterval(timer);
  }, [isPaused]);

  const activeScripture = DETECTED_SCRIPTURES[activeIndex];

  async function onSubmit(values: LoginForm) {
    setIsSubmitting(true);
    try {
      await authService.login(values);
      resetCurrentUserCache();
      const me = await userService.getMe().catch(() => null);

      router.push(me?.role === "ADMIN" ? "/admin" : "/dashboard");
    } catch {
      // Error toast which is suposed to be  handled by handleApiCall
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-[#0B0F19] text-slate-900 dark:text-slate-100 transition-colors">
      <VisionNavbar />
      <main className="flex-1 grid grid-cols-1 lg:grid-cols-[1.08fr_1fr] overflow-x-hidden">
        {/* RIGHT PANEL ON DESKTOP */}
        <section className="order-1 lg:order-2 relative flex flex-col justify-center items-center px-5 py-12 sm:px-10 lg:px-14 overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-16 -right-12 w-[380px] h-[380px] rounded-full bg-indigo-500/20 dark:bg-indigo-500/25 blur-[95px] vision-aurora-blob"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-20 -left-16 w-[340px] h-[340px] rounded-full bg-emerald-400/20 dark:bg-emerald-500/15 blur-[95px] vision-aurora-blob"
            style={{ animationDelay: "3s" }}
          />

          <div className="relative z-10 w-full max-w-[390px] vision-fade-up">
            {/*  Header */}
            <div className="flex flex-col items-center text-center mb-8">
              <Link
                href="/"
                className="inline-flex items-center gap-2.5 mb-5 group"
              >
                <VisionMark size={34} />
                <span className="font-display font-extrabold text-[20px] tracking-[0.16em] text-slate-900 dark:text-white">
                  VISION
                </span>
              </Link>

              <h1 className="font-display font-extrabold text-[28px] sm:text-[32px] tracking-[-0.025em] text-slate-900 dark:text-white">
                Welcome back!
              </h1>
              <p className="mt-1.5 text-[14px] text-slate-500 dark:text-slate-400">
                Please sign in to your dashboard
              </p>
            </div>

            {/*Login Form */}
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <div>
                <input
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  aria-label="Email address"
                  {...form.register("email")}
                  className="w-full h-12 px-4 rounded-xl bg-white/95 dark:bg-slate-900/90 border border-slate-200/90 dark:border-slate-700/80 text-[14.5px] text-slate-900 dark:text-white placeholder:text-slate-400 shadow-[0_2px_10px_-4px_rgba(15,23,42,0.06)] focus:outline-none focus:ring-2 focus:ring-[#5B46F6]/30 focus:border-[#5B46F6] transition-all"
                />
                {form.formState.errors.email && (
                  <p className="mt-1.5 text-xs text-rose-500">
                    {form.formState.errors.email.message}
                  </p>
                )}
              </div>

              <div>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    autoComplete="current-password"
                    placeholder="Enter your password"
                    aria-label="Password"
                    {...form.register("password")}
                    className="w-full h-12 pl-4 pr-11 rounded-xl bg-white/95 dark:bg-slate-900/90 border border-slate-200/90 dark:border-slate-700/80 text-[14.5px] text-slate-900 dark:text-white placeholder:text-slate-400 shadow-[0_2px_10px_-4px_rgba(15,23,42,0.06)] focus:outline-none focus:ring-2 focus:ring-[#5B46F6]/30 focus:border-[#5B46F6] transition-all"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 transition-colors cursor-pointer"
                  >
                    {showPassword ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                </div>
                {form.formState.errors.password && (
                  <p className="mt-1.5 text-xs text-rose-500">
                    {form.formState.errors.password.message}
                  </p>
                )}
              </div>

              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => setForgotNotice((v) => !v)}
                  className="text-[12.5px] font-semibold text-[#5B46F6] dark:text-indigo-400 hover:underline cursor-pointer"
                >
                  Forgot password?
                </button>
              </div>

              {forgotNotice && (
                <div className="rounded-xl bg-indigo-50/90 dark:bg-indigo-500/10 border border-indigo-200/80 dark:border-indigo-500/30 px-3.5 py-2.5 text-xs text-slate-700 dark:text-slate-300 vision-fade-up">
                  Ask your church administrator for a new setup invite link, or{" "}
                  <Link
                    href="/custom/account-setup"
                    className="font-semibold text-[#5B46F6] dark:text-indigo-400 underline"
                  >
                    complete account setup
                  </Link>
                  .
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full h-12 rounded-xl bg-gradient-to-r from-[#6351F7] to-[#5B46F6] hover:from-[#5442EB] hover:to-[#4B36E5] text-white text-[14.5px] font-semibold shadow-[0_12px_28px_-6px_rgba(91,70,246,0.52)] hover:shadow-[0_14px_32px_-6px_rgba(91,70,246,0.65)] hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-70 disabled:hover:translate-y-0 transition-all inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Signing in...
                  </>
                ) : (
                  <>
                    <LogIn className="w-4 h-4" />
                    Log in to Dashboard
                  </>
                )}
              </button>
            </form>

            <div className="mt-7 text-center space-y-3.5 text-[13px]">
              <p className="text-slate-500 dark:text-slate-400">
                New to Vision?{" "}
                <button
                  type="button"
                  onClick={() => setFindChurchOpen(true)}
                  className="font-semibold text-[#5B46F6] dark:text-indigo-400 hover:underline cursor-pointer"
                >
                  Find your church profile
                </button>
              </p>
              <div>
                <Link
                  href="/"
                  className="inline-flex items-center gap-1.5 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 transition-colors"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  Back to home
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* LEFT PANEL ON DESKTOP  */}
        <section className="order-2 lg:order-1 bg-[#FAFBFD] dark:bg-[#090D16] border-t lg:border-t-0 lg:border-r border-slate-100 dark:border-slate-800/80 flex flex-col justify-center px-5 py-12 sm:px-10 lg:px-12 xl:px-16">
          <div className="max-w-[580px] mx-auto w-full">
            <div className="vision-fade-up">
              <div className="inline-flex items-center gap-2 text-[11.5px] font-bold tracking-[0.12em] uppercase text-emerald-600 dark:text-emerald-400 mb-3">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                Listening Mode
              </div>

              <h2 className="font-display font-extrabold text-[30px] sm:text-[38px] lg:text-[42px] leading-[1.08] tracking-[-0.03em] text-slate-900 dark:text-white">
                The pastor quotes it.
                <br />
                It&apos;s already on screen.
              </h2>

              <p className="mt-4 text-[14.5px] sm:text-[15px] leading-[1.65] text-slate-500 dark:text-slate-400 max-w-[510px]">
                Vision listens to the sermon, picks out every scripture—whether
                the reference is said or the verse is only quoted—and puts it on
                screen. No typing, no searching. Want to check first? It can
                wait for your go-ahead.
              </p>
            </div>

            <div className="mt-8 rounded-2xl bg-[#0B0F19] border border-slate-800/90 shadow-[0_28px_70px_-15px_rgba(15,23,42,0.42)] overflow-hidden text-slate-100 vision-fade-up-delay-1">
              {/* Console Top Bar */}
              <div className="px-4 py-3 border-b border-slate-800/90 flex flex-wrap items-center justify-between gap-2 bg-[#080B13]">
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="w-6 h-6 rounded-lg bg-emerald-500/15 text-emerald-400 flex items-center justify-center shrink-0">
                    <Mic className="w-3.5 h-3.5" />
                  </span>

                  <div
                    className="flex items-center gap-[2.5px] h-4"
                    aria-hidden="true"
                  >
                    {EQ_DELAYS.map((delay, i) => (
                      <span
                        key={i}
                        className={`w-[2.5px] h-full rounded-full bg-emerald-400 vision-eq-bar ${
                          isPaused ? "vision-eq-paused" : ""
                        }`}
                        style={{ animationDelay: `${delay}s` }}
                      />
                    ))}
                  </div>
                  <span className="text-[11px] font-medium text-slate-300 truncate">
                    Listening to{" "}
                    <strong className="text-white">Sound desk</strong>
                  </span>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => setStraightToLive((v) => !v)}
                    className="inline-flex items-center gap-1.5 text-[11px] text-slate-300 cursor-pointer"
                  >
                    <span
                      className={`w-7 h-4 rounded-full p-0.5 transition-colors flex items-center ${
                        straightToLive
                          ? "bg-emerald-500 justify-end"
                          : "bg-slate-700 justify-start"
                      }`}
                    >
                      <span className="w-3 h-3 rounded-full bg-white shadow" />
                    </span>
                    <span className="hidden sm:inline">
                      {straightToLive ? "Straight to Live" : "Review First"}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setIsPaused((p) => !p)}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-slate-800 hover:bg-slate-700 border border-slate-700 text-[10.5px] font-medium text-slate-200 transition-colors cursor-pointer"
                  >
                    {isPaused ? (
                      <>
                        <Play className="w-2.5 h-2.5" />
                        Resume
                      </>
                    ) : (
                      <>
                        <Pause className="w-2.5 h-2.5" />
                        Pause
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Scriptures */}
              <div className="grid grid-cols-1 sm:grid-cols-[1.05fr_1fr] gap-3 p-3.5">
                <div className="rounded-xl bg-[#0F1422] border border-slate-800/80 p-3.5 space-y-2.5">
                  <div className="text-[9.5px] font-semibold uppercase tracking-[0.12em] text-slate-400">
                    What it hears
                  </div>
                  <div className="space-y-2.5 text-[11.5px] leading-relaxed">
                    {DETECTED_SCRIPTURES.map((item, idx) => {
                      const isActive = idx === activeIndex;
                      return (
                        <p
                          key={item.id}
                          className={`transition-opacity duration-300 ${
                            isActive
                              ? "text-slate-200 opacity-100"
                              : "text-slate-500 opacity-70"
                          }`}
                        >
                          {item.transcriptBefore}
                          <span
                            className={`px-1 py-0.5 rounded transition-colors ${
                              isActive
                                ? "bg-emerald-500/20 text-emerald-300 font-medium"
                                : "text-emerald-400/75"
                            }`}
                          >
                            {item.transcriptHighlight}
                          </span>
                          {item.transcriptAfter}
                        </p>
                      );
                    })}
                  </div>
                </div>

                {/* Scriptures Found */}
                <div className="rounded-xl bg-[#0F1422] border border-slate-800/80 p-3.5 space-y-2.5">
                  <div className="text-[9.5px] font-semibold uppercase tracking-[0.12em] text-slate-400">
                    Scriptures found
                  </div>
                  <div className="space-y-2">
                    {DETECTED_SCRIPTURES.map((item, idx) => {
                      const isActive = idx === activeIndex;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setActiveIndex(idx)}
                          className={`w-full text-left rounded-lg p-2.5 border transition-all cursor-pointer ${
                            isActive
                              ? "bg-emerald-500/10 border-emerald-500/45 shadow-sm"
                              : "bg-[#13192B] border-slate-800/80 hover:border-slate-700"
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2 mb-1">
                            <div className="flex items-center gap-1.5 min-w-0">
                              <span className="text-[11.5px] font-bold text-white truncate">
                                {item.reference}
                              </span>
                              <span
                                className={`px-1.5 py-0.5 rounded text-[8.5px] font-bold uppercase tracking-wider ${
                                  item.tagStyle === "emerald"
                                    ? "bg-emerald-500/20 text-emerald-300"
                                    : "bg-amber-500/20 text-amber-300"
                                }`}
                              >
                                {item.tag}
                              </span>
                            </div>
                            <span
                              className={`text-[10px] font-medium shrink-0 ${
                                isActive ? "text-emerald-400" : "text-slate-400"
                              }`}
                            >
                              {isActive ? "Showing" : item.actionLabel}
                            </span>
                          </div>
                          <div className="h-1 w-full rounded-full bg-slate-800 overflow-hidden mb-1.5">
                            <div
                              className={`h-full rounded-full transition-all duration-500 ${
                                isActive ? "bg-emerald-400" : "bg-amber-400/75"
                              }`}
                              style={{ width: `${item.confidencePct}%` }}
                            />
                          </div>
                          <div className="text-[10px] text-slate-400 truncate">
                            {item.verseText}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Bottom Live Projection Output */}
              <div className="px-3.5 pb-3.5">
                <div className="text-[9.5px] font-semibold uppercase tracking-[0.12em] text-rose-400 mb-1.5 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-pulse" />
                  Live On the screen
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-[1.35fr_1fr] gap-3 items-center">
                  <div className="rounded-xl border border-rose-500/50 bg-gradient-to-br from-[#070A12] via-[#10162A] to-[#181C3A] p-4 min-h-[104px] flex flex-col justify-center">
                    <div key={activeScripture.id} className="vision-verse-in">
                      <div className="text-[9.5px] font-bold uppercase tracking-wider text-indigo-300 mb-1">
                        {activeScripture.reference}
                      </div>
                      <p className="text-[12.5px] sm:text-[13px] font-semibold text-white leading-snug">
                        {activeScripture.verseText}
                      </p>
                    </div>
                  </div>
                  <div className="space-y-1.5 text-[10.5px] text-slate-400 px-1">
                    <div className="flex items-center gap-1.5 text-slate-300 font-medium">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                      {straightToLive
                        ? "Sent to Live by itself"
                        : "Waiting for your go-ahead"}
                    </div>
                    <div>Also on the stream and the recording</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <VisionFooter onOpenFindChurch={() => setFindChurchOpen(true)} />

      <FindChurchModal
        open={findChurchOpen}
        onClose={() => setFindChurchOpen(false)}
        onSelectChurch={() => router.push("/workspace?tab=reports")}
      />
    </div>
  );
}
