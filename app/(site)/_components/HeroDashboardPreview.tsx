"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  LayoutDashboard,
  BarChart3,
  Users,
  CheckSquare,
  Calendar,
  HeartHandshake,
  Landmark,
  MessageSquare,
  UserCheck,
  Sparkles,
  Award,
  Video,
  Search,
  Moon,
  ArrowUpRight,
  Radio,
} from "lucide-react";
import {
  MONTHLY_MEMBER_BARS,
  SUNDAY_ATTENDANCE_BARS,
  formatNaira,
} from "../_data/visionData";
import { VisionMark } from "./BrandMark";

interface HeroDashboardPreviewProps {
  totalGiving: number;
  memberCount: number;
}

type ReportTab =
  | "Overview"
  | "Membership"
  | "Finance"
  | "Attendance"
  | "Communications"
  | "Export";

export const HeroDashboardPreview: React.FC<HeroDashboardPreviewProps> = ({
  totalGiving,
  memberCount,
}) => {
  const [activeNav, setActiveNav] = useState<string>("reports");
  const [reportTab, setReportTab] = useState<ReportTab>("Overview");
  const [scriptureIdx, setScriptureIdx] = useState(0);

  const liveOverlays = [
    {
      ref: "PSALM 46:1 · NKJV",
      text: "God is our refuge and strength, a very present help in trouble.",
      speaker: "Pastor Tunde Adeyemi · Main Sanctuary",
    },
    {
      ref: "JOHN 3:16 · NIV",
      text: "For God so loved the world that he gave his one and only Son...",
      speaker: "Sunday Celebration Service · Live Stream",
    },
    {
      ref: "ISAIAH 40:31 · KJV",
      text: "But they that wait upon the Lord shall renew their strength...",
      speaker: "Midweek Word & Prayer · Studio Feed",
    },
  ];

  const activeScripture = liveOverlays[scriptureIdx];

  const mobileNavItems = [
    { id: "reports", label: "Reports" },
    { id: "dashboard", label: "Dashboard" },
    { id: "members", label: "Members" },
    { id: "attendance", label: "Attendance" },
    { id: "giving", label: "Giving" },
    { id: "studio", label: "Live Studio" },
  ];

  return (
    <div className="relative w-full min-w-0">
      <div className="relative rounded-2xl bg-white dark:bg-[#111827] border border-slate-200/90 dark:border-slate-800 shadow-[0_28px_80px_-18px_rgba(15,23,42,0.14)] dark:shadow-[0_28px_80px_-18px_rgba(0,0,0,0.7)] overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-[172px_1fr] md:min-h-[465px]">
          {/* Desktop Sidebar */}
          <aside className="hidden md:flex bg-[#FAFBFD] dark:bg-[#0D1322] border-r border-slate-100 dark:border-slate-800/80 p-3 flex-col justify-between select-none">
            <div>
              <div className="flex items-center gap-2 px-1.5 py-1.5 mb-3">
                <VisionMark size={20} />
                <div className="min-w-0">
                  <div className="text-[11px] font-bold text-slate-900 dark:text-white truncate">
                    Vision Ministries
                  </div>
                  <div className="text-[9.5px] text-slate-400 truncate">
                    Church workspace
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <div>
                  <div className="px-2 text-[9px] font-semibold tracking-wider text-slate-400 uppercase mb-1">
                    Overview
                  </div>
                  <NavBtn
                    icon={<LayoutDashboard className="w-3.5 h-3.5" />}
                    label="Dashboard"
                    active={activeNav === "dashboard"}
                    onClick={() => setActiveNav("dashboard")}
                  />
                  <NavBtn
                    icon={<BarChart3 className="w-3.5 h-3.5" />}
                    label="Reports"
                    active={activeNav === "reports"}
                    onClick={() => setActiveNav("reports")}
                  />
                </div>

                <div>
                  <div className="px-2 text-[9px] font-semibold tracking-wider text-slate-400 uppercase mb-1">
                    Ministry
                  </div>
                  <NavBtn
                    icon={<Users className="w-3.5 h-3.5" />}
                    label="Members"
                    active={activeNav === "members"}
                    onClick={() => setActiveNav("members")}
                  />
                  <NavBtn
                    icon={<CheckSquare className="w-3.5 h-3.5" />}
                    label="Attendance"
                    active={activeNav === "attendance"}
                    onClick={() => setActiveNav("attendance")}
                  />
                  <NavBtn
                    icon={<Calendar className="w-3.5 h-3.5" />}
                    label="Events"
                    active={activeNav === "events"}
                    onClick={() => setActiveNav("events")}
                  />
                </div>

                <div>
                  <div className="px-2 text-[9px] font-semibold tracking-wider text-slate-400 uppercase mb-1">
                    Finance
                  </div>
                  <NavBtn
                    icon={<HeartHandshake className="w-3.5 h-3.5" />}
                    label="Giving"
                    active={activeNav === "giving"}
                    onClick={() => setActiveNav("giving")}
                  />
                  <NavBtn
                    icon={<Landmark className="w-3.5 h-3.5" />}
                    label="Giving Accounts"
                    active={activeNav === "accounts"}
                    onClick={() => setActiveNav("accounts")}
                  />
                </div>

                <div>
                  <div className="px-2 text-[9px] font-semibold tracking-wider text-slate-400 uppercase mb-1">
                    Engagement
                  </div>
                  <NavBtn
                    icon={<MessageSquare className="w-3.5 h-3.5" />}
                    label="Messages"
                    active={activeNav === "messages"}
                    onClick={() => setActiveNav("messages")}
                  />
                  <NavBtn
                    icon={<UserCheck className="w-3.5 h-3.5" />}
                    label="Follow-Up"
                    active={activeNav === "followup"}
                    onClick={() => setActiveNav("followup")}
                  />
                  <NavBtn
                    icon={<Sparkles className="w-3.5 h-3.5" />}
                    label="Prayer Requests"
                    active={activeNav === "prayers"}
                    onClick={() => setActiveNav("prayers")}
                  />
                  <NavBtn
                    icon={<Award className="w-3.5 h-3.5" />}
                    label="Testimonies"
                    active={activeNav === "testimonies"}
                    onClick={() => setActiveNav("testimonies")}
                  />
                </div>

                <div>
                  <div className="px-2 text-[9px] font-semibold tracking-wider text-slate-400 uppercase mb-1">
                    Media
                  </div>
                  <NavBtn
                    icon={<Video className="w-3.5 h-3.5" />}
                    label="Live Studio"
                    active={activeNav === "studio"}
                    onClick={() => setActiveNav("studio")}
                  />
                </div>
              </div>
            </div>
          </aside>

          {/* Main Dashboard Pane */}
          <div className="p-3.5 sm:p-5 flex flex-col gap-3.5 bg-white dark:bg-[#111827] min-w-0">
            {/* Mobile Workspace  */}
            <div className="flex md:hidden items-center justify-between gap-2 pb-2 border-b border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-2 min-w-0">
                <VisionMark size={20} />
                <span className="text-xs font-bold text-slate-900 dark:text-white truncate">
                  Vision Ministries
                </span>
              </div>
              <Link
                href={`/workspace?tab=${activeNav}`}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#5B46F6]/10 text-[#5B46F6] dark:text-indigo-300 text-[10.5px] font-semibold shrink-0"
              >
                Open full UI
                <ArrowUpRight className="w-3 h-3" />
              </Link>
            </div>

            {/* Mobile Horizontal Section  */}
            <div className="flex md:hidden items-center gap-1.5 overflow-x-auto pb-1">
              {mobileNavItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveNav(item.id)}
                  className={`px-2.5 py-1 rounded-full text-[11px] font-semibold whitespace-nowrap shrink-0 cursor-pointer ${
                    activeNav === item.id
                      ? "bg-[#5B46F6] text-white"
                      : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {/* Desktop Top Bar */}
            <div className="hidden md:flex items-center justify-between gap-2 pb-2 border-b border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg bg-slate-50 dark:bg-slate-800/70 border border-slate-200/70 dark:border-slate-700/70 text-[11px] text-slate-400 flex-1 max-w-[230px]">
                <Search className="w-3 h-3 shrink-0" />
                <span className="truncate">Search anything...</span>
                <kbd className="ml-auto text-[9px] px-1 py-0.5 rounded bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-400">
                  windows + K
                </kbd>
              </div>
              <div className="flex items-center gap-2">
                <Link
                  href={`/workspace?tab=${activeNav}`}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#5B46F6]/10 text-[#5B46F6] dark:text-indigo-300 text-[10.5px] font-semibold hover:bg-[#5B46F6]/20 transition-colors"
                >
                  Open full UI
                  <ArrowUpRight className="w-3 h-3" />
                </Link>
                <div className="w-6 h-6 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-500">
                  <Moon className="w-3 h-3" />
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white capitalize">
                {activeNav === "reports"
                  ? "Reports"
                  : activeNav.replace("-", " ")}
              </h3>
              <p className="text-[10.5px] text-slate-400 mt-0.5">
                Comprehensive insights across membership, giving, attendance,
                and communications.
              </p>

              <div className="flex items-center gap-4 mt-2.5 border-b border-slate-100 dark:border-slate-800 overflow-x-auto">
                {(
                  [
                    "Overview",
                    "Membership",
                    "Finance",
                    "Attendance",
                    "Communications",
                    "Export",
                  ] as ReportTab[]
                ).map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setReportTab(tab)}
                    className={`pb-1.5 text-[10.5px] font-medium whitespace-nowrap border-b-2 transition-colors cursor-pointer ${
                      reportTab === tab
                        ? "border-[#5B46F6] text-slate-900 dark:text-white font-semibold"
                        : "border-transparent text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>

            {/* 4 KPI Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              <MiniKpi
                iconBg="bg-indigo-50 dark:bg-indigo-500/15 text-[#5B46F6]"
                icon={<Users className="w-3 h-3" />}
                value={String(memberCount)}
                label="Total Members"
              />
              <MiniKpi
                iconBg="bg-fuchsia-50 dark:bg-fuchsia-500/15 text-fuchsia-600"
                icon={<UserCheck className="w-3 h-3" />}
                value="91"
                label="New This Month"
              />
              <MiniKpi
                iconBg="bg-amber-50 dark:bg-amber-500/15 text-amber-600"
                icon={<CheckSquare className="w-3 h-3" />}
                value="197"
                label="Avg Attendance"
              />
              <MiniKpi
                iconBg="bg-emerald-50 dark:bg-emerald-500/15 text-emerald-600"
                icon={<HeartHandshake className="w-3 h-3" />}
                value={formatNaira(totalGiving)}
                label="Monthly Giving"
              />
            </div>

            {/* Middle Charts Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <div className="rounded-xl border border-slate-100 dark:border-slate-800 p-3 bg-white dark:bg-slate-900/50 min-w-0">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <div className="text-[11px] font-semibold text-slate-800 dark:text-slate-100">
                      {reportTab === "Finance"
                        ? "Monthly Giving"
                        : "New Members"}
                    </div>
                    <div className="text-[9.5px] text-slate-400">
                      Year-to-date
                    </div>
                  </div>
                  <span className="text-[9.5px] font-semibold text-[#5B46F6]">
                    +91 Oct
                  </span>
                </div>
                <div className="h-20 flex items-end gap-1.5 pt-2">
                  {MONTHLY_MEMBER_BARS.map((b) => {
                    const heightPct = Math.max(
                      14,
                      Math.round((b.count / 91) * 100),
                    );
                    return (
                      <div
                        key={b.month}
                        className="flex-1 h-full flex flex-col justify-end items-center gap-1"
                      >
                        <div className="w-full flex-1 flex items-end">
                          <div
                            className={`w-full rounded-t-sm transition-all ${
                              b.highlight
                                ? "bg-[#5B46F6]"
                                : "bg-slate-200/90 dark:bg-slate-700/80"
                            }`}
                            style={{ height: `${heightPct}%` }}
                          />
                        </div>
                        <span className="text-[8px] text-slate-400 leading-none">
                          {b.month}
                        </span>
                      </div>
                    );
                  })}
                </div>
                <div className="mt-2 pt-1.5 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                  <span className="text-[9px] text-slate-400">
                    12-Month Total
                  </span>
                  <span className="text-xs font-bold text-slate-900 dark:text-white tabular-nums">
                    {memberCount}
                  </span>
                </div>
              </div>

              <div className="rounded-xl border border-slate-100 dark:border-slate-800 p-3 bg-white dark:bg-slate-900/50 min-w-0">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <div className="text-[11px] font-semibold text-slate-800 dark:text-slate-100">
                      Attendance Trend
                    </div>
                    <div className="text-[9.5px] text-slate-400">
                      Sunday headcount · last 12 weeks
                    </div>
                  </div>
                </div>
                <div className="h-20 flex items-end gap-1.5 pt-2">
                  {SUNDAY_ATTENDANCE_BARS.map((w, idx) => (
                    <div
                      key={w.week}
                      className="flex-1 h-full flex flex-col justify-end items-center gap-1"
                    >
                      <div className="w-full flex-1 flex items-end">
                        <div
                          className="w-full rounded-t-sm bg-slate-200/90 dark:bg-slate-700/80"
                          style={{ height: `${58 + idx * 5}%` }}
                        />
                      </div>
                      <span className="text-[8px] text-slate-400 leading-none">
                        {w.week}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="mt-2 pt-1.5 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                  <span className="text-[9px] text-slate-400">12-Wk Avg</span>
                  <span className="text-xs font-bold text-slate-900 dark:text-white tabular-nums">
                    197
                  </span>
                </div>
              </div>
            </div>

            {/* Bottom Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <div className="rounded-xl border border-slate-100 dark:border-slate-800 p-3 bg-white dark:bg-slate-900/50 min-w-0">
                <div className="text-[11px] font-semibold text-slate-800 dark:text-slate-100 mb-1">
                  Giving Velocity
                </div>
                <svg
                  viewBox="0 0 220 56"
                  className="w-full h-14 overflow-visible"
                >
                  <defs>
                    <linearGradient
                      id="churchLineFill"
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1"
                    >
                      <stop
                        offset="0%"
                        stopColor="#5B46F6"
                        stopOpacity="0.24"
                      />
                      <stop offset="100%" stopColor="#5B46F6" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M 4 42 L 38 26 L 72 34 L 106 28 L 140 31 L 174 22 L 214 10 L 214 54 L 4 54 Z"
                    fill="url(#churchLineFill)"
                  />
                  <path
                    d="M 4 42 L 38 26 L 72 34 L 106 28 L 140 31 L 174 22 L 214 10"
                    fill="none"
                    stroke="#5B46F6"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  {[
                    [38, 26],
                    [106, 28],
                    [174, 22],
                    [214, 10],
                  ].map(([cx, cy], i) => (
                    <circle key={i} cx={cx} cy={cy} r="2.5" fill="#5B46F6" />
                  ))}
                </svg>
              </div>

              <div className="rounded-xl border border-slate-100 dark:border-slate-800 p-3 bg-white dark:bg-slate-900/50 flex items-center justify-between gap-3 min-w-0">
                <div className="relative w-14 h-14 shrink-0">
                  <svg viewBox="0 0 36 36" className="w-full h-full -rotate-90">
                    <circle
                      cx="18"
                      cy="18"
                      r="13.5"
                      fill="none"
                      stroke="#E2E8F0"
                      strokeWidth="4.5"
                    />
                    <circle
                      cx="18"
                      cy="18"
                      r="13.5"
                      fill="none"
                      stroke="#10B981"
                      strokeWidth="4.5"
                      strokeDasharray="55 100"
                    />
                    <circle
                      cx="18"
                      cy="18"
                      r="13.5"
                      fill="none"
                      stroke="#5B46F6"
                      strokeWidth="4.5"
                      strokeDasharray="24 100"
                      strokeDashoffset="-55"
                    />
                    <circle
                      cx="18"
                      cy="18"
                      r="13.5"
                      fill="none"
                      stroke="#F59E0B"
                      strokeWidth="4.5"
                      strokeDasharray="15 100"
                      strokeDashoffset="-79"
                    />
                  </svg>
                </div>
                <div className="flex-1 space-y-1 text-[9.5px] min-w-0">
                  <div className="font-semibold text-slate-800 dark:text-slate-100 mb-1 truncate">
                    Member Status Breakdown
                  </div>
                  <LegendRow color="bg-slate-400" label="Inactive" val="12" />
                  <LegendRow color="bg-amber-500" label="Visitor" val="24" />
                  <LegendRow
                    color="bg-[#5B46F6]"
                    label="First Timer"
                    val="31"
                  />
                  <LegendRow color="bg-emerald-500" label="Active" val="129" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Inline LIVE Sermon Card for Mobile view or for Bomor */}
      <div
        onClick={() =>
          setScriptureIdx((prev) => (prev + 1) % liveOverlays.length)
        }
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ")
            setScriptureIdx((prev) => (prev + 1) % liveOverlays.length);
        }}
        className="mt-3 lg:hidden rounded-xl overflow-hidden shadow-lg border border-slate-800/40 bg-slate-950 cursor-pointer"
      >
        <LiveStreamCardBody activeScripture={activeScripture} compact />
      </div>

      {/* Floating LIVE Sermon Stream PiP for Desktop */}
      <div
        onClick={() =>
          setScriptureIdx((prev) => (prev + 1) % liveOverlays.length)
        }
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ")
            setScriptureIdx((prev) => (prev + 1) % liveOverlays.length);
        }}
        title="Click to cycle live lower-third scripture"
        className="hidden lg:block absolute -bottom-7 -left-10 w-[252px] rounded-xl overflow-hidden shadow-[0_24px_48px_-10px_rgba(15,23,42,0.48)] border border-white/20 bg-slate-950 cursor-pointer transition-transform hover:-translate-y-0.5 vision-float-slow"
      >
        <LiveStreamCardBody activeScripture={activeScripture} />
      </div>
    </div>
  );
};

