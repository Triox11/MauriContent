import Link from "next/link";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { getLocale } from "@/lib/locale";
import { t } from "@/lib/i18n";
import { getOpenCampaigns, getCreatorProfile } from "@/lib/queries";
import { formatMoney } from "@/lib/money";
import { applyToCampaign } from "@/lib/actions";
import { ActionButton } from "@/components/ActionButton";

export default async function CreatorBrowse() {
  const user = await getCurrentUser();
  if (!user || user.role !== "creator") redirect("/login");
  const locale = getLocale();
  const profile = await getCreatorProfile(user.id);
  const campaigns = await getOpenCampaigns(user.id);
  const profileIncomplete = !profile?.tiktokHandle;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">{t(locale, "cr.title")}</h1>
        <p className="mt-1 text-sm text-slate-400">{t(locale, "cr.sub")}</p>
      </div>

      {profileIncomplete && (
        <div className="glass rounded-xl border border-amber-500/20 bg-amber-500/[0.06] px-4 py-3 text-sm text-amber-300">
          {t(locale, "cr.profileAlert")}{" "}
          <Link href="/creator/profile" className="font-semibold underline hover:text-amber-200 transition">
            {t(locale, "nav.profile")}
          </Link>
        </div>
      )}

      {campaigns.length === 0 ? (
        <div className="glass p-10 text-center text-slate-400">{t(locale, "cr.none")}</div>
      ) : (
        <div className="space-y-3">
          {campaigns.map(({ campaign, business, applied }) => (
            <div key={campaign.id} className="glass p-5 space-y-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h2 className="font-semibold text-white">{campaign.title}</h2>
                  <p className="text-sm text-slate-500">
                    {campaign.niche} · {t(locale, "cr.by")} {business?.name ?? "—"}
                  </p>
                </div>
                <div className="text-right shrink-0">
                  <div className="font-bold text-teal-400 text-base">
                    {formatMoney(campaign.payPerCreator)}
                  </div>
                  <div className="text-xs text-slate-500">{t(locale, "cr.perCreator")}</div>
                </div>
              </div>

              <p className="line-clamp-3 whitespace-pre-wrap text-sm text-slate-400 leading-relaxed">
                {campaign.brief}
              </p>

              <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-500">
                <span>{campaign.videosPerCreator} {t(locale, "cr.videos")}</span>
                <span>{campaign.numCreators} {t(locale, "cr.wanted")}</span>
              </div>

              {applied ? (
                <span className="badge bg-white/[0.06] text-slate-400 border border-white/[0.08]">
                  {t(locale, "cr.applied")}
                </span>
              ) : (
                <ActionButton
                  action={applyToCampaign}
                  fields={{ campaignId: campaign.id }}
                  className="btn-primary w-full"
                >
                  {t(locale, "cr.apply")}
                </ActionButton>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
