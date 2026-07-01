"use client";

import Link from "next/link";
import StatCard from "@/components/StatCard";
import BarChart from "@/components/BarChart";
import { StatusBadge } from "@/components/Badge";
import { getCampaign, myApplications } from "@/lib/data";
import { formatDate, mru } from "@/lib/format";
import { IconChart, IconInbox, IconMegaphone, IconWallet } from "@/components/icons";

const earningsByMonth = [
  { label: "Jan", value: 8000 },
  { label: "Feb", value: 5000 },
  { label: "Mar", value: 12000 },
  { label: "Apr", value: 9000 },
  { label: "May", value: 15000 },
  { label: "Jun", value: 21000 },
];

export default function CreatorOverview() {
  const completion = 85;

  return (
    <div className="space-y-8 animate-fade-up">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white">Welcome back, Ahmed 👋</h1>
          <p className="mt-1 text-sm text-slate-400">Here's what's happening with your creator account.</p>
        </div>
        <Link href="/campaigns" className="btn-primary">
          <span className="relative z-10">Browse campaigns</span>
        </Link>
      </div>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Applications sent" value="12" sub="+3 this month" icon={<IconInbox />} />
        <StatCard label="Active collaborations" value="2" sub="1 due this week" icon={<IconMegaphone />} />
        <StatCard label="Total earnings" value={mru(70000)} sub="+21,000 in June" icon={<IconWallet />} />
        <StatCard label="Profile views" value="438" sub="+18% vs last month" icon={<IconChart />} />
      </div>

      <div className="grid gap-5 lg:grid-cols-[1fr_340px]">
        {/* Earnings chart */}
        <div className="glass p-6">
          <BarChart data={earningsByMonth} title="Earnings (MRU) — last 6 months" />
        </div>

        {/* Profile completion */}
        <div className="glass p-6">
          <p className="text-xs font-semibold uppercase tracking-widest text-slate-500">Profile completion</p>
          <div className="mt-4 flex items-center gap-4">
            <span className="text-3xl font-extrabold gradient-text">{completion}%</span>
            <div className="h-2 flex-1 overflow-hidden rounded-full bg-white/[0.06]">
              <div
                className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-emerald-300 transition-all duration-500"
                style={{ width: `${completion}%` }}
              />
            </div>
          </div>
          <ul className="mt-5 space-y-2.5 text-sm">
            <li className="flex items-center gap-2.5 text-slate-400"><span className="text-emerald-400">✓</span> Profile picture & bio</li>
            <li className="flex items-center gap-2.5 text-slate-400"><span className="text-emerald-400">✓</span> Social accounts linked</li>
            <li className="flex items-center gap-2.5 text-slate-400"><span className="text-emerald-400">✓</span> Rates published</li>
            <li className="flex items-center gap-2.5 text-slate-300"><span className="text-amber-400">○</span> Add 2 more portfolio pieces</li>
          </ul>
          <Link href="/dashboard/creator/profile" className="btn-secondary mt-5 w-full">
            Complete profile
          </Link>
        </div>
      </div>

      {/* Recent applications */}
      <div className="glass overflow-hidden">
        <div className="flex items-center justify-between px-6 pt-5">
          <h2 className="font-bold text-white">Recent applications</h2>
          <Link href="/dashboard/creator/applications" className="text-sm font-semibold text-emerald-400 hover:text-emerald-300">
            View all →
          </Link>
        </div>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-y border-white/[0.06] text-start text-xs uppercase tracking-widest text-slate-500">
                <th className="px-6 py-3 text-start font-semibold">Campaign</th>
                <th className="px-6 py-3 text-start font-semibold">Proposed</th>
                <th className="px-6 py-3 text-start font-semibold">Date</th>
                <th className="px-6 py-3 text-start font-semibold">Status</th>
              </tr>
            </thead>
            <tbody>
              {myApplications.map((a) => {
                const c = getCampaign(a.campaignId)!;
                return (
                  <tr key={a.id} className="border-b border-white/[0.04] transition-colors hover:bg-white/[0.03]">
                    <td className="px-6 py-4">
                      <Link href={`/campaigns/${c.id}`} className="font-medium text-white hover:text-emerald-300">
                        {c.title}
                      </Link>
                    </td>
                    <td className="px-6 py-4 text-emerald-400">{mru(a.proposedPrice)}</td>
                    <td className="px-6 py-4 text-slate-400">{formatDate(a.submittedAt)}</td>
                    <td className="px-6 py-4"><StatusBadge status={a.status} /></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
