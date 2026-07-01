"use client";

import Link from "next/link";
import type { Campaign } from "@/lib/types";
import { getBusiness } from "@/lib/data";
import { mru, formatDate, daysLeft } from "@/lib/format";
import { CategoryBadge, PlatformBadge } from "./Badge";
import Avatar from "./Avatar";
import { useI18n } from "@/lib/i18n";

export default function CampaignCard({ campaign }: { campaign: Campaign }) {
  const { t } = useI18n();
  const business = getBusiness(campaign.businessId)!;
  const days = daysLeft(campaign.deadline);

  return (
    <div className="glass group flex flex-col p-5 transition-all duration-200 hover:-translate-y-1">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <Avatar name={business.name} gradient={business.logoGradient} size="md" />
          <div>
            <p className="text-sm font-medium text-slate-300">{business.name}</p>
            <p className="text-xs text-slate-500">{campaign.location}</p>
          </div>
        </div>
        {campaign.featured && (
          <span className="badge border border-amber-400/25 bg-amber-400/10 text-amber-300">
            ★ Featured
          </span>
        )}
      </div>

      <h3 className="mt-4 text-base font-bold leading-snug text-white transition-colors group-hover:text-emerald-300">
        {campaign.title}
      </h3>
      <p className="mt-1.5 line-clamp-2 text-sm text-slate-400">{campaign.description}</p>

      <div className="mt-4 flex flex-wrap gap-1.5">
        <CategoryBadge category={campaign.category} />
        {campaign.platforms.map((p) => (
          <PlatformBadge key={p} platform={p} />
        ))}
      </div>

      <div className="divider" />

      <div className="mt-auto flex items-end justify-between gap-3">
        <div>
          <p className="text-lg font-bold text-emerald-400">{mru(campaign.budget)}</p>
          <p className="text-xs text-slate-500">
            {t("common.deadline")} {formatDate(campaign.deadline)} ·{" "}
            {days > 0 ? `${days}d left` : "closing"} · {campaign.applicants}{" "}
            {t("common.applicants")}
          </p>
        </div>
        <Link href={`/campaigns/${campaign.id}`} className="btn-secondary shrink-0 px-4 py-2 text-xs">
          {t("cta.viewCampaign")}
        </Link>
      </div>
    </div>
  );
}
