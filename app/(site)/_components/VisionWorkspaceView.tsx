"use client";
import React, { useState } from "react";
import Link from "next/link";
import {
  LayoutDashboard,
  BarChart3,
  Users,
  CheckSquare,
  HeartHandshake,
  Landmark,
  MessageSquare,
  Sparkles,
  BookOpen,
  Video,
  Search,
  Plus,
  Download,
  Copy,
  Check,
  Radio,
  Send,
  ArrowLeft,
  QrCode,
  Lock,
} from "lucide-react";
import {
  CourseLesson,
  DEDICATED_ACCOUNTS,
  GivingTransaction,
  MONTHLY_GIVING_BARS,
  MONTHLY_MEMBER_BARS,
  MemberRecord,
  MessageCampaign,
  PrayerRequestItem,
  SCRIPTURE_LOOKUP,
  SUNDAY_ATTENDANCE_BARS,
  formatNaira,
} from "../_data/visionData";
import { VisionMark } from "./BrandMark";

export type ChurchTabId =
  | "dashboard"
  | "reports"
  | "members"
  | "attendance"
  | "giving"
  | "messages"
  | "prayers"
  | "courses"
  | "studio";

interface VisionWorkspaceViewProps {
  activeTab: ChurchTabId;
  onTabChange: (tab: ChurchTabId) => void;
  members: MemberRecord[];
  onAddMember: (member: MemberRecord) => void;
  transactions: GivingTransaction[];
  onOpenRecordGiving: () => void;
  campaigns: MessageCampaign[];
  smsCredits: number;
  onSendCampaign: (
    campaign: Omit<MessageCampaign, "id" | "sentAt" | "status">,
  ) => void;
  prayers: PrayerRequestItem[];
  onPrayOver: (id: string) => void;
  lessons: CourseLesson[];
  onToggleLesson: (id: string) => void;
  totalGiving: number;
  titheTotal: number;
  offeringTotal: number;
  welfareTotal: number;
  activeRole: string;
  onChangeRole: (role: string) => void;
}

