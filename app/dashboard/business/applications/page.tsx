"use client";

import Link from "next/link";
import { useState } from "react";
import { applications as seed, getCampaign, getCreator, totalFollowers } from "@/lib/data";
import { compact, formatDate, mru } from "@/lib/format";
import Avatar from "@/components/Avatar";
import Modal from "@/components/Modal";
import EmptyState from "@/components/EmptyState";
import { CategoryBadge, StatusBadge, VerifiedBadge } from "@/components/Badge";
import type { Application, ApplicationStatus } from "@/lib/types";
import { useI18n } from "@/lib/i18n";

const tabs: { key: ApplicationStatus | "all"; label: string }[] = [
  { key: "all", label: "All" },
  { key: "pending", label: "Pending" },
  { key: "accepted", label: "Accepted" },
  { key: "rejected", label: "Rejected" },
];

export default function BusinessApplicationsPage() {
  const { t } = useI18n();
  const [apps, setApps] = useState<Application[]>(seed);
  const [tab, setTab] = useState<(typeof tabs)[number]["key"]>("all");
  const [messageTo, setMessageTo] = useState<string | null>(null);
  const [messageSent, setMessageSent] = useState(false);

  const setStatus = (id: string, status: ApplicationStatus) =>
    setApps((cur) => cur.map((a) => (a.id === id ? { ...a, status } : a)));

  const filtered = apps.filter((a) => tab === "all" || a.status === tab);
  const messageCreator = messageTo ? getCreator(messageTo) : null;

  return (
    <div className="space-y-6 animate-fade-up">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-white">Applications</h1>
        <p className="mt-1 text-sm text-slate-400">
          Review creators who applied to your campaigns. Accept, reject or start a conversation.
        </p>
      </div>

      <div className="glass-inner inline-flex flex-wrap gap-1 p-1">
        {tabs.map((tb) => {
          const count = tb.key === "all" ? apps.length : apps.filter((a) => a.status === tb.key).length;
          return (
            <button
              key={tb.key}
              onClick={() => setTab(tb.key)}
              className={`rounded-lg px-4 py-1.5 text-sm font-semibold transition-all ${
                tab === tb.key ? "bg-emerald-500/20 text-emerald-300" : "text-slate-400 hover:text-white"
              }`}
            >
              {tb.label} <span className="text-xs opacity-60">({count})</span>
            </button>
          );
        })}
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          title="Nothing here yet"
          description="Applications with this status will appear here."
        />
      ) : (
        <div className="space-y-4">
          {filtered.map((a) => {
            const cr = getCreator(a.creatorId)!;
            const c = getCampaign(a.campaignId)!;
            return (
              <div key={a.id} className="glass p-5 sm:p-6">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <Avatar name={cr.name} gradient={cr.avatarGradient} size="lg" ring />
                    <div>
                      <Link href={`/creators/${cr.id}`} className="flex items-center gap-1.5 font-bold text-white hover:text-emerald-300">
                        {cr.name} {cr.verified && <VerifiedBadge />}
                      </Link>
                      <p className="text-xs text-slate-500">
                        {compact(totalFollowers(cr))} {t("common.followers")} · {cr.engagementRate}% engagement · ★ {cr.rating}
                      </p>
                      <div className="mt-1.5 flex gap-1.5">
                        {cr.categories.map((cat) => <CategoryBadge key={cat} category={cat} />)}
                      </div>
                    </div>
                  </div>
                  <div className="text-end">
                    <p className="text-lg font-bold text-emerald-400">{mru(a.proposedPrice)}</p>
                    <p className="text-xs text-slate-500">applied {formatDate(a.submittedAt)}</p>
                  </div>
                </div>

                <p className="mt-3 text-xs uppercase tracking-widest text-slate-600">
                  For: <Link href={`/campaigns/${c.id}`} className="text-slate-400 hover:text-emerald-300">{c.title}</Link>
                </p>
                <p className="glass-inner mt-2 p-3.5 text-sm leading-relaxed text-slate-300">“{a.message}”</p>

                <div className="mt-4 flex flex-wrap items-center gap-2">
                  {a.status === "pending" ? (
                    <>
                      <button onClick={() => setStatus(a.id, "accepted")} className="btn-primary px-5 py-2 text-xs">
                        <span className="relative z-10">✓ {t("common.accept")}</span>
                      </button>
                      <button onClick={() => setStatus(a.id, "rejected")} className="btn-danger px-5 py-2 text-xs">
                        ✕ {t("common.reject")}
                      </button>
                    </>
                  ) : (
                    <StatusBadge status={a.status} />
                  )}
                  <button onClick={() => { setMessageTo(cr.id); setMessageSent(false); }} className="btn-secondary px-5 py-2 text-xs">
                    💬 {t("common.message")}
                  </button>
                  {a.status !== "pending" && (
                    <button onClick={() => setStatus(a.id, "pending")} className="btn-ghost text-xs">
                      Undo
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      <Modal
        open={!!messageTo}
        onClose={() => setMessageTo(null)}
        title={messageCreator ? `Message ${messageCreator.name}` : "Message"}
      >
        {messageSent ? (
          <div className="py-4 text-center">
            <p className="text-2xl">📨</p>
            <p className="mt-3 font-semibold text-white">Message sent</p>
            <p className="mt-1 text-sm text-slate-400">The creator will be notified and can reply from their dashboard.</p>
            <button onClick={() => setMessageTo(null)} className="btn-primary mt-6">
              <span className="relative z-10">Done</span>
            </button>
          </div>
        ) : (
          <form onSubmit={(e) => { e.preventDefault(); setMessageSent(true); }} className="space-y-4">
            <textarea required rows={4} className="input" placeholder="Write your message…" />
            <button type="submit" className="btn-primary w-full">
              <span className="relative z-10">Send message</span>
            </button>
          </form>
        )}
      </Modal>
    </div>
  );
}
