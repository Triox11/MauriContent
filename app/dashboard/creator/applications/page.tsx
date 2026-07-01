"use client";

import Link from "next/link";
import { useState } from "react";
import { getBusiness, getCampaign, myApplications } from "@/lib/data";
import { formatDate, mru } from "@/lib/format";
import { StatusBadge } from "@/components/Badge";
import Avatar from "@/components/Avatar";
import EmptyState from "@/components/EmptyState";
import type { ApplicationStatus } from "@/lib/types";

const tabs: { key: ApplicationStatus | "all"; label: string }[] = [
  { key: "all", label: "All" },
  { key: "pending", label: "Pending" },
  { key: "accepted", label: "Accepted" },
  { key: "rejected", label: "Rejected" },
];

export default function CreatorApplicationsPage() {
  const [tab, setTab] = useState<(typeof tabs)[number]["key"]>("all");
  const filtered = myApplications.filter((a) => tab === "all" || a.status === tab);

  return (
    <div className="space-y-6 animate-fade-up">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-white">My applications</h1>
        <p className="mt-1 text-sm text-slate-400">Track the status of every campaign you've applied to.</p>
      </div>

      <div className="glass-inner inline-flex flex-wrap gap-1 p-1">
        {tabs.map((t) => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={`rounded-lg px-4 py-1.5 text-sm font-semibold transition-all ${
              tab === t.key ? "bg-emerald-500/20 text-emerald-300" : "text-slate-400 hover:text-white"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          title="No applications here"
          description="Browse the marketplace and apply to campaigns that match your niche."
          action={<Link href="/campaigns" className="btn-primary"><span className="relative z-10">Find campaigns</span></Link>}
        />
      ) : (
        <div className="space-y-4">
          {filtered.map((a) => {
            const c = getCampaign(a.campaignId)!;
            const b = getBusiness(c.businessId)!;
            return (
              <div key={a.id} className="glass p-5 sm:p-6">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <Avatar name={b.name} gradient={b.logoGradient} size="md" />
                    <div>
                      <Link href={`/campaigns/${c.id}`} className="font-bold text-white hover:text-emerald-300">
                        {c.title}
                      </Link>
                      <p className="text-xs text-slate-500">{b.name} · applied {formatDate(a.submittedAt)}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-bold text-emerald-400">{mru(a.proposedPrice)}</span>
                    <StatusBadge status={a.status} />
                  </div>
                </div>
                <p className="glass-inner mt-4 p-3.5 text-sm leading-relaxed text-slate-400">“{a.message}”</p>
                {a.status === "accepted" && (
                  <p className="mt-3 text-xs text-emerald-400">
                    🎉 You were selected — check your messages to coordinate delivery.
                  </p>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