const LiveStreamCardBody: React.FC<{
  activeScripture: { ref: string; text: string; speaker: string };
  compact?: boolean;
}> = ({ activeScripture, compact = false }) => (
  <div
    className={`relative ${
      compact ? "p-3.5" : "h-[142px] p-3"
    } bg-gradient-to-br from-[#090E1C] via-[#1B1F4B] to-[#312E81] flex flex-col justify-between gap-2.5 overflow-hidden`}
  >
    <div className="absolute -right-4 -top-4 w-28 h-28 rounded-full bg-indigo-400/20 blur-xl" />
    <div className="absolute left-1/2 -translate-x-1/2 top-3 flex gap-1.5 opacity-35 pointer-events-none">
      <span className="w-2 h-2 rounded-full bg-sky-200 blur-[1px]" />
      <span className="w-2 h-2 rounded-full bg-indigo-200 blur-[1px]" />
      <span className="w-2 h-2 rounded-full bg-white blur-[1px]" />
    </div>

    <div className="relative z-10 flex items-center justify-between">
      <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-rose-600 text-white text-[9px] font-bold tracking-wider uppercase shadow">
        <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
        LIVE
      </span>
      <span className="inline-flex items-center gap-1 text-[9px] text-indigo-200/80 font-medium">
        <Radio className="w-2.5 h-2.5" />
        Tap scripture
      </span>
    </div>

    <div className="relative z-10 rounded-lg bg-slate-950/85 backdrop-blur-sm border border-white/10 px-2.5 py-2">
      <div className="inline-block px-1.5 py-0.5 rounded bg-[#5B46F6] text-[8px] font-bold text-white uppercase tracking-wider mb-1">
        {activeScripture.ref}
      </div>
      <div className="text-[10.5px] font-semibold text-white leading-snug line-clamp-2">
        {activeScripture.text}
      </div>
      <div className="text-[8.5px] text-slate-300 mt-0.5">
        {activeScripture.speaker}
      </div>
    </div>
  </div>
);

