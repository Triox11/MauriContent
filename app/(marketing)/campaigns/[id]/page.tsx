"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useState } from "react";
import { campaigns, getBusiness, getCampaign } from "@/lib/data";
import { daysLeft, formatDate, mru, compact } from "@/lib/format";
import { CategoryBadge, PlatformBadge, VerifiedBadge } from "@/components/Badge";
import Avatar from "@/components/Avatar";
import ApplyModal from "@/components/ApplyModal";
import CampaignCard from "@/components/CampaignCard";
import { useI18n } from "@/lib/i18n";

export default function CampaignDetailPage() {
  const { t } = useI18n();
  const { id } = useParams<{ id: string }>();
  const campaign = getCampaign(id);
  const [applyOpen, setApplyOpen] = useState(false);

  if (!campaign) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-24 text-center">
        <h1 className="text-2xl font-bold text-white">Campaign not found</h1>
        <Link href="/campaigns" className="btn-secondary mt-6 inline-flex">← Back to campaigns</Link>
      </div>
    );
  }

  const business = getBusiness(campaign.businessId)!;
  const days = daysLeft(campaign.deadline);
  const similar = campaigns.filter((c) => c.id !== campaign.id && c.category === campaign.category).slice(0, 3);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <Link href="/campaigns" className="text-sm text-slate-500 transition-colors hover:text-emerald-300">
        ← {t("nav.campaigns")}
      </Link>

      <div className="mt-6 grid gap-8 lg:grid-cols-[1fr_360px]">
        {/* Main */}
        <div>
          <div className="glass-elevated p-7 sm:p-9">
            <div className="flex flex-wrap items-center gap-2">
              <CategoryBadge category={campaign.category} />
              {campaign.platforms.map((p) => <PlatformBadge key={p} platform={p} />)}
              {campaign.featured && (
                <span className="badge border border-amber-400/25 bg-amber-400/10 text-amber-300">★ Featured</span>
              )}
            </div>
            <h1 className="mt-4 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              {campaign.title}
            </h1>
            <p className="mt-4 leading-relaxed text-slate-300">{campaign.description}</p>

            <h2 className="mt-8 text-sm font-semibold uppercase tracking-widest text-slate-500">
              Requirements
            </h2>
            <ul className="mt-3 space-y-2.5">
              {campaign.requirements.map((r) => (
                <li key={r} className="flex items-start gap-3 text-sm text-slate-300">
                  <span className="mt-0.5 text-emerald-400">✓</span> {r}
                </li>
              ))}
            </ul>

            <h2 className="mt-8 text-sm font-semibold uppercase tracking-widest text-slate-500">
              Creator requirements
            </h2>
            <div className="mt-3 flex flex-wrap gap-2">
              <span className="badge border border-white/[0.1] bg-white/[0.05] text-slate-300">
                {compact(campaign.minFollowers)}+ {t("common.followers")}
              </span>
              <span className="badge border border-white/[0.1] bg-white/[0.05] text-slate-300">
                Based in {campaign.location}
              </span>
              <span className="badge border border-white/[0.1] bg-white/[0.05] text-slate-300">
                {campaign.spots} creator{campaign.spots > 1 && "s"} needed
              </span>
            </div>
          </div>

          {similar.length > 0 && (
            <div className="mt-10">
              <h2 className="text-lg font-bold text-white">Similar campaigns</h2>
              <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {similar.map((c) => <CampaignCard key={c.id} campaign={c} />)}
              </div>
            </div>
          )}
        </div>

        {/* Sidebar */}
        <aside className="space-y-5 lg:sticky lg:top-24 lg:self-start">
          <div className="glass p-6">
            <p className="text-xs font-semibold uppercase tracking-widest text-slate-500">{t("common.budget")}</p>
            <p className="mt-1 text-3xl font-extrabold text-emerald-400">{mru(campaign.budget)}</p>
            <div className="divider" />
            <dl className="space-y-3 text-sm">
              <div className="flex justify-between">
                <dt className="text-slate-500">{t("common.deadline")}</dt>
                <dd className="font-semibold text-white">
                  {formatDate(campaign.deadline)} <span className="text-amber-300">({days}d left)</span>
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-slate-500">Applicants</dt>
                <dd className="font-semibold text-white">{campaign.applicants}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-slate-500">{t("common.location")}</dt>
                <dd className="font-semibold text-white">{campaign.location}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-slate-500">Spots</dt>
                <dd className="font-semibold text-white">{campaign.spots}</dd>
              </div>
            </dl>
            <button onClick={() => setApplyOpen(true)} className="btn-primary mt-6 w-full py-3">
              <span className="relative z-10">{t("cta.applyNow")}</span>
            </button>
            <p className="mt-3 text-center text-xs text-slate-600">
              Free to apply · payment protected until delivery
            </p>
          </div>

          <div className="glass p-6">
            <p className="text-xs font-semibold uppercase tracking-widest text-slate-500">
              About the business
            </p>
            <div className="mt-4 flex items-center gap-3">
              <Avatar name={business.name} gradient={business.logoGradient} size="md" />
              <div>
                <p className="flex items-center gap-1.5 font-bold text-white">
                  {business.name} {business.verified && <VerifiedBadge />}
                </p>
                <p className="text-xs text-slate-500">{business.industry}</p>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-slate-400">{business.description}</p>
            <div className="divider" />
            <div className="flex justify-between text-xs text-slate-500">
              <span>{business.location}</span>
              <span>{business.campaignsPosted} campaigns posted</span>
            </div>
          </div>
        </aside>
      </div>

      <ApplyModal campaign={campaign} open={applyOpen} onClose={() => setApplyOpen(false)} />
    </div>
  );
}
