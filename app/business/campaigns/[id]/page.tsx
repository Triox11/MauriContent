import Link from "next/link";
import { redirect, notFound } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { getLocale } from "@/lib/locale";
import { t } from "@/lib/i18n";
import { getCampaign, getEscrow, getApplicationsForCampaign } from "@/lib/queries";
import { processAutoReleases } from "@/lib/service";
import { formatMoney } from "@/lib/money";
import { CampaignBadge } from "@/components/Badge";
import { ActionButton } from "@/components/ActionButton";
import { fundCampaign, cancelCampaign } from "@/lib/actions";
import BusinessApplicationCard from "@/components/BusinessApplicationCard";

export default async function BusinessCampaignDetail({
  params,
}: {
  params: { id: string };
}) {
  const user = await getCurrentUser();
  if (!user || user.role !== "business") redirect("/login");
  await processAutoReleases();
  const locale = getLocale();

  const campaign = await getCampaign(params.id);
  if (!campaign) notFound();
  if (campaign.businessId !== user.id) redirect("/business");

  const escrow = await getEscrow(campaign.id);
  const applications = await getApplicationsForCampaign(campaign.id);

  const hasAccepted = applications.some(
    (v) => v.application.status !== "applied" && v.application.status !== "rejected"
  );

  return (
    <div className="space-y-5">
      <Link href="/business" className="text-sm text-teal-400 hover:text-teal-300 transition">
        {t(locale, "camp.back")}
      </Link>

      {/* Campaign header card */}
      <div className="glass-elevated p-6 space-y-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h1 className="text-xl font-bold text-white">{campaign.title}</h1>
            <p className="text-sm text-slate-400">{campaign.niche}</p>
          </div>
          <CampaignBadge status={campaign.status} />
        </div>
        <p className="whitespace-pre-wrap text-sm text-slate-300 leading-relaxed">{campaign.brief}</p>
        <div className="flex flex-wrap gap-x-5 gap-y-1 text-xs text-slate-500">
          <span>{campaign.numCreators} {t(locale, "biz.creators")}</span>
          <span>{campaign.videosPerCreator} {t(locale, "biz.videoEach")}</span>
          <span>{formatMoney(campaign.payPerCreator)} {t(locale, "biz.perCreator")}</span>
        </div>
      </div>

      {/* Fund step */}
      {campaign.status === "draft" && (
        <div className="glass p-6 space-y-4" style={{ borderColor: "rgba(20,184,166,0.3)" }}>
          <h2 className="font-semibold text-white">{t(locale, "camp.fundTitle")}</h2>
          <PriceBox
            rows={[
              {
                label: `${t(locale, "camp.creatorsLabel")} (${campaign.numCreators} × ${formatMoney(campaign.payPerCreator)})`,
                value: formatMoney(campaign.payPerCreator * campaign.numCreators),
              },
              {
                label: `${t(locale, "camp.platformFee")} (${campaign.platformFeePercent}%)`,
                value: formatMoney(campaign.total - campaign.payPerCreator * campaign.numCreators),
              },
            ]}
            total={{ label: t(locale, "camp.totalToPay"), value: formatMoney(campaign.total) }}
          />
          <div className="rounded-xl border border-amber-500/20 bg-amber-500/[0.06] px-4 py-3 text-xs text-amber-300 leading-relaxed">
            {t(locale, "camp.bankilyNote", { amount: formatMoney(campaign.total) })}
          </div>
          <ActionButton
            action={fundCampaign}
            fields={{ campaignId: campaign.id }}
            confirm={t(locale, "camp.fundPrompt", { amount: formatMoney(campaign.total) })}
            className="btn-primary w-full py-3"
          >
            {t(locale, "camp.fundConfirm")}
          </ActionButton>
        </div>
      )}

      {/* Escrow bar */}
      {escrow && (
        <div className="glass p-5">
          <h2 className="mb-3 text-xs font-semibold uppercase tracking-widest text-slate-500">
            {t(locale, "camp.escrow")}
          </h2>
          <div className="grid grid-cols-3 gap-3 text-center">
            <StatTile label={t(locale, "camp.held")} value={formatMoney(escrow.amountHeld)} />
            <StatTile label={t(locale, "camp.released")} value={formatMoney(escrow.amountReleased)} />
            <StatTile label={t(locale, "camp.status")} value={escrow.status.replace("_", " ")} capitalize />
          </div>
        </div>
      )}

      {/* Applicants */}
      {(campaign.status === "funded" || campaign.status === "in_progress" || campaign.status === "completed") && (
        <div className="space-y-3">
          <h2 className="font-semibold text-white">
            {t(locale, "camp.applicants")} ({applications.length})
          </h2>
          {applications.length === 0 ? (
            <div className="glass p-5 text-sm text-slate-500">
              {t(locale, "camp.noApplicants")}
            </div>
          ) : (
            applications.map((view) => (
              <BusinessApplicationCard
                key={view.application.id}
                view={view}
                businessId={user.id}
              />
            ))
          )}
        </div>
      )}

      {/* Cancel */}
      {(campaign.status === "draft" || campaign.status === "funded") && !hasAccepted && (
        <ActionButton
          action={cancelCampaign}
          fields={{ campaignId: campaign.id }}
          className="btn-danger w-full"
          confirm={t(locale, "camp.cancelPrompt")}
        >
          {escrow ? t(locale, "camp.cancelRefund") : t(locale, "camp.cancel")}
        </ActionButton>
      )}
    </div>
  );
}

function PriceBox({
  rows,
  total,
}: {
  rows: { label: string; value: string }[];
  total: { label: string; value: string };
}) {
  return (
    <div className="rounded-xl border border-teal-500/20 bg-teal-500/[0.05] p-4 space-y-2 text-sm">
      {rows.map((r) => (
        <div key={r.label} className="flex items-center justify-between">
          <span className="text-slate-400">{r.label}</span>
          <span className="text-slate-200">{r.value}</span>
        </div>
      ))}
      <div className="border-t border-teal-500/20 my-1" />
      <div className="flex items-center justify-between">
        <span className="font-semibold text-white">{total.label}</span>
        <span className="font-bold text-teal-400 text-base">{total.value}</span>
      </div>
    </div>
  );
}

function StatTile({
  label,
  value,
  capitalize,
}: {
  label: string;
  value: string;
  capitalize?: boolean;
}) {
  return (
    <div className="glass-inner rounded-xl p-3">
      <div className="text-xs text-slate-500 mb-0.5">{label}</div>
      <div className={`font-semibold text-white text-sm ${capitalize ? "capitalize" : ""}`}>
        {value}
      </div>
    </div>
  );
}
