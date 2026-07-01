"use client";

import Link from "next/link";
import StatCard from "@/components/StatCard";
import BarChart from "@/components/BarChart";
import Avatar from "@/components/Avatar";
import { applications, campaigns, getCreator } from "@/lib/data";
import { compact, formatDate, mru } from "@/lib/format";
import { StatusBadge } from "@/components/Badge";
import { IconChart, IconInbox, IconMegaphone, IconUser } from "@/components/icons";
import { totalFollowers } from "@/lib/data";

const reachByWeek = [
  { label: "W1", value: 120000 },
  { label: "W2", value: 210000 },
  { label: "W3", value: 180000 },
  { label: "W4", value: 340000 },
  { label: "W5", value: 290000 },
  { label: "W6", value: 460000 },
];

const myCampaigns = campaigns.filter((c) => c.businessId === "mauritrition-cafe");

export default function BusinessOverview() {
  const pending = applications.filter((a) => a.status === "pending").length;

  return (
    <div className="space-y-8 animate-fade-up">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white">Mauritrition Café</h1>
          <p className="mt-1 text-sm text-slate-400">Your creator marketing at a glance.</p>
        </div>
        <Link href="/dashboard/business/campaigns/new" className="btn-primary">
          <span className="relative z-10">+ New campaign</span>
        </Link>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Active campaigns" value={`${myCampaigns.length}`} sub="1 closing this week" icon={<IconMegaphone />} />
        <StatCard label="Applications received" value="16" sub={`${pending} awaiting review`} icon={<IconInbox />} />
        <StatCard label="Selected creators" value="4" sub="2 delivering now" icon={<IconUser />} />
        <StatCard label="Total reach" value="1.6M" sub="+58% vs last month" icon={<IconChart />} />
      </div>

      <div className="grid gap-5 lg:grid-cols-[1fr_340px]">
        <div className="glass p-6">
          <BarChart data={reachByWeek} title="Campaign reach (views) — last 6 weeks" />
        </div>

        <div className="glass p-6">
          <p className="text-xs font-semibold uppercase tracking-widest text-slate-500">Latest applications</p>
          <div className="mt-4 space-y-4">
            {applications.slice(0, 3).map((a) => {
              const cr = getCreator(a.creatorId)!;
              return (
                <div key={a.id} className="flex items-center gap-3">
                  <Avatar name={cr.name} gradient={cr.avatarGradient} size="sm" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-white">{cr.name}</p>
                    <p className="text-xs text-slate-500">{compact(totalFollowers(cr))} followers · {mru(a.proposedPrice)}</p>
                  </div>
                  <StatusBadge status={a.status} />
                </div>
              );
            })}
          </div>
          <Link href="/dashboard/business/applications" className="btn-secondary mt-5 w-full">
            Review applications
          </Link>
        </div>
      </div>

      {/* Campaigns table */}
      <div className="glass overflow-hidden">
        <div className="flex items-center justify-between px-6 pt-5">
          <h2 className="font-bold text-white">Your campaigns</h2>
          <Link href="/dashboard/business/campaigns" className="text-sm font-semibold text-emerald-400 hover:text-emerald-300">
            Manage →
          </Link>
        </div>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-y border-white/[0.06] text-xs uppercase tracking-widest text-slate-500">
                <th className="px-6 py-3 text-start font-semibold">Campaign</th>
                <th className="px-6 py-3 text-start font-semibold">Budget</th>
                <th className="px-6 py-3 text-start font-semibold">Deadline</th>
                <th className="px-6 py-3 text-start font-semibold">Applicants</th>
                <th className="px-6 py-3 text-start font-semibold">Status</th>
              </tr>
            </thead>
            <tbody>
              {myCampaigns.map((c) => (
                <tr key={c.id} className="border-b border-white/[0.04] transition-colors hover:bg-white/[0.03]">
                  <td className="px-6 py-4">
                    <Link href={`/campaigns/${c.id}`} className="font-medium text-white hover:text-emerald-300">{c.title}</Link>
                  </td>
                  <td className="px-6 py-4 text-emerald-400">{mru(c.budget)}</td>
                  <td className="px-6 py-4 text-slate-400">{formatDate(c.deadline)}</td>
                  <td className="px-6 py-4 text-slate-400">{c.applicants}</td>
                  <td className="px-6 py-4">
                    <span className="badge border border-emerald-500/25 bg-emerald-500/10 capitalize text-emerald-300">{c.status}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
