"use client";

import { useState } from "react";
import Modal from "./Modal";
import type { Campaign } from "@/lib/types";
import { mru } from "@/lib/format";

export default function ApplyModal({
  campaign,
  open,
  onClose,
}: {
  campaign: Campaign;
  open: boolean;
  onClose: () => void;
}) {
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setDone(true);
    }, 900);
  };

  const close = () => {
    onClose();
    setTimeout(() => setDone(false), 300);
  };

  return (
    <Modal open={open} onClose={close} title={done ? "Application sent!" : "Apply to campaign"}>
      {done ? (
        <div className="flex flex-col items-center py-6 text-center">
          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-400">
            <svg viewBox="0 0 24 24" className="h-8 w-8" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 13l4 4L19 7" />
            </svg>
          </span>
          <p className="mt-4 font-semibold text-white">Your application is on its way</p>
          <p className="mt-1.5 max-w-xs text-sm text-slate-400">
            {`The business behind "${campaign.title}" will review your application and respond within a few days.`}
          </p>
          <button onClick={close} className="btn-primary mt-6">
            <span className="relative z-10">Done</span>
          </button>
        </div>
      ) : (
        <form onSubmit={submit} className="space-y-4">
          <p className="glass-inner p-3 text-sm text-slate-300">
            {campaign.title} · <span className="text-emerald-400">{mru(campaign.budget)}</span> budget
          </p>
          <div>
            <label className="label">Message to the business</label>
            <textarea
              required
              rows={4}
              className="input"
              placeholder="Tell them why you're the right creator for this campaign…"
            />
          </div>
          <div>
            <label className="label">Proposed price (MRU)</label>
            <input required type="number" min={500} className="input" placeholder="e.g. 7000" />
          </div>
          <div>
            <label className="label">Portfolio examples</label>
            <input
              className="input"
              placeholder="Links to 2–3 relevant videos (TikTok, Instagram, YouTube)"
            />
          </div>
          <button type="submit" disabled={submitting} className="btn-primary w-full">
            <span className="relative z-10">
              {submitting ? "Sending…" : "Submit application"}
            </span>
          </button>
        </form>
      )}
    </Modal>
  );
}
