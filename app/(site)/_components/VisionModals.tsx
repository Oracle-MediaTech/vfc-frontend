"use client";

import React, { useState } from "react";
import { X, Search, ArrowRight, Church } from "lucide-react";
import { CHURCH_DIRECTORY, GivingTransaction } from "../_data/visionData";

export const FindChurchModal: React.FC<{
  open: boolean;
  onClose: () => void;
  onSelectChurch: () => void;
}> = ({ open, onClose, onSelectChurch }) => {
  const [query, setQuery] = useState("");
  if (!open) return null;

  const matches = CHURCH_DIRECTORY.filter(
    (c) =>
      c.name.toLowerCase().includes(query.toLowerCase()) ||
      c.location.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <ModalShell title="Find your church profile" onClose={onClose}>
      <p className="text-xs text-slate-500 dark:text-slate-400 mb-3">
        Search Nigerian churches on Vision or launch a live church workspace demo.
      </p>
      <div className="flex items-center gap-2 px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 mb-4">
        <Search className="w-4 h-4 text-slate-400" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search church name or city (e.g. Amassoma, Lagos)..."
          className="bg-transparent text-sm w-full outline-none"
        />
      </div>
      <div className="space-y-2 max-h-64 overflow-y-auto">
        {matches.map((church) => (
          <button
            key={church.subdomain}
            type="button"
            onClick={() => {
              onSelectChurch();
              onClose();
            }}
            className="w-full text-left p-3.5 rounded-xl border border-slate-200/80 dark:border-slate-800 hover:border-[#5B46F6] hover:bg-indigo-50/40 dark:hover:bg-indigo-500/10 flex items-center justify-between gap-3 transition-colors cursor-pointer"
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-[#5B46F6]/10 text-[#5B46F6] flex items-center justify-center shrink-0">
                <Church className="w-4 h-4" />
              </div>
              <div>
                <div className="text-sm font-bold text-slate-900 dark:text-white">
                  {church.name}
                </div>
                <div className="text-xs text-slate-400">
                  {church.subdomain} · {church.location} · {church.members} members
                </div>
              </div>
            </div>
            <ArrowRight className="w-4 h-4 text-[#5B46F6] shrink-0" />
          </button>
        ))}
      </div>
    </ModalShell>
  );
};

export const RecordGivingModal: React.FC<{
  open: boolean;
  onClose: () => void;
  onRecord: (tx: Omit<GivingTransaction, "id" | "timestamp" | "reference">) => void;
}> = ({ open, onClose, onRecord }) => {
  const [memberName, setMemberName] = useState("Deaconess Adaobi Nwosu");
  const [fund, setFund] = useState<GivingTransaction["fund"]>("Tithes & offerings");
  const [amount, setAmount] = useState("120000");
  const [channel, setChannel] = useState<GivingTransaction["channel"]>("Bank Transfer");

  if (!open) return null;

  const accountLookup: Record<GivingTransaction["fund"], string> = {
    "Tithes & offerings": "9021 4471 36",
    "Building fund": "9021 4471 52",
    Missions: "9021 4471 87",
    Welfare: "9021 4471 36",
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const numeric = Number(amount);
    if (!numeric || numeric <= 0) return;
    onRecord({
      memberName,
      fund,
      amount: numeric,
      channel,
      accountNumber: accountLookup[fund],
    });
    onClose();
  };

  return (
    <ModalShell title="Record Church Giving" onClose={onClose}>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs font-medium text-slate-500 mb-1">Member Name</label>
          <input
            type="text"
            value={memberName}
            onChange={(e) => setMemberName(e.target.value)}
            className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent px-3 py-2 text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-500 mb-1">Fund</label>
          <select
            value={fund}
            onChange={(e) => setFund(e.target.value as GivingTransaction["fund"])}
            className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-sm"
          >
            <option>Tithes &amp; offerings</option>
            <option>Building fund</option>
            <option>Missions</option>
            <option>Welfare</option>
          </select>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-medium text-slate-500 mb-1">Amount (₦)</label>
            <input
              type="number"
              min={500}
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent px-3 py-2 text-sm tabular-nums"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-500 mb-1">Channel</label>
            <select
              value={channel}
              onChange={(e) => setChannel(e.target.value as GivingTransaction["channel"])}
              className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-sm"
            >
              <option>Bank Transfer</option>
              <option>Paystack Card</option>
              <option>Flutterwave</option>
              <option>Cash</option>
            </select>
          </div>
        </div>
        <button
          type="submit"
          className="w-full py-2.5 rounded-full bg-[#5B46F6] hover:bg-[#4B36E5] text-white text-sm font-semibold cursor-pointer"
        >
          Confirm &amp; Update Giving Ledger
        </button>
      </form>
    </ModalShell>
  );
};

const ModalShell: React.FC<{
  title: string;
  onClose: () => void;
  children: React.ReactNode;
}> = ({ title, onClose, children }) => (
  <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/50 backdrop-blur-sm">
    <div className="w-full max-w-md max-h-[90vh] overflow-y-auto rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 shadow-2xl p-5 sm:p-6 text-slate-900 dark:text-slate-100">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-display text-lg font-bold">{title}</h3>
        <button
          type="button"
          onClick={onClose}
          className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
      {children}
    </div>
  </div>
);
