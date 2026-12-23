"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { VisionNavbar } from "../_components/VisionNavbar";
import { VisionWorkspaceView, ChurchTabId } from "../_components/VisionWorkspaceView";
import { RecordGivingModal } from "../_components/VisionModals";
import {
  CourseLesson,
  GivingTransaction,
  INITIAL_CAMPAIGNS,
  INITIAL_COURSE_LESSONS,
  INITIAL_MEMBERS,
  INITIAL_PRAYERS,
  INITIAL_TRANSACTIONS,
  MemberRecord,
  MessageCampaign,
  PrayerRequestItem,
} from "../_data/visionData";

const TAB_MAP: Record<string, ChurchTabId> = {
  dashboard: "dashboard",
  reports: "reports",
  members: "members",
  attendance: "attendance",
  events: "dashboard",
  giving: "giving",
  accounts: "giving",
  messages: "messages",
  followup: "members",
  prayers: "prayers",
  testimonies: "prayers",
  courses: "courses",
  studio: "studio",
};

export default function VisionWorkspacePage() {
  const router = useRouter();
  const [appTab, setAppTab] = useState<ChurchTabId>("reports");
  const [activeRole, setActiveRole] = useState("Senior Pastor");

  const [members, setMembers] = useState<MemberRecord[]>(INITIAL_MEMBERS);
  const [transactions, setTransactions] = useState<GivingTransaction[]>(INITIAL_TRANSACTIONS);
  const [campaigns, setCampaigns] = useState<MessageCampaign[]>(INITIAL_CAMPAIGNS);
  const [prayers, setPrayers] = useState<PrayerRequestItem[]>(INITIAL_PRAYERS);
  const [lessons, setLessons] = useState<CourseLesson[]>(INITIAL_COURSE_LESSONS);
  const [smsCredits, setSmsCredits] = useState(30);

  const [totalGiving, setTotalGiving] = useState(3674516);
  const [titheTotal, setTitheTotal] = useState(1651000);
  const [offeringTotal, setOfferingTotal] = useState(899000);
  const [welfareTotal, setWelfareTotal] = useState(687355);

  const [recordGivingOpen, setRecordGivingOpen] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const requested = params.get("tab");
    if (requested && TAB_MAP[requested]) {
      setAppTab(TAB_MAP[requested]);
    }
  }, []);

  const handleTabChange = (nextTab: ChurchTabId) => {
    setAppTab(nextTab);
    router.replace(`/workspace?tab=${nextTab}`, { scroll: false });
  };

  const handleRecordGiving = (
    tx: Omit<GivingTransaction, "id" | "timestamp" | "reference">
  ) => {
    const newTx: GivingTransaction = {
      ...tx,
      id: `GIV-${Math.floor(9842 + Math.random() * 100)}`,
      timestamp: "Just now",
      reference: `VIS-${Date.now().toString().slice(-6)}`,
    };
    setTransactions((prev) => [newTx, ...prev]);
    setTotalGiving((v) => v + tx.amount);
    if (tx.fund === "Tithes & offerings") setTitheTotal((v) => v + tx.amount);
    if (tx.fund === "Building fund") setOfferingTotal((v) => v + tx.amount);
    if (tx.fund === "Missions" || tx.fund === "Welfare") setWelfareTotal((v) => v + tx.amount);
  };

  const handleSendCampaign = (
    c: Omit<MessageCampaign, "id" | "sentAt" | "status">
  ) => {
    const created: MessageCampaign = {
      ...c,
      id: `MSG-${Math.floor(304 + Math.random() * 500)}`,
      sentAt: "Just now",
      status: "Delivered",
    };
    setCampaigns((prev) => [created, ...prev]);
    if (c.creditsUsed > 0) {
      setSmsCredits((prev) => Math.max(0, prev - c.creditsUsed));
    }
  };

  const handlePrayOver = (id: string) => {
    setPrayers((prev) =>
      prev.map((p) =>
        p.id === id ? { ...p, status: "Prayed Over", prayedCount: p.prayedCount + 1 } : p
      )
    );
  };

  const handleToggleLesson = (id: string) => {
    setLessons((prev) =>
      prev.map((l) => (l.id === id ? { ...l, completed: !l.completed } : l))
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-[#0B0F19]">
      <VisionNavbar />
      <main className="flex-1">
        <VisionWorkspaceView
          activeTab={appTab}
          onTabChange={handleTabChange}
          members={members}
          onAddMember={(m) => setMembers((prev) => [m, ...prev])}
          transactions={transactions}
          onOpenRecordGiving={() => setRecordGivingOpen(true)}
          campaigns={campaigns}
          smsCredits={smsCredits}
          onSendCampaign={handleSendCampaign}
          prayers={prayers}
          onPrayOver={handlePrayOver}
          lessons={lessons}
          onToggleLesson={handleToggleLesson}
          totalGiving={totalGiving}
          titheTotal={titheTotal}
          offeringTotal={offeringTotal}
          welfareTotal={welfareTotal}
          activeRole={activeRole}
          onChangeRole={setActiveRole}
        />
      </main>
      <RecordGivingModal
        open={recordGivingOpen}
        onClose={() => setRecordGivingOpen(false)}
        onRecord={handleRecordGiving}
      />
    </div>
  );
}
