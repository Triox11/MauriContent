"use client";

import Link from "next/link";
import { campaigns } from "@/lib/data";
import { daysLeft, formatDate, mru } from "@/lib/format";
import { CategoryBadge, PlatformBadge } from "@/components/Badge";

const myCampaigns = campaigns.filter((c) => c.businessId === "mauritrition-cafe");

export default function BusinessCampaignsPage() {
  return (
    <div className="space-y-6 animate-fade-up">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white">My campaigns</h1>
          <p className="mt-1 text-sm text-slate-400">Manage briefs, deadlines and applicants.</p>
        </div>
        <Link href="/dashboard/business/campaigns/new" className="btn-primary">
          <span className="relative z-10">+ New campaign</span>
        </Link>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        {myCampaigns.map((c) => (
          <div key={c.id} className="glass flex flex-col p-6">
            <div className="flex items-start justify-between gap-3">
              <h2 className="font-bold text-white">{c.title}</h2>
              <span className="badge border border-emerald-500/25 bg-emerald-500/10 capitalize text-emerald-300">{c.status}</span>
            </div>
            <div className="mt-3 flex flex-wrap gap-1.5">
              <CategoryBadge category={c.category} />
              {c.platforms.map((p) => <PlatformBadge key={p} platform={p} />)}
            </div>
            <dl className="mt-5 grid grid-cols-3 gap-3 text-center">
              <div className="glass-inner p-3">
                <dt className="text-[10px] uppercase tracking-widest text-slate-500">Budget</dt>
                <dd className="mt-1 text-sm font-bold text-emerald-400">{mru(c.budget)}</dd>
              </div>
              <div className="glass-inner p-3">
                <dt className="text-[10px] uppercase tracking-widest text-slate-500">Deadline</dt>
                <dd className="mt-1 text-sm font-bold text-white">{formatDate(c.deadline)}</dd>
              </div>
              <div className="glass-inner p-3">
                <dt className="text-[10px] uppercase tracking-widest text-slate-500">Applicants</dt>
                <dd className="mt-1 text-sm font-bold text-white">{c.applicants}</dd>
              </div>
            </dl>
            <p className="mt-3 text-xs text-slate-500">{daysLeft(c.deadline)} days remaining</p>
            <div className="mt-4 flex gap-2">
              <Link href="/dashboard/business/applications" className="btn-primary flex-1 py-2 text-xs">
                <span className="relative z-10">Review applicants</span>
              </Link>
              <Link href={`/campaigns/${c.id}`} className="btn-secondary flex-1 py-2 text-xs">
                View listing
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
