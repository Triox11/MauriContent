import Link from "next/link";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { getLocale } from "@/lib/locale";
import { t } from "@/lib/i18n";
import { getBusinessCampaigns } from "@/lib/queries";
import { processAutoReleases } from "@/lib/service";
import { formatMoney } from "@/lib/money";
import { CampaignBadge } from "@/components/Badge";

export default async function BusinessDashboard() {
  const user = await getCurrentUser();
  if (!user || user.role !== "business") redirect("/login");
  await processAutoReleases();
  const locale = getLocale();
  const campaigns = await getBusinessCampaigns(user.id);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-white">{t(locale, "biz.title")}</h1>
          <p className="mt-0.5 text-sm text-slate-500">
            {t(locale, "biz.hi")} {user.name} 👋
          </p>
        </div>
        <Link href="/business/campaigns/new" className="btn-primary px-4 py-2 text-sm">
          {t(locale, "biz.new")}
        </Link>
      </div>

      {campaigns.length === 0 ? (
        <div className="glass p-10 text-center space-y-4">
          <div className="text-4xl">🚀</div>
          <p className="text-slate-400">{t(locale, "biz.none")}</p>
          <Link href="/business/campaigns/new" className="btn-primary inline-flex px-6">
            {t(locale, "biz.createFirst")}
          </Link>
        </div>
      ) : (
        <div className="space-y-3">
          {campaigns.map((c) => (
            <Link
              key={c.id}
              href={`/business/campaigns/${c.id}`}
              className="glass block p-5 transition-all duration-200 hover:-translate-y-0.5"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h2 className="font-semibold text-white">{c.title}</h2>
                  <p className="text-sm text-slate-500">{c.niche}</p>
                </div>
                <CampaignBadge status={c.status} />
              </div>
              <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-500">
                <span>{c.numCreators} {t(locale, "biz.creators")}</span>
                <span>{c.videosPerCreator} {t(locale, "biz.videoEach")}</span>
                <span>{formatMoney(c.payPerCreator)} {t(locale, "biz.perCreator")}</span>
                <span className="font-medium text-slate-300">
                  {t(locale, "biz.total")} {formatMoney(c.total)}
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
