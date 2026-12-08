"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Bell,
  BookOpen,
  Check,
  CheckCircle2,
  Copy,
  Disc,
  Image as ImageIcon,
  Layers,
  Lock,
  Mail,
  MessageSquare,
  MonitorPlay,
  Music,
  Plus,
  Smartphone,
} from "lucide-react";
import {
  CourseLesson,
  DEDICATED_ACCOUNTS,
  MONTHLY_GIVING_BARS,
  PRICING_PLANS,
  SCRIPTURE_LOOKUP,
  formatNaira,
} from "../_data/visionData";
import { HeroDashboardPreview } from "./HeroDashboardPreview";
import { BrandedAppShowcase } from "./BrandedAppShowcase";
import { CreditsCoinIllustration } from "./BrandMark";
import { VisionFooter } from "./VisionFooter";
import { ScrollProgressBar, ScrollReveal } from "./ScrollReveal";

interface VisionLandingViewProps {
  onOpenFindChurch: () => void;
  onOpenRecordGiving: () => void;
  totalGiving: number;
  titheTotal: number;
  offeringTotal: number;
  welfareTotal: number;
  memberCount: number;
  lessons: CourseLesson[];
  onToggleLesson: (id: string) => void;
}

export const VisionLandingView: React.FC<VisionLandingViewProps> = ({
  onOpenFindChurch,
  onOpenRecordGiving,
  totalGiving,
  titheTotal,
  offeringTotal,
  welfareTotal,
  memberCount,
  lessons,
  onToggleLesson,
}) => {
  const [copiedAcct, setCopiedAcct] = useState<string | null>(null);
  const [scriptureQuery, setScriptureQuery] = useState("jn 3 16");
  const [billingCycle, setBillingCycle] = useState<"monthly" | "yearly">("monthly");

  const handleCopy = (acct: string) => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(acct.replace(/\s+/g, ""));
    }
    setCopiedAcct(acct);
    setTimeout(() => setCopiedAcct(null), 1600);
  };

  const normalizedKey = scriptureQuery.trim().toLowerCase().replace(/[:]/g, " ");
  const matchedEntry = Object.entries(SCRIPTURE_LOOKUP).find(([k]) =>
    k.startsWith(normalizedKey)
  );
  const matchedScripture =
    SCRIPTURE_LOOKUP[normalizedKey] ||
    (matchedEntry ? matchedEntry[1] : SCRIPTURE_LOOKUP["jn 3 16"]);

  const completedCount = lessons.filter((l) => l.completed).length;

  return (
    <div className="bg-white dark:bg-[#0B0F19] text-slate-900 dark:text-slate-100 transition-colors overflow-x-hidden">
      <ScrollProgressBar />
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden hero-architectural-bg border-b border-slate-100/80 dark:border-slate-800/70">
        <div className="max-w-[1260px] mx-auto px-4 sm:px-8 pt-10 pb-16 sm:pt-12 sm:pb-20 lg:pt-16 lg:pb-24 grid lg:grid-cols-[445px_1fr] gap-10 lg:gap-10 items-center">
          <div className="min-w-0 vision-fade-up">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#5B46F6]/10 dark:bg-indigo-500/15 border border-[#5B46F6]/20 text-[12px] font-semibold text-[#5B46F6] dark:text-indigo-300 mb-5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              Purpose-built for African churches
            </div>

            <h1 className="font-display font-extrabold text-[36px] sm:text-[52px] lg:text-[62px] leading-[1.04] tracking-[-0.035em] text-[#0F172A] dark:text-white">
              Run your
              <br />
              church the
              <br />
              smart way.
            </h1>

            <p className="mt-5 sm:mt-6 text-[15.5px] sm:text-[16.5px] leading-[1.6] text-slate-600 dark:text-slate-300 max-w-[420px]">
              Vision is the all-in-one church management platform built for Nigerian churches:
              members and follow-up, QR-code attendance, giving with a dedicated account for every
              fund, messaging and your own branded member app. And on Sunday, a Live Studio for
              scripture, songs and cameras.
            </p>

            <div className="mt-7 sm:mt-8 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
              <button
                type="button"
                onClick={onOpenFindChurch}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full bg-[#5B46F6] hover:bg-[#4B36E5] text-white text-[14.5px] font-semibold shadow-[0_12px_30px_-6px_rgba(91,70,246,0.55)] transition-all cursor-pointer"
              >
                Find your church profile
                <ArrowRight className="w-4 h-4" />
              </button>
              <Link
                href="/login"
                className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3.5 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 text-[14.5px] font-semibold hover:border-slate-300 dark:hover:border-slate-600 shadow-sm transition-all"
              >
                Log in
              </Link>
            </div>

            <p className="mt-5 text-[12.5px] text-slate-400">
              30-day free trial · No card needed · 30 free SMS credits
            </p>
          </div>

          <div className="lg:pl-4 min-w-0 vision-fade-up-delay-1">
            <HeroDashboardPreview
              totalGiving={totalGiving}
              memberCount={memberCount}
            />
          </div>
        </div>
      </section>

      {/* 2. FINANCE & GIVING SECTION */}
      <section id="giving" className="py-16 sm:py-20 lg:py-28">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-8 grid lg:grid-cols-[440px_1fr] gap-10 lg:gap-16 items-center">
          <ScrollReveal variant="fade-left" className="min-w-0">
            <div className="text-[13px] font-semibold text-[#5B46F6] dark:text-indigo-400 mb-3">
              Finance &amp; giving
            </div>
            <h2 className="font-display font-extrabold text-[34px] sm:text-[42px] leading-[1.1] tracking-[-0.03em] text-slate-900 dark:text-white">
              Complete financial visibility. Zero spreadsheets.
            </h2>
            <p className="mt-4 text-[15.5px] leading-[1.65] text-slate-600 dark:text-slate-300">
              Track every naira: tithes, offerings, building funds and special seeds. Members give
              by card or plain bank transfer, and your finance officer gets reports without a weekend
              of reconciling.
            </p>

            {/* Dedicated Account Numbers Card */}
            <div className="mt-7 rounded-2xl bg-[#FAFBFD] dark:bg-slate-900/70 border border-slate-200/80 dark:border-slate-800 p-5">
              <div className="text-[14px] font-bold text-slate-900 dark:text-white">
                A dedicated account number for every fund
              </div>
              <div className="text-[12.5px] text-slate-500 dark:text-slate-400 mt-0.5 mb-4">
                A transfer to one of these lands already tagged to its fund.
              </div>

              <div className="divide-y divide-slate-200/70 dark:divide-slate-800">
                {DEDICATED_ACCOUNTS.map((acct) => (
                  <div
                    key={acct.id}
                    className="py-2.5 flex items-center justify-between gap-3 text-[13.5px]"
                  >
                    <span className="text-slate-700 dark:text-slate-200 font-medium">
                      {acct.fundName}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleCopy(acct.accountNumber)}
                      title="Click to copy dedicated fund account number"
                      className="inline-flex items-center gap-1.5 font-mono-code text-[13px] font-semibold text-slate-700 dark:text-slate-200 hover:text-[#5B46F6] dark:hover:text-indigo-400 transition-colors cursor-pointer tabular-nums"
                    >
                      {acct.accountNumber}
                      {copiedAcct === acct.accountNumber ? (
                        <Check className="w-3.5 h-3.5 text-emerald-500" />
                      ) : (
                        <Copy className="w-3.5 h-3.5 opacity-45" />
                      )}
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <ul className="mt-6 space-y-2.5 text-[14px] text-slate-600 dark:text-slate-300">
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#5B46F6] shrink-0" />
                Giving trends across months and years
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#5B46F6] shrink-0" />
                Each member&apos;s giving history and receipts
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#5B46F6] shrink-0" />
                Paystack and Flutterwave checkout built in
              </li>
            </ul>

            <Link
              href="/register"
              className="mt-6 inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#5B46F6] dark:text-indigo-400 hover:underline"
            >
              Get started free
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </ScrollReveal>

          {/* Right Embedded Interactive Giving & Finance Card */}
          <ScrollReveal variant="fade-right" delayMs={120} className="min-w-0 rounded-2xl bg-white dark:bg-[#111827] border border-slate-200/90 dark:border-slate-800 shadow-[0_24px_70px_-15px_rgba(15,23,42,0.10)] p-4 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <div className="min-w-0">
                <h3 className="text-[15px] font-bold text-slate-900 dark:text-white">
                  Giving &amp; Finance
                </h3>
                <p className="text-[11px] text-slate-400">
                  Track tithes, offerings, and all church income in one place.
                </p>
              </div>
              <button
                type="button"
                onClick={onOpenRecordGiving}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#5B46F6] hover:bg-[#4B36E5] text-white text-[11.5px] font-semibold shadow-sm transition-colors cursor-pointer shrink-0"
              >
                <Plus className="w-3.5 h-3.5" />
                Record Giving
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 mb-4">
              <div className="col-span-2 sm:col-span-1">
                <FinanceStatCard
                  label="Total Giving"
                  value={formatNaira(totalGiving)}
                  sub="▲ +14.8%"
                  subColor="text-emerald-600"
                />
              </div>
              <FinanceStatCard label="Pending Settlement" value="₦0" sub="Instant NIP" />
              <FinanceStatCard
                label="Tithe"
                value={formatNaira(titheTotal)}
                sub="44.9% of total giving"
              />
              <FinanceStatCard
                label="Offering"
                value={formatNaira(offeringTotal)}
                sub="24.5% of total giving"
              />
              <FinanceStatCard
                label="Welfare"
                value={formatNaira(welfareTotal)}
                sub="18.7% of total giving"
              />
            </div>

            <div className="grid sm:grid-cols-[1.25fr_1fr] gap-3">
              <div className="rounded-xl border border-slate-100 dark:border-slate-800 p-3.5 bg-[#FAFBFD] dark:bg-slate-900/50">
                <div className="text-[11.5px] font-semibold text-slate-800 dark:text-slate-100">
                  Monthly Giving
                </div>
                <div className="text-[10px] text-slate-400 mb-3">Year-to-date</div>
                <div className="h-28 flex items-end gap-1.5">
                  {MONTHLY_GIVING_BARS.map((m) => {
                    const pct = Math.round((m.amount / 3674516) * 100);
                    return (
                      <div
                        key={m.month}
                        className="flex-1 h-full flex flex-col justify-end items-center gap-1"
                      >
                        <div className="w-full flex-1 flex items-end">
                          <div
                            className={`w-full rounded-t-sm ${
                              m.highlight
                                ? "bg-[#5B46F6]"
                                : "bg-slate-200/90 dark:bg-slate-700/80"
                            }`}
                            style={{ height: `${pct}%` }}
                          />
                        </div>
                        <span className="text-[8.5px] text-slate-400 leading-none">{m.month}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="rounded-xl border border-slate-100 dark:border-slate-800 p-3.5 bg-[#FAFBFD] dark:bg-slate-900/50 flex flex-col justify-between">
                <div>
                  <div className="text-[11.5px] font-semibold text-slate-800 dark:text-slate-100 mb-3">
                    Giving Breakdown
                  </div>
                  <div className="space-y-2.5">
                    <BreakdownBar label="Tithe" pct={44.9} color="bg-[#5B46F6]" />
                    <BreakdownBar label="Offering" pct={24.5} color="bg-emerald-500" />
                    <BreakdownBar label="Welfare" pct={18.7} color="bg-amber-500" />
                    <BreakdownBar label="Building Fund" pct={11.9} color="bg-rose-500" />
                  </div>
                </div>
                <div className="mt-3 pt-2.5 border-t border-slate-200/70 dark:border-slate-800 space-y-1.5">
                  <BreakdownBar label="Online Giving" pct={29.0} color="bg-indigo-400" />
                  <BreakdownBar label="Cash / Transfer" pct={71.0} color="bg-indigo-600" />
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 3. LIVE STUDIO 6-CARD FEATURE GRID */}
      <section
        id="live-studio"
        className="py-20 lg:py-24 bg-[#F5F6FC] dark:bg-[#0E1424] border-y border-slate-200/60 dark:border-slate-800/70"
      >
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <ScrollReveal variant="fade-up" className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-xl">
              <div className="text-[13px] font-semibold text-[#5B46F6] dark:text-indigo-400 mb-2">
                Live Studio
              </div>
              <h2 className="font-display font-extrabold text-[32px] sm:text-[38px] leading-[1.14] tracking-[-0.03em] text-slate-900 dark:text-white">
                Built for Sunday projection, audio, and live cameras.
              </h2>
            </div>

            <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 p-3.5 shadow-sm max-w-md w-full">
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="text-[11px] font-semibold text-[#5B46F6] dark:text-indigo-400">
                  Try scripture in a keystroke
                </span>
                <div className="flex gap-1">
                  {["jn 3 16", "ps 46 1", "ps 23 1"].map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setScriptureQuery(preset)}
                      className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-[10px] font-mono-code text-slate-600 dark:text-slate-300 hover:bg-indigo-50 cursor-pointer"
                    >
                      {preset}
                    </button>
                  ))}
                </div>
              </div>
              <input
                type="text"
                value={scriptureQuery}
                onChange={(e) => setScriptureQuery(e.target.value)}
                placeholder='Type e.g. "jn 3 16" or "ps 46 1"'
                className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 py-1.5 text-xs font-mono-code mb-2 outline-none focus:border-[#5B46F6]"
              />
              <div className="rounded-lg bg-slate-950 text-white px-3 py-2 text-xs">
                <span className="text-indigo-400 font-bold mr-2">
                  {matchedScripture.ref} ({matchedScripture.translation})
                </span>
                <span className="text-slate-200">{matchedScripture.text}</span>
              </div>
            </div>
          </ScrollReveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-12">
            <ScrollReveal delayMs={0}>
              <StudioFeatureItem
                icon={<BookOpen className="w-[18px] h-[18px]" />}
                title="Scripture in a keystroke"
                desc='Type "jn 3 16" and it&apos;s ready. Five translations live on your computer, so a weak connection never holds up the sermon.'
              />
            </ScrollReveal>
            <ScrollReveal delayMs={70}>
              <StudioFeatureItem
                icon={<Music className="w-[18px] h-[18px]" />}
                title="Song lyrics, found once"
                desc="Search for a song online, save it, and step through verse and chorus with the arrow keys. Bring your EasyWorship library across in one go."
              />
            </ScrollReveal>
            <ScrollReveal delayMs={140}>
              <StudioFeatureItem
                icon={<Layers className="w-[18px] h-[18px]" />}
                title="Graphics over the camera"
                desc="A verse or a name strap over the live camera as a lower third, with the picture still moving behind it."
              />
            </ScrollReveal>
            <ScrollReveal delayMs={210}>
              <StudioFeatureItem
                icon={<Disc className="w-[18px] h-[18px]" />}
                title="Record with the desk's sound"
                desc="Record the service with your sound desk's mix and publish it to the Sermons library in your members' app."
              />
            </ScrollReveal>
            <ScrollReveal delayMs={280}>
              <StudioFeatureItem
                icon={<ImageIcon className="w-[18px] h-[18px]" />}
                title="Your backgrounds, your logo"
                desc="A background for scripture, songs and announcements, and your logo in the corner of the screen."
              />
            </ScrollReveal>
            <ScrollReveal delayMs={350}>
              <StudioFeatureItem
                icon={<MonitorPlay className="w-[18px] h-[18px]" />}
                title="Works with OBS"
                desc="Already stream with OBS? Add Vision's scripture and lyrics to it as a browser source and keep your setup."
              />
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* 4. BRANDED MEMBER APP CUSTOMIZER */}
      <BrandedAppShowcase />

      {/* 5. COURSES & LIBRARY DISCIPLESHIP SECTION */}
      <section className="py-16 sm:py-20 lg:py-28 border-t border-slate-100 dark:border-slate-800/80">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-8 grid lg:grid-cols-[440px_1fr] gap-10 lg:gap-16 items-center">
          <ScrollReveal variant="fade-left" className="min-w-0">
            <div className="text-[13px] font-semibold text-[#5B46F6] dark:text-indigo-400 mb-3">
              Courses &amp; library
            </div>
            <h2 className="font-display font-extrabold text-[34px] sm:text-[42px] leading-[1.1] tracking-[-0.03em] text-slate-900 dark:text-white">
              Disciple your members, start to finish.
            </h2>
            <p className="mt-4 text-[15.5px] leading-[1.65] text-slate-600 dark:text-slate-300">
              Build a course from video, PDF or text lessons with quizzes along the way. Sell it or
              give it away. Your e-books live in the same app, with a proper reader.
            </p>
            <Link
              href="/workspace?tab=courses"
              className="mt-6 inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#5B46F6] dark:text-indigo-400 hover:underline"
            >
              Open Discipleship Builder in App Demo →
            </Link>
          </ScrollReveal>

          <ScrollReveal variant="fade-right" delayMs={110} className="rounded-2xl bg-white dark:bg-[#111827] border border-slate-200/90 dark:border-slate-800 shadow-[0_20px_60px_-18px_rgba(15,23,42,0.08)] p-6 sm:p-7">
            <div className="flex items-center justify-between gap-4 mb-3">
              <h3 className="text-[15px] font-bold text-slate-900 dark:text-white">
                Foundations of Faith
              </h3>
              <span className="text-xs font-medium text-slate-400 tabular-nums">
                {completedCount} of {lessons.length} done
              </span>
            </div>

            <div className="h-1.5 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden mb-6">
              <div
                className="h-full rounded-full bg-[#5B46F6] transition-all duration-300"
                style={{ width: `${Math.round((completedCount / lessons.length) * 100)}%` }}
              />
            </div>

            <div className="space-y-3">
              {lessons.map((lesson) => {
                const isLocked = Boolean(lesson.locked && completedCount < lessons.length - 1);
                return (
                  <button
                    key={lesson.id}
                    type="button"
                    disabled={isLocked}
                    onClick={() => onToggleLesson(lesson.id)}
                    title={
                      isLocked
                        ? "Complete the previous lessons to unlock"
                        : "Click to toggle lesson completion"
                    }
                    className={`w-full flex items-center justify-between gap-4 py-2 px-2 rounded-xl text-left transition-colors ${
                      isLocked
                        ? "opacity-55 cursor-not-allowed"
                        : "hover:bg-slate-50 dark:hover:bg-slate-800/50 cursor-pointer"
                    }`}
                  >
                    <div className="flex items-center gap-3.5">
                      {lesson.completed ? (
                        <span className="w-6 h-6 rounded-full bg-[#5B46F6] text-white flex items-center justify-center shrink-0">
                          <Check className="w-3.5 h-3.5" />
                        </span>
                      ) : isLocked ? (
                        <span className="w-6 h-6 rounded-full border border-slate-200 dark:border-slate-700 text-slate-400 flex items-center justify-center shrink-0">
                          <Lock className="w-3 h-3" />
                        </span>
                      ) : (
                        <span className="w-6 h-6 rounded-full border-2 border-[#5B46F6] flex items-center justify-center shrink-0">
                          <span className="w-2 h-2 rounded-full bg-[#5B46F6]" />
                        </span>
                      )}
                      <span
                        className={`text-[14px] font-medium ${
                          isLocked ? "text-slate-400" : "text-slate-800 dark:text-slate-100"
                        }`}
                      >
                        {lesson.title}
                      </span>
                    </div>
                    <span className="text-xs text-slate-400">{lesson.type}</span>
                  </button>
                );
              })}
            </div>
            <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 text-[11.5px] text-slate-400">
              Tip: Click &ldquo;Prayer and the Word&rdquo; above to complete it and unlock the final
              assessment.
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 6. STAY CONNECTED 4-COLUMN ROW */}
      <section
        id="messaging"
        className="py-20 lg:py-24 border-t border-slate-100 dark:border-slate-800/80"
      >
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <ScrollReveal variant="fade-up" className="max-w-xl mb-14">
            <div className="text-[13px] font-semibold text-[#5B46F6] dark:text-indigo-400 mb-3">
              Stay connected
            </div>
            <h2 className="font-display font-extrabold text-[34px] sm:text-[42px] leading-[1.12] tracking-[-0.03em] text-slate-900 dark:text-white">
              Reach every member,
              <br />
              however they prefer.
            </h2>
            <p className="mt-4 text-[16px] leading-[1.6] text-slate-600 dark:text-slate-300">
              One message, one audience filter, four ways to land in front of someone. Birthday
              messages go out on the day by themselves.
            </p>
          </ScrollReveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <ScrollReveal delayMs={0}>
              <ChannelColumn
                icon={<Bell className="w-[18px] h-[18px]" />}
                title="Push notifications"
                desc="On a member's phone the moment it matters, even with the app closed."
              />
            </ScrollReveal>
            <ScrollReveal delayMs={80}>
              <ChannelColumn
                icon={<Smartphone className="w-[18px] h-[18px]" />}
                title="In-app alerts"
                desc="A feed inside the member app, for anyone who turned notifications off."
              />
            </ScrollReveal>
            <ScrollReveal delayMs={160}>
              <ChannelColumn
                icon={<Mail className="w-[18px] h-[18px]" />}
                title="Email"
                desc="Campaigns, receipts and birthday messages, sent in your church's name."
              />
            </ScrollReveal>
            <ScrollReveal delayMs={240}>
              <ChannelColumn
                icon={<MessageSquare className="w-[18px] h-[18px]" />}
                title="SMS"
                desc="For members without the app. Pay only for what you send."
              />
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* 7. FREE SMS CREDITS CARD */}
      <section id="credits" className="pb-16 sm:pb-24 px-4 sm:px-8">
        <ScrollReveal variant="zoom-in" className="max-w-[1040px] mx-auto rounded-[24px] sm:rounded-[28px] border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-[#111827] shadow-[0_24px_70px_-20px_rgba(15,23,42,0.08)] overflow-hidden relative">
          <div className="absolute right-0 bottom-0 w-96 h-96 bg-[radial-gradient(circle_at_75%_75%,rgba(245,158,11,0.12),transparent_65%)] pointer-events-none" />

          <div className="p-6 sm:p-12 lg:p-14 grid md:grid-cols-[1fr_auto] gap-8 sm:gap-10 items-center relative z-10">
            <div className="min-w-0">
              <h2 className="font-display font-extrabold text-[34px] sm:text-[40px] leading-[1.12] tracking-[-0.03em] text-slate-900 dark:text-white">
                Send your first SMS
                <br />
                <span className="text-[#5B46F6] dark:text-indigo-400">on us.</span>
              </h2>
              <p className="mt-4 text-[15.5px] leading-[1.6] text-slate-600 dark:text-slate-300 max-w-md">
                Every new church gets 30 free Vision Credits on the free trial or any paid plan. One
                credit sends one SMS to one person.
              </p>

              <ul className="mt-6 space-y-2.5 text-[14px] text-slate-600 dark:text-slate-300">
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#5B46F6] shrink-0" />
                  Added the first time you open your dashboard
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#5B46F6] shrink-0" />
                  1 credit = 1 SMS, and credits are for SMS only
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#5B46F6] shrink-0" />
                  Top up any time from the Messages page
                </li>
              </ul>

              <div className="mt-6 flex flex-wrap items-center gap-5">
                <Link
                  href="/register"
                  className="inline-flex items-center gap-2 text-[14.5px] font-semibold text-[#5B46F6] dark:text-indigo-400 hover:underline"
                >
                  Get started free
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/workspace?tab=messages"
                  className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
                >
                  Try SMS composer in App UI →
                </Link>
              </div>

              <p className="mt-6 text-[11.5px] text-slate-400 max-w-sm leading-relaxed">
                One gift per church. SMS sending unlocks once your church is verified.
              </p>
            </div>

            <div className="flex justify-center">
              <CreditsCoinIllustration />
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* 8. PRICING SECTION */}
      <section
        id="pricing"
        className="py-20 lg:py-28 soft-radial-aura border-t border-slate-100 dark:border-slate-800/80"
      >
        <div className="max-w-[1220px] mx-auto px-5 sm:px-8">
          <ScrollReveal variant="fade-up" className="text-center max-w-2xl mx-auto">
            <div className="text-[13px] font-semibold text-[#5B46F6] dark:text-indigo-400 mb-3">
              Pricing
            </div>
            <h2 className="font-display font-extrabold text-[34px] sm:text-[44px] leading-[1.12] tracking-[-0.03em] text-slate-900 dark:text-white">
              Plans that grow with your church
            </h2>
            <p className="mt-3.5 text-[15px] text-slate-500 dark:text-slate-400 leading-relaxed">
              30-day free trial once you&apos;re verified. No card needed, one trial per church, and
              30 free SMS credits for every new church.
            </p>

            <div className="mt-7 inline-flex items-center p-1 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
              <button
                type="button"
                onClick={() => setBillingCycle("monthly")}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                  billingCycle === "monthly"
                    ? "bg-slate-900 dark:bg-white text-white dark:text-slate-900"
                    : "text-slate-500 hover:text-slate-900 dark:hover:text-white"
                }`}
              >
                Monthly
              </button>
              <button
                type="button"
                onClick={() => setBillingCycle("yearly")}
                className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                  billingCycle === "yearly"
                    ? "bg-slate-900 dark:bg-white text-white dark:text-slate-900"
                    : "text-slate-500 hover:text-slate-900 dark:hover:text-white"
                }`}
              >
                Yearly
                <span className="px-1.5 py-0.5 rounded-full bg-emerald-100 text-emerald-700 text-[10px] font-bold">
                  SAVE 10%
                </span>
              </button>
            </div>
          </ScrollReveal>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-y-8 md:gap-5 items-stretch">
            {PRICING_PLANS.map((plan, idx) => {
              const price =
                plan.monthlyPrice === null
                  ? null
                  : billingCycle === "yearly"
                    ? Math.round(plan.monthlyPrice * 0.9)
                    : plan.monthlyPrice;

              return (
                <ScrollReveal
                  key={plan.id}
                  delayMs={idx * 80}
                  className={`relative rounded-2xl p-6 flex flex-col justify-between bg-white dark:bg-[#111827] transition-shadow ${
                    plan.popular
                      ? "border-2 border-[#5B46F6] shadow-[0_24px_60px_-15px_rgba(91,70,246,0.20)]"
                      : "border border-slate-200/90 dark:border-slate-800 shadow-sm"
                  }`}
                >
                  {plan.popular && (
                    <span className="absolute -top-3 left-6 px-3 py-0.5 rounded-full bg-[#5B46F6] text-white text-[10px] font-bold tracking-wider uppercase">
                      MOST POPULAR
                    </span>
                  )}

                  <div>
                    <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                      {plan.name}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1.5 min-h-[34px]">
                      {plan.tagline}
                    </p>

                    <div className="mt-5 mb-5">
                      {price !== null ? (
                        <div>
                          <div className="flex items-baseline gap-2">
                            {plan.strikePrice && (
                              <span className="text-xs text-slate-400 line-through tabular-nums">
                                {formatNaira(plan.strikePrice)}
                              </span>
                            )}
                            <span className="font-display text-3xl font-extrabold text-slate-900 dark:text-white tabular-nums">
                              {formatNaira(price)}
                            </span>
                            <span className="text-xs text-slate-400">/mo</span>
                          </div>
                          {plan.popular && (
                            <div className="text-[11px] font-semibold text-emerald-600 mt-1">
                              ₦0 due today · 30-day free trial
                            </div>
                          )}
                        </div>
                      ) : (
                        <div className="font-display text-3xl font-extrabold text-slate-900 dark:text-white">
                          Custom
                        </div>
                      )}
                    </div>

                    <Link
                      href={`/register?plan=${plan.id}`}
                      className={`w-full py-2.5 rounded-full text-xs font-semibold flex items-center justify-center gap-1.5 transition-all ${
                        plan.popular
                          ? "bg-[#5B46F6] hover:bg-[#4B36E5] text-white shadow-md"
                          : "border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-800"
                      }`}
                    >
                      {plan.cta}
                      {plan.id !== "enterprise" && <ArrowRight className="w-3.5 h-3.5" />}
                    </Link>

                    <ul className="mt-6 space-y-2.5 text-xs text-slate-600 dark:text-slate-300">
                      {plan.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-slate-400 dark:text-slate-500 shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 9. 4-STEP ONBOARDING SECTION */}
      <section className="py-20 lg:py-28 border-t border-slate-100 dark:border-slate-800/80">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8">
          <ScrollReveal variant="fade-up" className="max-w-xl mb-16">
            <h2 className="font-display font-extrabold text-[36px] sm:text-[46px] leading-[1.08] tracking-[-0.03em] text-slate-900 dark:text-white">
              Set up in minutes,
              <br />
              not months.
            </h2>
            <p className="mt-4 text-[16px] leading-[1.6] text-slate-600 dark:text-slate-300">
              Start with 30 days of the full product, free. We&apos;ll add 30 SMS credits so your
              first message is on us.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href="/register"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#5B46F6] hover:bg-[#4B36E5] text-white text-sm font-semibold shadow-md"
              >
                Start free for 30 days
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/login"
                className="px-6 py-3.5 rounded-full border border-slate-200 dark:border-slate-700 text-sm font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 inline-flex items-center justify-center"
              >
                Log in
              </Link>
            </div>
          </ScrollReveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                num: "01",
                title: "Find your church",
                desc: "Search your church's name and we fill in the profile from Google Places.",
              },
              {
                num: "02",
                title: "Verify it",
                desc: "Your CAC IT or RC number confirms it instantly, or upload a document for a 24-hour review.",
              },
              {
                num: "03",
                title: "Set it up",
                desc: "Add your logo, your services and your team. Most churches finish in under ten minutes.",
              },
              {
                num: "04",
                title: "Run it",
                desc: "Import your members, connect giving, and take your first attendance the same day.",
              },
            ].map((step, idx) => (
              <ScrollReveal
                key={step.num}
                delayMs={idx * 90}
                className="pt-5 border-t border-slate-200/80 dark:border-slate-800"
              >
                <div className="font-mono-code text-xs font-semibold text-[#5B46F6] dark:text-indigo-400 mb-3">
                  {step.num}
                </div>
                <h3 className="font-display text-[15.5px] font-bold text-slate-900 dark:text-white mb-2">
                  {step.title}
                </h3>
                <p className="text-[13.5px] leading-[1.6] text-slate-500 dark:text-slate-400">
                  {step.desc}
                </p>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 10. DEEP NAVY FOOTER */}
      <VisionFooter onOpenFindChurch={onOpenFindChurch} />
    </div>
  );
};

const FinanceStatCard: React.FC<{
  label: string;
  value: string;
  sub: string;
  subColor?: string;
}> = ({ label, value, sub, subColor = "text-slate-400" }) => (
  <div className="rounded-xl border border-slate-100 dark:border-slate-800 p-2.5 bg-[#FAFBFD] dark:bg-slate-900/50">
    <div className="text-[9.5px] text-slate-400 truncate">{label}</div>
    <div className="text-[13px] font-bold text-slate-900 dark:text-white tabular-nums mt-0.5 truncate">
      {value}
    </div>
    <div className={`text-[9px] font-medium mt-0.5 truncate ${subColor}`}>{sub}</div>
  </div>
);

const BreakdownBar: React.FC<{ label: string; pct: number; color: string }> = ({
  label,
  pct,
  color,
}) => (
  <div>
    <div className="flex items-center justify-between text-[10px] mb-1">
      <span className="text-slate-600 dark:text-slate-300">{label}</span>
      <span className="font-semibold text-slate-800 dark:text-slate-100 tabular-nums">{pct}%</span>
    </div>
    <div className="h-1.5 rounded-full bg-slate-200/70 dark:bg-slate-800 overflow-hidden">
      <div className={`h-full rounded-full ${color}`} style={{ width: `${pct}%` }} />
    </div>
  </div>
);

const StudioFeatureItem: React.FC<{
  icon: React.ReactNode;
  title: string;
  desc: string;
}> = ({ icon, title, desc }) => (
  <div className="pt-5 border-t border-slate-200/80 dark:border-slate-800">
    <div className="text-[#5B46F6] dark:text-indigo-400 mb-3.5">{icon}</div>
    <h3 className="font-display text-[16px] font-bold text-slate-900 dark:text-white mb-2">
      {title}
    </h3>
    <p className="text-[14px] leading-[1.6] text-slate-600 dark:text-slate-300">{desc}</p>
  </div>
);

const ChannelColumn: React.FC<{
  icon: React.ReactNode;
  title: string;
  desc: string;
}> = ({ icon, title, desc }) => (
  <div className="pt-5 border-t border-slate-200/80 dark:border-slate-800">
    <div className="text-[#5B46F6] dark:text-indigo-400 mb-3.5">{icon}</div>
    <h3 className="font-display text-[15.5px] font-bold text-slate-900 dark:text-white mb-1.5">
      {title}
    </h3>
    <p className="text-[14px] leading-[1.6] text-slate-600 dark:text-slate-300">{desc}</p>
  </div>
);
