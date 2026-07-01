"use client";

import Link from "next/link";
import type { Creator } from "@/lib/types";
import { compact, mru } from "@/lib/format";
import { totalFollowers } from "@/lib/data";
import Avatar from "./Avatar";
import { CategoryBadge, VerifiedBadge } from "./Badge";
import { useI18n } from "@/lib/i18n";

export default function CreatorCard({ creator }: { creator: Creator }) {
  const { t } = useI18n();

  return (
    <div className="glass group flex flex-col p-5 transition-all duration-200 hover:-translate-y-1">
      <div className="flex items-center gap-3.5">
        <Avatar name={creator.name} gradient={creator.avatarGradient} size="lg" ring />
        <div className="min-w-0">
          <p className="flex items-center gap-1.5 truncate font-bold text-white">
            {creator.name} {creator.verified && <VerifiedBadge />}
          </p>
          <p className="truncate text-sm text-slate-500">
            @{creator.username} · {creator.location}
          </p>
        </div>
      </div>

      <p className="mt-3 line-clamp-2 text-sm text-slate-400">{creator.bio}</p>

      <div className="mt-3 flex flex-wrap gap-1.5">
        {creator.categories.map((c) => (
          <CategoryBadge key={c} category={c} />
        ))}
      </div>

      <div className="mt-4 grid grid-cols-3 gap-2 rounded-xl border border-white/[0.06] bg-white/[0.03] p-3 text-center">
        <div>
          <p className="text-sm font-bold text-white">{compact(totalFollowers(creator))}</p>
          <p className="text-[10px] uppercase tracking-wider text-slate-500">{t("common.followers")}</p>
        </div>
        <div>
          <p className="text-sm font-bold text-white">{creator.engagementRate}%</p>
          <p className="text-[10px] uppercase tracking-wider text-slate-500">Engagement</p>
        </div>
        <div>
          <p className="text-sm font-bold text-white">★ {creator.rating}</p>
          <p className="text-[10px] uppercase tracking-wider text-slate-500">Rating</p>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between gap-3">
        <p className="text-sm font-semibold text-emerald-400">
          {mru(creator.priceMin)}<span className="text-slate-500">/video</span>
        </p>
        <Link href={`/creators/${creator.id}`} className="btn-secondary px-4 py-2 text-xs">
          {t("cta.viewProfile")}
        </Link>
      </div>
    </div>
  );
}
