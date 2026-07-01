"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { campaigns, getCreator, totalFollowers } from "@/lib/data";
import { compact, mru } from "@/lib/format";
import Avatar from "@/components/Avatar";
import { CategoryBadge, PlatformBadge, VerifiedBadge } from "@/components/Badge";
import CampaignCard from "@/components/CampaignCard";
import { useI18n } from "@/lib/i18n";

export default function CreatorProfilePage() {
  const { t } = useI18n();
  const { id } = useParams<{ id: string }>();
  const creator = getCreator(id);

  if (!creator) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-24 text-center">
        <h1 className="text-2xl font-bold text-white">Creator not found</h1>
        <Link href="/creators" className="btn-secondary mt-6 inline-flex">← Back to creators</Link>
      </div>
    );
  }

  const openCampaigns = campaigns
    .filter((c) => c.status === "active" && creator.categories.includes(c.category))
    .slice(0, 3);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <Link href="/creators" className="text-sm text-slate-500 transition-colors hover:text-emerald-300">
        ← {t("nav.creators")}
      </Link>

      {/* Header card */}
      <div className="glass-elevated mt-6 p-7 sm:p-9">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
          <Avatar name={creator.name} gradient={creator.avatarGradient} size="xl" ring />
          <div className="min-w-0 flex-1">
            <h1 className="flex items-center gap-2 text-2xl font-bold text-white sm:text-3xl">
              {creator.name} {creator.verified && <VerifiedBadge />}
            </h1>
            <p className="mt-1 text-slate-500">
              @{creator.username} · {creator.location} · speaks {creator.languages.join(", ")}
            </p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {creator.categories.map((c) => <CategoryBadge key={c} category={c} />)}
            </div>
          </div>
          <div className="flex shrink-0 flex-col gap-2">
            <Link href="/campaigns" className="btn-primary">
              <span className="relative z-10">Apply to campaign</span>
            </Link>
            <button className="btn-secondary">{t("common.message")}</button>
          </div>
        </div>

        <p className="mt-6 max-w-3xl leading-relaxed text-slate-300">{creator.bio}</p>

        {/* Stats grid */}
        <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[
            { l: "Total reach", v: compact(totalFollowers(creator)) },
            { l: "Engagement", v: `${creator.engagementRate}%` },
            { l: "Campaigns done", v: `${creator.completedCampaigns}` },
            { l: "Rating", v: `★ ${creator.rating}` },
          ].map((s) => (
            <div key={s.l} className="glass-inner p-4 text-center">
              <p className="text-xl font-bold text-white">{s.v}</p>
              <p className="mt-1 text-[10px] uppercase tracking-widest text-slate-500">{s.l}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_360px]">
        <div className="space-y-8">
          {/* Portfolio */}
          <section>
            <h2 className="text-lg font-bold text-white">Portfolio highlights</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-3">
              {creator.portfolio.map((p) => (
                <div key={p.title} className="glass group overflow-hidden">
                  <div className={`flex h-32 items-center justify-center bg-gradient-to-br ${creator.avatarGradient} opacity-70 transition-opacity group-hover:opacity-90`}>
                    <svg viewBox="0 0 24 24" className="h-10 w-10 text-white/80" fill="currentColor">
                      <path d="M8 5.5v13l11-6.5-11-6.5z" />
                    </svg>
                  </div>
                  <div className="p-4">
                    <p className="text-sm font-semibold leading-snug text-white">{p.title}</p>
                    <div className="mt-2 flex items-center justify-between">
                      <PlatformBadge platform={p.platform} />
                      <span className="text-xs font-semibold text-emerald-400">{p.views} views</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Matching campaigns */}
          {openCampaigns.length > 0 && (
            <section>
              <h2 className="text-lg font-bold text-white">Campaigns matching {creator.name.split(" ")[0]}'s niche</h2>
              <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {openCampaigns.map((c) => <CampaignCard key={c.id} campaign={c} />)}
              </div>
            </section>
          )}
        </div>

        {/* Sidebar */}
        <aside className="space-y-5 lg:sticky lg:top-24 lg:self-start">
          <div className="glass p-6">
            <p className="text-xs font-semibold uppercase tracking-widest text-slate-500">Platforms</p>
            <div className="mt-4 space-y-3">
              {creator.socials.map((s) => (
                <div key={s.platform} className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <PlatformBadge platform={s.platform} />
                    <span className="text-sm text-slate-400">{s.handle}</span>
                  </div>
                  <span className="text-sm font-bold text-white">{compact(s.followers)}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="glass p-6">
            <p className="text-xs font-semibold uppercase tracking-widest text-slate-500">Rate</p>
            <p className="mt-2 text-2xl font-extrabold text-emerald-400">
              {mru(creator.priceMin)} <span className="text-sm font-medium text-slate-500">– {mru(creator.priceMax)} /video</span>
            </p>
            <p className="mt-3 text-xs text-slate-500">
              Rates vary by campaign scope, exclusivity and usage rights. Final price is agreed per collaboration.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