const NavBtn: React.FC<{
  icon: React.ReactNode;
  label: string;
  active?: boolean;
  onClick: () => void;
}> = ({ icon, label, active, onClick }) => (
  <button
    type="button"
    onClick={onClick}
    className={`w-full flex items-center gap-2 px-2 py-1.5 rounded-lg text-[11px] font-medium transition-colors cursor-pointer ${
      active
        ? "bg-[#5B46F6]/10 text-[#5B46F6] dark:bg-indigo-500/20 dark:text-indigo-300 font-semibold"
        : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/70"
    }`}
  >
    {icon}
    <span className="truncate">{label}</span>
  </button>
);

const MiniKpi: React.FC<{
  iconBg: string;
  icon: React.ReactNode;
  value: string;
  label: string;
}> = ({ iconBg, icon, value, label }) => (
  <div className="rounded-xl border border-slate-100 dark:border-slate-800 p-2.5 bg-white dark:bg-slate-900/50 min-w-0">
    <div
      className={`w-5 h-5 rounded-md flex items-center justify-center mb-1.5 ${iconBg}`}
    >
      {icon}
    </div>
    <div className="text-[12.5px] sm:text-[13px] font-bold text-slate-900 dark:text-white tabular-nums truncate">
      {value}
    </div>
    <div className="text-[9.5px] text-slate-400 truncate">{label}</div>
  </div>
);

const LegendRow: React.FC<{ color: string; label: string; val: string }> = ({
  color,
  label,
  val,
}) => (
  <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
    <span className="flex items-center gap-1.5">
      <span className={`w-1.5 h-1.5 rounded-full ${color}`} />
      {label}
    </span>
    <span className="font-semibold text-slate-900 dark:text-white tabular-nums">
      {val}
    </span>
  </div>
);
