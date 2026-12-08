"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowUp } from "lucide-react";
import { VisionNavbar } from "./_components/VisionNavbar";
import { VisionLandingView } from "./_components/VisionLandingView";
import { FindChurchModal, RecordGivingModal } from "./_components/VisionModals";
import {
  CourseLesson,
  GivingTransaction,
  INITIAL_COURSE_LESSONS,
  INITIAL_MEMBERS,
} from "./_data/visionData";

export default function VisionHomePage() {
  const router = useRouter();
  const [lessons, setLessons] = useState<CourseLesson[]>(INITIAL_COURSE_LESSONS);

  const [totalGiving, setTotalGiving] = useState(3674516);
  const [titheTotal, setTitheTotal] = useState(1651000);
  const [offeringTotal, setOfferingTotal] = useState(899000);
  const [welfareTotal, setWelfareTotal] = useState(687355);

  const [findChurchOpen, setFindChurchOpen] = useState(false);
  const [recordGivingOpen, setRecordGivingOpen] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowScrollTop(window.scrollY > 360);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleRecordGiving = (
    tx: Omit<GivingTransaction, "id" | "timestamp" | "reference">
  ) => {
    setTotalGiving((v) => v + tx.amount);
    if (tx.fund === "Tithes & offerings") setTitheTotal((v) => v + tx.amount);
    if (tx.fund === "Building fund") setOfferingTotal((v) => v + tx.amount);
    if (tx.fund === "Missions" || tx.fund === "Welfare") setWelfareTotal((v) => v + tx.amount);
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
        <VisionLandingView
          onOpenFindChurch={() => setFindChurchOpen(true)}
          onOpenRecordGiving={() => setRecordGivingOpen(true)}
          totalGiving={totalGiving}
          titheTotal={titheTotal}
          offeringTotal={offeringTotal}
          welfareTotal={welfareTotal}
          memberCount={190 + INITIAL_MEMBERS.length}
          lessons={lessons}
          onToggleLesson={handleToggleLesson}
        />
      </main>

      {showScrollTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Scroll to top"
          className="fixed bottom-6 right-6 z-30 w-11 h-11 rounded-full bg-slate-900 dark:bg-slate-800 text-white shadow-lg flex items-center justify-center hover:bg-slate-800 dark:hover:bg-slate-700 transition-all cursor-pointer"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      )}

      <FindChurchModal
        open={findChurchOpen}
        onClose={() => setFindChurchOpen(false)}
        onSelectChurch={() => router.push("/workspace?tab=reports")}
      />
      <RecordGivingModal
        open={recordGivingOpen}
        onClose={() => setRecordGivingOpen(false)}
        onRecord={handleRecordGiving}
      />
    </div>
  );
}