export const VisionWorkspaceView: React.FC<VisionWorkspaceViewProps> = ({
  activeTab,
  onTabChange,
  members,
  onAddMember,
  transactions,
  onOpenRecordGiving,
  campaigns,
  smsCredits,
  onSendCampaign,
  prayers,
  onPrayOver,
  lessons,
  onToggleLesson,
  totalGiving,
  titheTotal,
  offeringTotal,
  welfareTotal,
  activeRole,
  onChangeRole,
}) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [reportSubTab, setReportSubTab] = useState<
    "Overview" | "Membership" | "Finance" | "Attendance"
  >("Overview");
  const [copiedAcct, setCopiedAcct] = useState<string | null>(null);
  const [attendanceMap, setAttendanceMap] = useState<
    Record<string, "Checked In" | "Child Care" | "Absent">
  >(() => Object.fromEntries(members.map((m) => [m.id, "Checked In"])));

  const [showAddMember, setShowAddMember] = useState(false);
  const [newName, setNewName] = useState("");
  const [newDept, setNewDept] = useState("Choir & Worship");
  const [newStatus, setNewStatus] =
    useState<MemberRecord["status"]>("First Timer");

  const [msgTitle, setMsgTitle] = useState(
    "Sunday Thanksgiving & Anointing Service starts at 8:00 AM",
  );
  const [msgAudience, setMsgAudience] = useState("All Members (196 contacts)");
  const [msgChannels, setMsgChannels] = useState<
    ("Push" | "In-app" | "Email" | "SMS")[]
  >(["Push", "SMS"]);
  const [msgToast, setMsgToast] = useState<string | null>(null);

  const [isLive, setIsLive] = useState(true);
  const [scriptureInput, setScriptureInput] = useState("ps 46 1");
  const [studioMode, setStudioMode] = useState<
    "scripture" | "lyrics" | "camera"
  >("scripture");
  const [lyricSlide, setLyricSlide] = useState(0);

  const lyricSlides = [
    "Great is Thy faithfulness, O God my Father / There is no shadow of turning with Thee",
    "Way maker, miracle worker, promise keeper / Light in the darkness, my God, that is who You are",
    "Holy, holy, holy! Lord God Almighty / Early in the morning our song shall rise to Thee",
  ];

  const normKey = scriptureInput.trim().toLowerCase().replace(/[:]/g, " ");
  const matchedEntry = Object.entries(SCRIPTURE_LOOKUP).find(([k]) =>
    k.startsWith(normKey),
  );
  const activeScripture =
    SCRIPTURE_LOOKUP[normKey] ||
    (matchedEntry ? matchedEntry[1] : SCRIPTURE_LOOKUP["ps 46 1"]);

  const handleCopy = (acct: string) => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(acct.replace(/\s+/g, ""));
    }
    setCopiedAcct(acct);
    setTimeout(() => setCopiedAcct(null), 1500);
  };

  const filteredMembers = members.filter(
    (m) =>
      m.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.department.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.cellGroup.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  const checkedInCount = Object.values(attendanceMap).filter(
    (v) => v !== "Absent",
  ).length;
  const attendancePct = Math.round(
    (checkedInCount / Math.max(1, members.length)) * 100,
  );
  const completedLessons = lessons.filter((l) => l.completed).length;

  const toggleChannel = (ch: "Push" | "In-app" | "Email" | "SMS") => {
    setMsgChannels((prev) =>
      prev.includes(ch)
        ? prev.length > 1
          ? prev.filter((x) => x !== ch)
          : prev
        : [...prev, ch],
    );
  };

  const handleCreateMember = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;
    const initials = newName
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((w) => w[0]?.toUpperCase() || "")
      .join("");
    const created: MemberRecord = {
      id: `VIS-${Math.floor(1047 + Math.random() * 800)}`,
      name: newName.trim(),
      department: newDept,
      cellGroup: "Amassoma Central Cell",
      status: newStatus,
      phone: "+234 803 000 1122",
      email: "member@vision.cc",
      joinedDate: "Nov 2026",
      totalGiven: 0,
      avatarInitials: initials || "MB",
      avatarColor:
        "bg-indigo-100 text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-300",
    };
    onAddMember(created);
    setAttendanceMap((prev) => ({ ...prev, [created.id]: "Checked In" }));
    setNewName("");
    setShowAddMember(false);
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!msgTitle.trim()) return;
    const recipientCount = msgAudience.includes("196") ? 196 : 24;
    const smsCost = msgChannels.includes("SMS") ? Math.min(smsCredits, 6) : 0;
    onSendCampaign({
      title: msgTitle.trim(),
      audience: msgAudience,
      channels: msgChannels,
      recipients: recipientCount,
      creditsUsed: smsCost,
    });
    setMsgToast(
      `Broadcast delivered via ${msgChannels.join(", ")}${smsCost > 0 ? ` (${smsCost} SMS credits used)` : ""}.`,
    );
    setTimeout(() => setMsgToast(null), 3500);
  };

  const exportCsv = () => {
    const csv = [
      "Member ID,Name,Department,Cell Group,Status,Total Given (NGN)",
      ...members.map(
        (m) =>
          `${m.id},"${m.name}","${m.department}","${m.cellGroup}",${m.status},${m.totalGiven}`,
      ),
    ].join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "vision-church-report.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-[calc(100vh-72px)] bg-[#F7F8FC] dark:bg-[#0B0F19] text-slate-900 dark:text-slate-100 flex overflow-x-hidden">
      {/* Left Sidebar */}
      <aside className="hidden md:flex w-[250px] shrink-0 flex-col justify-between bg-white dark:bg-[#0D1322] border-r border-slate-200/80 dark:border-slate-800 p-4">
        <div className="space-y-5">
          <div className="flex items-center gap-2.5 px-2.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200/70 dark:border-slate-800">
            <VisionMark size={26} />
            <div className="min-w-0">
              <div className="text-[13px] font-bold text-slate-900 dark:text-white truncate">
                Vision Ministries
              </div>
              <div className="text-[11px] text-slate-400 truncate">
                Amassoma
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <SidebarSection title="Overview">
              <SidebarItem
                icon={<LayoutDashboard className="w-4 h-4" />}
                label="Dashboard"
                active={activeTab === "dashboard"}
                onClick={() => onTabChange("dashboard")}
              />
              <SidebarItem
                icon={<BarChart3 className="w-4 h-4" />}
                label="Reports"
                active={activeTab === "reports"}
                onClick={() => onTabChange("reports")}
              />
            </SidebarSection>

            <SidebarSection title="Ministry">
              <SidebarItem
                icon={<Users className="w-4 h-4" />}
                label="Members"
                badge={String(190 + members.length)}
                active={activeTab === "members"}
                onClick={() => onTabChange("members")}
              />
              <SidebarItem
                icon={<CheckSquare className="w-4 h-4" />}
                label="QR Attendance"
                active={activeTab === "attendance"}
                onClick={() => onTabChange("attendance")}
              />
            </SidebarSection>

            <SidebarSection title="Finance">
              <SidebarItem
                icon={<HeartHandshake className="w-4 h-4" />}
                label="Giving & Accounts"
                active={activeTab === "giving"}
                onClick={() => onTabChange("giving")}
              />
            </SidebarSection>

            <SidebarSection title="Engagement & Growth">
              <SidebarItem
                icon={<MessageSquare className="w-4 h-4" />}
                label="Messages & SMS"
                badge={`${smsCredits}`}
                active={activeTab === "messages"}
                onClick={() => onTabChange("messages")}
              />
              <SidebarItem
                icon={<Sparkles className="w-4 h-4" />}
                label="Prayer Requests"
                badge={String(prayers.filter((p) => p.status === "New").length)}
                active={activeTab === "prayers"}
                onClick={() => onTabChange("prayers")}
              />
              <SidebarItem
                icon={<BookOpen className="w-4 h-4" />}
                label="Courses & Library"
                active={activeTab === "courses"}
                onClick={() => onTabChange("courses")}
              />
            </SidebarSection>

            <SidebarSection title="Media">
              <SidebarItem
                icon={<Video className="w-4 h-4" />}
                label="Live Studio"
                active={activeTab === "studio"}
                onClick={() => onTabChange("studio")}
              />
            </SidebarSection>
          </div>
        </div>

        <div className="space-y-2.5 pt-4 border-t border-slate-100 dark:border-slate-800">
          <div className="px-2">
            <label className="block text-[10px] font-semibold uppercase tracking-wider text-slate-400 mb-1">
              Demo Persona
            </label>
            <select
              value={activeRole}
              onChange={(e) => onChangeRole(e.target.value)}
              className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-1.5 text-xs font-medium"
            >
              <option value="Follow-Up Lead">Follow-Up Lead</option>
            </select>
          </div>
          <Link
            href="/"
            className="w-full flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Home
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 min-w-0 flex flex-col">
        <div className="bg-white dark:bg-[#111827] border-b border-slate-200/80 dark:border-slate-800 px-4 sm:px-8 py-3.5 flex flex-wrap items-center justify-between gap-3">
          {/* Mobile Workspace Navigation Utility Row */}
          <div className="flex md:hidden items-center justify-between gap-2 w-full pb-1">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-600 dark:text-slate-300"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Back to Home
            </Link>
            <select
              value={activeRole}
              onChange={(e) => onChangeRole(e.target.value)}
              aria-label="Demo Persona"
              className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-1.5 text-xs font-medium"
            >
              <option value="Follow-Up Lead">Follow-Up Lead</option>
            </select>
          </div>

          <div className="flex items-center gap-2.5 flex-1 min-w-[200px] max-w-md px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200/80 dark:border-slate-700/80">
            <Search className="w-4 h-4 text-slate-400 shrink-0" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search members, cell groups, giving..."
              className="bg-transparent text-sm w-full outline-none min-w-0"
            />
          </div>

          <div className="flex md:hidden items-center gap-1.5 overflow-x-auto w-full pb-1">
            {(
              [
                ["dashboard", "Dashboard"],
                ["reports", "Reports"],
                ["members", "Members"],
                ["attendance", "Attendance"],
                ["giving", "Giving"],
                ["messages", "Messages"],
                ["prayers", "Prayers"],
                ["courses", "Courses"],
                ["studio", "Live Studio"],
              ] as [ChurchTabId, string][]
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => onTabChange(id)}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap shrink-0 ${
                  activeTab === id
                    ? "bg-[#5B46F6] text-white"
                    : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onOpenRecordGiving}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#5B46F6] hover:bg-[#4B36E5] text-white text-xs font-semibold shadow-sm cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              Record Giving
            </button>
          </div>
        </div>

        <div className="p-5 sm:p-8 max-w-[1200px] w-full mx-auto space-y-6">
          {(activeTab === "reports" || activeTab === "dashboard") && (
            <>
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h1 className="font-display text-2xl font-extrabold">
                    {activeTab === "dashboard"
                      ? "Ministry Dashboard"
                      : "Reports"}
                  </h1>
                  <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">
                    Comprehensive insights across membership, giving,
                    attendance, and communications.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={exportCsv}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  Export CSV Report
                </button>
              </div>

              <div className="flex items-center gap-6 border-b border-slate-200 dark:border-slate-800">
                {(
                  ["Overview", "Membership", "Finance", "Attendance"] as const
                ).map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setReportSubTab(t)}
                    className={`pb-2.5 text-sm font-medium border-b-2 transition-colors cursor-pointer ${
                      reportSubTab === t
                        ? "border-[#5B46F6] text-slate-900 dark:text-white font-semibold"
                        : "border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200"
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <AppKpiCard
                  label="Total Members"
                  value={String(190 + members.length)}
                  trend="+18% year-to-date"
                />
                <AppKpiCard
                  label="New This Month"
                  value="91"
                  trend="31 first timers"
                />
                <AppKpiCard
                  label="Avg Sunday Attendance"
                  value={`${attendancePct}%`}
                  trend="197 average headcount"
                />
                <AppKpiCard
                  label="Monthly Giving"
                  value={formatNaira(totalGiving)}
                  trend="₦0 pending settlement"
                />
              </div>

              <div className="grid lg:grid-cols-2 gap-5">
                <div className="rounded-2xl bg-white dark:bg-[#111827] border border-slate-200/80 dark:border-slate-800 p-5">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h3 className="text-sm font-bold">
                        {reportSubTab === "Finance"
                          ? "Monthly Giving Trend"
                          : "New Members"}
                      </h3>
                      <p className="text-xs text-slate-400">Year-to-date</p>
                    </div>
                    <span className="text-xs font-semibold text-[#5B46F6]">
                      +91 Oct
                    </span>
                  </div>
                  <div className="h-44 flex items-end gap-2">
                    {MONTHLY_MEMBER_BARS.map((b) => {
                      const pct = Math.max(
                        14,
                        Math.round((b.count / 91) * 100),
                      );
                      return (
                        <div
                          key={b.month}
                          className="flex-1 h-full flex flex-col justify-end items-center gap-1.5"
                        >
                          <div className="w-full flex-1 flex items-end">
                            <div
                              className={`w-full rounded-t-md transition-all ${
                                b.highlight
                                  ? "bg-[#5B46F6]"
                                  : "bg-slate-200/90 dark:bg-slate-700/80"
                              }`}
                              style={{ height: `${pct}%` }}
                            />
                          </div>
                          <span className="text-[11px] text-slate-400 leading-none">
                            {b.month}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="rounded-2xl bg-white dark:bg-[#111827] border border-slate-200/80 dark:border-slate-800 p-5">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h3 className="text-sm font-bold">
                        Sunday Attendance Trend
                      </h3>
                      <p className="text-xs text-slate-400">Last 12 weeks</p>
                    </div>
                    <span className="text-xs font-semibold text-emerald-600">
                      197 avg
                    </span>
                  </div>
                  <div className="h-44 flex items-end gap-2">
                    {SUNDAY_ATTENDANCE_BARS.map((w, idx) => (
                      <div
                        key={w.week}
                        className="flex-1 h-full flex flex-col justify-end items-center gap-1.5"
                      >
                        <div className="w-full flex-1 flex items-end">
                          <div
                            className="w-full rounded-t-md bg-slate-200/90 dark:bg-slate-700/80"
                            style={{ height: `${58 + idx * 5}%` }}
                          />
                        </div>
                        <span className="text-[11px] text-slate-400 leading-none">
                          {w.week}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </>
          )}

          {activeTab === "members" && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h1 className="font-display text-2xl font-extrabold">
                    Members &amp; Follow-Up
                  </h1>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    Track active members, first timers, cell groups, and
                    ministry departments.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setShowAddMember((v) => !v)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#5B46F6] text-white text-xs font-semibold cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  Add Member
                </button>
              </div>

              {showAddMember && (
                <form
                  onSubmit={handleCreateMember}
                  className="rounded-2xl bg-white dark:bg-[#111827] border border-indigo-200 dark:border-indigo-500/30 p-5 grid sm:grid-cols-4 gap-3 items-end"
                >
                  <div>
                    <label className="block text-xs font-medium text-slate-500 mb-1">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      value={newName}
                      onChange={(e) => setNewName(e.target.value)}
                      placeholder="e.g. Sis. Peace Amadi"
                      className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-500 mb-1">
                      Department
                    </label>
                    <select
                      value={newDept}
                      onChange={(e) => setNewDept(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-sm"
                    >
                      <option>Choir &amp; Worship</option>
                      <option>Ushering &amp; Hospitality</option>
                      <option>Media &amp; Live Studio</option>
                      <option>Children Ministry</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-500 mb-1">
                      Status
                    </label>
                    <select
                      value={newStatus}
                      onChange={(e) =>
                        setNewStatus(e.target.value as MemberRecord["status"])
                      }
                      className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-sm"
                    >
                      <option value="First Timer">First Timer</option>
                      <option value="Visitor">Visitor</option>
                      <option value="Active">Active</option>
                    </select>
                  </div>
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-xl bg-[#5B46F6] text-white text-sm font-semibold cursor-pointer"
                  >
                    Save Member
                  </button>
                </form>
              )}

              <div className="rounded-2xl bg-white dark:bg-[#111827] border border-slate-200/80 dark:border-slate-800 overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="border-b border-slate-100 dark:border-slate-800 text-xs text-slate-400 uppercase">
                    <tr>
                      <th className="py-3.5 px-5">Member</th>
                      <th className="py-3.5 px-4">Department</th>
                      <th className="py-3.5 px-4">Cell Group</th>
                      <th className="py-3.5 px-4">Status</th>
                      <th className="py-3.5 px-5 text-right">YTD Giving</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
                    {filteredMembers.map((m) => (
                      <tr
                        key={m.id}
                        className="hover:bg-slate-50/70 dark:hover:bg-slate-800/30"
                      >
                        <td className="py-3.5 px-5">
                          <div className="flex items-center gap-3">
                            <span
                              className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${m.avatarColor}`}
                            >
                              {m.avatarInitials}
                            </span>
                            <div>
                              <div className="font-semibold">{m.name}</div>
                              <div className="text-xs text-slate-400">
                                {m.phone}
                              </div>
                            </div>
                          </div>
                        </td>
                        <td className="py-3.5 px-4 text-slate-600 dark:text-slate-300">
                          {m.department}
                        </td>
                        <td className="py-3.5 px-4 text-slate-500">
                          {m.cellGroup}
                        </td>
                        <td className="py-3.5 px-4">
                          <span
                            className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                              m.status === "Active"
                                ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300"
                                : m.status === "First Timer"
                                  ? "bg-indigo-50 text-[#5B46F6] dark:bg-indigo-500/15 dark:text-indigo-300"
                                  : "bg-amber-50 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300"
                            }`}
                          >
                            {m.status}
                          </span>
                        </td>
                        <td className="py-3.5 px-5 text-right font-semibold tabular-nums">
                          {formatNaira(m.totalGiven)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === "attendance" && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h1 className="font-display text-2xl font-extrabold">
                    QR Service Check-In
                  </h1>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    Tap any member to check in for Sunday Service or
                    Children&apos;s Ministry.
                  </p>
                </div>
                <div className="flex items-center gap-3 px-4 py-2.5 rounded-2xl bg-white dark:bg-[#111827] border border-slate-200/80 dark:border-slate-800">
                  <QrCode className="w-5 h-5 text-[#5B46F6]" />
                  <div className="text-xs">
                    <div className="font-bold">
                      Checked In: {attendancePct}%
                    </div>
                    <div className="text-slate-400">
                      {checkedInCount} of {members.length} sample members
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {members.map((m) => {
                  const status = attendanceMap[m.id] || "Checked In";
                  return (
                    <div
                      key={m.id}
                      className="rounded-2xl bg-white dark:bg-[#111827] border border-slate-200/80 dark:border-slate-800 p-4 flex flex-col justify-between gap-4"
                    >
                      <div className="flex items-center gap-3">
                        <span
                          className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold ${m.avatarColor}`}
                        >
                          {m.avatarInitials}
                        </span>
                        <div>
                          <div className="font-semibold text-sm">{m.name}</div>
                          <div className="text-xs text-slate-400">
                            {m.department}
                          </div>
                        </div>
                      </div>
                      <div className="grid grid-cols-3 gap-1.5">
                        {(["Checked In", "Child Care", "Absent"] as const).map(
                          (opt) => (
                            <button
                              key={opt}
                              type="button"
                              onClick={() =>
                                setAttendanceMap((prev) => ({
                                  ...prev,
                                  [m.id]: opt,
                                }))
                              }
                              className={`py-1.5 rounded-lg text-[11px] font-semibold transition-colors cursor-pointer ${
                                status === opt
                                  ? opt === "Checked In"
                                    ? "bg-emerald-600 text-white"
                                    : opt === "Child Care"
                                      ? "bg-[#5B46F6] text-white"
                                      : "bg-rose-600 text-white"
                                  : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
                              }`}
                            >
                              {opt}
                            </button>
                          ),
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {activeTab === "giving" && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h1 className="font-display text-2xl font-extrabold">
                    Giving &amp; Accounts
                  </h1>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    Dedicated account numbers per fund, Paystack/Flutterwave
                    checkout, and automatic reconciliation.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onOpenRecordGiving}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#5B46F6] hover:bg-[#4B36E5] text-white text-xs font-semibold cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  Record Giving
                </button>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <AppKpiCard
                  label="Total Giving"
                  value={formatNaira(totalGiving)}
                  trend="+14.8% vs last month"
                />
                <AppKpiCard
                  label="Tithes"
                  value={formatNaira(titheTotal)}
                  trend="Acct: 9021 4471 36"
                />
                <AppKpiCard
                  label="Offerings"
                  value={formatNaira(offeringTotal)}
                  trend="Acct: 9021 4471 52"
                />
                <AppKpiCard
                  label="Welfare & Missions"
                  value={formatNaira(welfareTotal)}
                  trend="Acct: 9021 4471 87"
                />
              </div>

              <div className="grid lg:grid-cols-[1.2fr_1fr] gap-5">
                <div className="rounded-2xl bg-white dark:bg-[#111827] border border-slate-200/80 dark:border-slate-800 p-5">
                  <h3 className="text-sm font-bold mb-4">
                    Monthly Giving (NGN)
                  </h3>
                  <div className="h-44 flex items-end gap-2">
                    {MONTHLY_GIVING_BARS.map((m) => (
                      <div
                        key={m.month}
                        className="flex-1 h-full flex flex-col justify-end items-center gap-1.5"
                      >
                        <div className="w-full flex-1 flex items-end">
                          <div
                            className={`w-full rounded-t-md ${
                              m.highlight
                                ? "bg-[#5B46F6]"
                                : "bg-slate-200/90 dark:bg-slate-700/80"
                            }`}
                            style={{
                              height: `${Math.round((m.amount / 3674516) * 100)}%`,
                            }}
                          />
                        </div>
                        <span className="text-[11px] text-slate-400 leading-none">
                          {m.month}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-2xl bg-white dark:bg-[#111827] border border-slate-200/80 dark:border-slate-800 p-5 space-y-3">
                  <div className="flex items-center gap-2 text-sm font-bold">
                    <Landmark className="w-4 h-4 text-[#5B46F6]" />
                    Dedicated Fund Accounts
                  </div>
                  {DEDICATED_ACCOUNTS.map((acct) => (
                    <div
                      key={acct.id}
                      className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800"
                    >
                      <div>
                        <div className="text-xs font-semibold">
                          {acct.fundName}
                        </div>
                        <div className="text-[11px] text-slate-400">
                          {acct.bankName}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleCopy(acct.accountNumber)}
                        className="inline-flex items-center gap-1.5 font-mono-code text-xs font-bold text-[#5B46F6] dark:text-indigo-400 cursor-pointer"
                      >
                        {acct.accountNumber}
                        {copiedAcct === acct.accountNumber ? (
                          <Check className="w-3.5 h-3.5 text-emerald-500" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" />
                        )}
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl bg-white dark:bg-[#111827] border border-slate-200/80 dark:border-slate-800 overflow-x-auto">
                <div className="px-5 py-4 border-b border-slate-100 dark:border-slate-800 font-bold text-sm">
                  Recent Giving Ledger
                </div>
                <table className="w-full text-left text-sm">
                  <thead className="text-xs text-slate-400 uppercase border-b border-slate-100 dark:border-slate-800">
                    <tr>
                      <th className="py-3 px-5">Member</th>
                      <th className="py-3 px-4">Fund</th>
                      <th className="py-3 px-4">Channel</th>
                      <th className="py-3 px-4">Time</th>
                      <th className="py-3 px-5 text-right">Amount</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                    {transactions.map((tx) => (
                      <tr key={tx.id}>
                        <td className="py-3 px-5 font-medium">
                          {tx.memberName}
                        </td>
                        <td className="py-3 px-4 text-slate-600 dark:text-slate-300">
                          {tx.fund}
                        </td>
                        <td className="py-3 px-4 text-xs">{tx.channel}</td>
                        <td className="py-3 px-4 text-xs text-slate-400">
                          {tx.timestamp}
                        </td>
                        <td className="py-3 px-5 text-right font-bold tabular-nums text-emerald-600">
                          +{formatNaira(tx.amount)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === "messages" && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h1 className="font-display text-2xl font-extrabold">
                    Messages &amp; SMS Credits
                  </h1>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    One message, one audience filter, four delivery channels.
                  </p>
                </div>
                <div className="px-4 py-2 rounded-2xl bg-amber-50 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-500/30 text-xs font-bold text-amber-800 dark:text-amber-300 tabular-nums">
                  SMS Balance: {smsCredits} free credits
                </div>
              </div>

              {msgToast && (
                <div className="rounded-xl bg-emerald-50 dark:bg-emerald-500/15 border border-emerald-200 dark:border-emerald-500/30 px-4 py-3 text-sm font-medium text-emerald-800 dark:text-emerald-200">
                  {msgToast}
                </div>
              )}

              <div className="grid lg:grid-cols-[1.1fr_1fr] gap-6">
                <form
                  onSubmit={handleSendMessage}
                  className="rounded-2xl bg-white dark:bg-[#111827] border border-slate-200/80 dark:border-slate-800 p-6 space-y-4"
                >
                  <h3 className="text-sm font-bold">Compose Broadcast</h3>
                  <div>
                    <label className="block text-xs font-medium text-slate-500 mb-1">
                      Audience Filter
                    </label>
                    <select
                      value={msgAudience}
                      onChange={(e) => setMsgAudience(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2.5 text-sm"
                    >
                      <option>All Members (196 contacts)</option>
                      <option>First Timers (24 members)</option>
                      <option>Choir &amp; Media Workers (38 members)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-500 mb-1.5">
                      Delivery Channels
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {(["Push", "In-app", "Email", "SMS"] as const).map(
                        (ch) => (
                          <button
                            key={ch}
                            type="button"
                            onClick={() => toggleChannel(ch)}
                            className={`px-3 py-1.5 rounded-full text-xs font-semibold border cursor-pointer ${
                              msgChannels.includes(ch)
                                ? "bg-[#5B46F6] text-white border-[#5B46F6]"
                                : "border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300"
                            }`}
                          >
                            {ch}
                          </button>
                        ),
                      )}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-500 mb-1">
                      Message Content
                    </label>
                    <textarea
                      rows={3}
                      value={msgTitle}
                      onChange={(e) => setMsgTitle(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent px-3 py-2.5 text-sm"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#5B46F6] hover:bg-[#4B36E5] text-white text-sm font-semibold cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    Send Broadcast
                  </button>
                </form>

                <div className="rounded-2xl bg-white dark:bg-[#111827] border border-slate-200/80 dark:border-slate-800 p-6 space-y-3">
                  <h3 className="text-sm font-bold">Recent Campaigns</h3>
                  {campaigns.map((c) => (
                    <div
                      key={c.id}
                      className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 space-y-1.5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-bold">{c.title}</span>
                        <span className="text-[11px] font-semibold text-emerald-600">
                          {c.status}
                        </span>
                      </div>
                      <div className="text-[11px] text-slate-400">
                        {c.audience} · {c.channels.join(", ")} · {c.sentAt}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === "prayers" && (
            <div className="space-y-5">
              <div>
                <h1 className="font-display text-2xl font-extrabold">
                  Prayer Requests Wall
                </h1>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  Member prayer requests submitted via your branded church app.
                </p>
              </div>
              <div className="grid md:grid-cols-3 gap-4">
                {prayers.map((pr) => (
                  <div
                    key={pr.id}
                    className="rounded-2xl bg-white dark:bg-[#111827] border border-slate-200/80 dark:border-slate-800 p-5 flex flex-col justify-between gap-4"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="px-2.5 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-500/15 text-[#5B46F6] dark:text-indigo-300 text-[11px] font-semibold">
                          {pr.category}
                        </span>
                        <span className="text-[11px] text-slate-400">
                          {pr.submittedAt}
                        </span>
                      </div>
                      <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                        &ldquo;{pr.message}&rdquo;
                      </p>
                      <div className="text-xs text-slate-400 mt-2">
                        — {pr.author}
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => onPrayOver(pr.id)}
                      className={`w-full py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                        pr.status === "Prayed Over"
                          ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300"
                          : "bg-[#5B46F6] text-white hover:bg-[#4B36E5]"
                      }`}
                    >
                      {pr.status === "Prayed Over"
                        ? `✓ Prayed Over (${pr.prayedCount})`
                        : `Mark as Prayed Over (${pr.prayedCount})`}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "courses" && (
            <div className="space-y-5">
              <div>
                <h1 className="font-display text-2xl font-extrabold">
                  Courses &amp; Discipleship Library
                </h1>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  Interactive Foundations of Faith track synced directly to your
                  member app.
                </p>
              </div>
              <div className="rounded-2xl bg-white dark:bg-[#111827] border border-slate-200/80 dark:border-slate-800 p-6 max-w-2xl">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-bold">Foundations of Faith</h3>
                  <span className="text-xs text-slate-400 tabular-nums">
                    {completedLessons} of {lessons.length} done
                  </span>
                </div>
                <div className="h-1.5 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden mb-5">
                  <div
                    className="h-full rounded-full bg-[#5B46F6] transition-all"
                    style={{
                      width: `${Math.round((completedLessons / lessons.length) * 100)}%`,
                    }}
                  />
                </div>
                <div className="space-y-3">
                  {lessons.map((l) => {
                    const isLocked = Boolean(
                      l.locked && completedLessons < lessons.length - 1,
                    );
                    return (
                      <button
                        key={l.id}
                        type="button"
                        disabled={isLocked}
                        onClick={() => onToggleLesson(l.id)}
                        className={`w-full flex items-center justify-between p-3 rounded-xl border text-left transition-colors ${
                          isLocked
                            ? "opacity-55 border-slate-100 dark:border-slate-800 cursor-not-allowed"
                            : "border-slate-200/80 dark:border-slate-800 hover:border-[#5B46F6] cursor-pointer"
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          {l.completed ? (
                            <span className="w-6 h-6 rounded-full bg-[#5B46F6] text-white flex items-center justify-center">
                              <Check className="w-3.5 h-3.5" />
                            </span>
                          ) : isLocked ? (
                            <span className="w-6 h-6 rounded-full border border-slate-300 flex items-center justify-center text-slate-400">
                              <Lock className="w-3 h-3" />
                            </span>
                          ) : (
                            <span className="w-6 h-6 rounded-full border-2 border-[#5B46F6] flex items-center justify-center">
                              <span className="w-2 h-2 rounded-full bg-[#5B46F6]" />
                            </span>
                          )}
                          <div>
                            <div className="text-sm font-semibold">
                              {l.title}
                            </div>
                            <div className="text-xs text-slate-400">
                              {l.previewText}
                            </div>
                          </div>
                        </div>
                        <span className="text-xs font-medium text-slate-400 shrink-0 ml-3">
                          {l.type}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {activeTab === "studio" && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h1 className="font-display text-2xl font-extrabold">
                    Sunday Live Studio
                  </h1>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    Type a scripture keystroke, step through worship lyrics, and
                    overlay lower thirds onto your live camera or OBS source.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setIsLive((v) => !v)}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold cursor-pointer ${
                    isLive
                      ? "bg-rose-600 text-white"
                      : "bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-200"
                  }`}
                >
                  <Radio className="w-3.5 h-3.5" />
                  {isLive ? "● LIVE ON AIR (Pause)" : "OFFLINE (Go Live)"}
                </button>
              </div>

              <div className="grid lg:grid-cols-[1.35fr_1fr] gap-6">
                <div className="rounded-2xl overflow-hidden bg-gradient-to-br from-[#090E1C] via-[#1B1F4B] to-[#312E81] border border-slate-800 p-6 min-h-[310px] flex flex-col justify-between">
                  <div className="flex items-center justify-between">
                    <span
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded text-[11px] font-bold uppercase ${
                        isLive
                          ? "bg-rose-600 text-white"
                          : "bg-slate-700 text-slate-300"
                      }`}
                    >
                      <span
                        className={`w-1.5 h-1.5 rounded-full bg-white ${
                          isLive ? "animate-pulse" : ""
                        }`}
                      />
                      {isLive ? "LIVE" : "STANDBY"}
                    </span>
                    <span className="text-xs text-indigo-200/80">
                      OBS Browser Source · 1080p60 Ready
                    </span>
                  </div>

                  <div className="my-6 text-center text-white px-4">
                    {studioMode === "scripture" ? (
                      <>
                        <div className="text-xs font-bold uppercase tracking-widest text-indigo-300 mb-2">
                          {activeScripture.ref} ({activeScripture.translation})
                        </div>
                        <div className="font-display text-xl sm:text-2xl font-bold leading-snug">
                          &ldquo;{activeScripture.text}&rdquo;
                        </div>
                      </>
                    ) : studioMode === "lyrics" ? (
                      <>
                        <div className="text-xs font-bold uppercase tracking-widest text-emerald-300 mb-2">
                          Worship Projection · Slide {lyricSlide + 1} /{" "}
                          {lyricSlides.length}
                        </div>
                        <div className="font-display text-xl sm:text-2xl font-bold leading-snug">
                          {lyricSlides[lyricSlide]}
                        </div>
                      </>
                    ) : (
                      <>
                        <div className="text-xs font-bold uppercase tracking-widest text-amber-300 mb-2">
                          Sanctuary Main Camera + Lower Third
                        </div>
                        <div className="font-display text-xl sm:text-2xl font-bold">
                          Pastor Tunde Adeyemi · Sunday Word
                        </div>
                      </>
                    )}
                  </div>

                  <div className="rounded-xl bg-slate-950/85 backdrop-blur-md border border-white/10 p-4">
                    <div className="inline-block px-2 py-0.5 rounded bg-[#5B46F6] text-[10px] font-bold text-white uppercase tracking-wider mb-1">
                      {activeScripture.ref} · {activeScripture.translation}
                    </div>
                    <div className="text-sm font-semibold text-white">
                      {activeScripture.text}
                    </div>
                  </div>
                </div>

                <div className="rounded-2xl bg-white dark:bg-[#111827] border border-slate-200/80 dark:border-slate-800 p-5 space-y-4">
                  <h3 className="text-sm font-bold">
                    Live Projection Controls
                  </h3>
                  <div className="grid grid-cols-3 gap-2">
                    {(["scripture", "lyrics", "camera"] as const).map((m) => (
                      <button
                        key={m}
                        type="button"
                        onClick={() => setStudioMode(m)}
                        className={`py-2 rounded-xl text-xs font-semibold capitalize cursor-pointer ${
                          studioMode === m
                            ? "bg-[#5B46F6] text-white"
                            : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
                        }`}
                      >
                        {m}
                      </button>
                    ))}
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-500 mb-1">
                      Scripture Keystroke (e.g. jn 3 16, ps 46 1, ps 23 1)
                    </label>
                    <input
                      type="text"
                      value={scriptureInput}
                      onChange={(e) => setScriptureInput(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent px-3 py-2 text-sm font-mono-code"
                    />
                    <div className="flex flex-wrap gap-1.5 mt-2">
                      {Object.keys(SCRIPTURE_LOOKUP).map((k) => (
                        <button
                          key={k}
                          type="button"
                          onClick={() => {
                            setScriptureInput(k);
                            setStudioMode("scripture");
                          }}
                          className="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-[10.5px] font-mono-code cursor-pointer"
                        >
                          {k}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-500 mb-1">
                      Worship Song Slides
                    </label>
                    <button
                      type="button"
                      onClick={() => {
                        setStudioMode("lyrics");
                        setLyricSlide((s) => (s + 1) % lyricSlides.length);
                      }}
                      className="w-full py-2.5 rounded-xl bg-slate-900 dark:bg-slate-800 text-white text-xs font-semibold cursor-pointer"
                    >
                      Next Song Lyric Slide →
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const SidebarSection: React.FC<{
  title: string;
  children: React.ReactNode;
}> = ({ title, children }) => (
  <div>
    <div className="px-2.5 text-[10px] font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
      {title}
    </div>
    <div className="space-y-0.5">{children}</div>
  </div>
);

const SidebarItem: React.FC<{
  icon: React.ReactNode;
  label: string;
  badge?: string;
  active?: boolean;
  onClick: () => void;
}> = ({ icon, label, badge, active, onClick }) => (
  <button
    type="button"
    onClick={onClick}
    className={`w-full flex items-center justify-between px-2.5 py-2 rounded-xl text-[13px] font-medium transition-colors cursor-pointer ${
      active
        ? "bg-[#5B46F6]/10 text-[#5B46F6] dark:bg-indigo-500/20 dark:text-indigo-300 font-semibold"
        : "text-slate-600 dark:text-slate-400 hover:bg-slate-100/80 dark:hover:bg-slate-800/60"
    }`}
  >
    <span className="flex items-center gap-2.5 truncate">
      {icon}
      <span className="truncate">{label}</span>
    </span>
    {badge && (
      <span className="px-1.5 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-[10.5px] font-semibold text-slate-600 dark:text-slate-300 tabular-nums">
        {badge}
      </span>
    )}
  </button>
);

const AppKpiCard: React.FC<{ label: string; value: string; trend: string }> = ({
  label,
  value,
  trend,
}) => (
  <div className="rounded-2xl bg-white dark:bg-[#111827] border border-slate-200/80 dark:border-slate-800 p-4">
    <div className="text-xs text-slate-400">{label}</div>
    <div className="font-display text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white mt-1 tabular-nums">
      {value}
    </div>
    <div className="text-[11px] font-medium text-emerald-600 dark:text-emerald-400 mt-1">
      {trend}
    </div>
  </div>
);
