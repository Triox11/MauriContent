import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { getLocale } from "@/lib/locale";
import { t } from "@/lib/i18n";
import { getAdminData } from "@/lib/queries";
import { processAutoReleases } from "@/lib/service";
import { formatMoney } from "@/lib/money";
import { CampaignBadge } from "@/components/Badge";
import { ActionButton } from "@/components/ActionButton";
import { markPayoutPaid, adminResolveFlag } from "@/lib/actions";

export default async function AdminPage() {
  const user = await getCurrentUser();
  if (!user || user.role !== "admin") redirect("/login");
  await processAutoReleases();
  const locale = getLocale();
  const { campaigns, flagged, payouts, totals } = await getAdminData();
  const pending = payouts.filter((p) => p.payout.status === "pending");
  const paid = payouts.filter((p) => p.payout.status === "paid");

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-white">{t(locale, "adm.title")}</h1>
        <p className="mt-1 text-sm text-slate-400">{t(locale, "adm.sub")}</p>
      </div>

      {/* Money overview */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <MetricTile label={t(locale, "adm.held")} value={formatMoney(totals.held)} />
        <MetricTile label={t(locale, "adm.released")} value={formatMoney(totals.released)} />
        <MetricTile label={t(locale, "adm.fees")} value={formatMoney(totals.fees)} />
        <MetricTile label={t(locale, "adm.pending")} value={formatMoney(totals.pendingPayouts)} highlight />
      </div>

      {/* Payout queue */}
      <section className="space-y-3">
        <SectionHeader>
          {t(locale, "adm.queue.title", { n: String(pending.length) })}
        </SectionHeader>
        {pending.length === 0 ? (
          <Empty>{t(locale, "adm.queue.empty")}</Empty>
        ) : (
          pending.map(({ payout, creator, campaign }) => (
            <div key={payout.id} className="glass p-5 flex items-center justify-between gap-4">
              <div>
                <div className="font-semibold text-white">{creator?.name ?? "—"}</div>
                <div className="text-xs text-slate-500 mt-0.5">
                  {creator?.phone || t(locale, "c.noPhone")} · {campaign?.title}
                </div>
                <div className="mt-1 text-xs text-slate-600">
                  {payout.reason === "auto_released"
                    ? t(locale, "adm.autoReleased")
                    : t(locale, "adm.byBiz")}
                </div>
              </div>
              <div className="text-right shrink-0">
                <div className="font-bold text-teal-400 text-lg">{formatMoney(payout.amount)}</div>
                <ActionButton
                  action={markPayoutPaid}
                  fields={{ payoutId: payout.id }}
                  className="btn-primary mt-2 px-4 py-1.5 text-xs"
                  confirm={t(locale, "adm.markPaidPrompt", {
                    amount: formatMoney(payout.amount),
                    name: creator?.name ?? "—",
                  })}
                >
                  {t(locale, "adm.markPaid")}
                </ActionButton>
              </div>
            </div>
          ))
        )}
      </section>

      {/* Disputes */}
      <section className="space-y-3">
        <SectionHeader>
          {t(locale, "adm.disputes.title", { n: String(flagged.length) })}
        </SectionHeader>
        {flagged.length === 0 ? (
          <Empty>{t(locale, "adm.disputes.empty")}</Empty>
        ) : (
          flagged.map(({ application, creator, campaign, deliverable }) => (
            <div key={application.id} className="glass p-5 space-y-4">
              <div>
                <div className="font-semibold text-white">{campaign?.title}</div>
                <div className="text-xs text-slate-500">
                  {creator?.name} · {application.revisionCount}/2 {t(locale, "adm.revisions")}
                </div>
              </div>
              {deliverable?.draftUrl && (
                <a href={deliverable.draftUrl} target="_blank" rel="noreferrer"
                  className="text-sm font-medium text-teal-400 underline hover:text-teal-300 transition">
                  {t(locale, "adm.watchDraft")}
                </a>
              )}
              <div className="flex gap-2">
                <ActionButton
                  action={adminResolveFlag}
                  fields={{ applicationId: application.id, decision: "approve" }}
                >
                  {t(locale, "adm.forceApprove")}
                </ActionButton>
                <ActionButton
                  action={adminResolveFlag}
                  fields={{ applicationId: application.id, decision: "reject" }}
                  className="btn-danger"
                >
                  {t(locale, "adm.forceReject")}
                </ActionButton>
              </div>
            </div>
          ))
        )}
      </section>

      {/* All campaigns */}
      <section className="space-y-3">
        <SectionHeader>
          {t(locale, "adm.allCampaigns", { n: String(campaigns.length) })}
        </SectionHeader>
        {campaigns.length === 0 ? (
          <Empty>{t(locale, "adm.none")}</Empty>
        ) : (
          campaigns.map(({ campaign, escrow, business }) => (
            <div key={campaign.id} className="glass p-4 space-y-2">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="font-semibold text-white text-sm">{campaign.title}</div>
                  <div className="text-xs text-slate-500">
                    {t(locale, "c.by")} {business?.name ?? "—"}
                  </div>
                </div>
                <CampaignBadge status={campaign.status} />
              </div>
              {escrow && (
                <div className="flex flex-wrap gap-x-4 gap-y-0.5 text-xs text-slate-500">
                  <span>{t(locale, "camp.held")} {formatMoney(escrow.amountHeld)}</span>
                  <span>{t(locale, "camp.released")} {formatMoney(escrow.amountReleased)}</span>
                  <span className="capitalize">{escrow.status.replace("_", " ")}</span>
                </div>
              )}
            </div>
          ))
        )}
      </section>

      {/* Paid history */}
      {paid.length > 0 && (
        <section className="space-y-3">
          <SectionHeader>
            {t(locale, "adm.paidHistory", { n: String(paid.length) })}
          </SectionHeader>
          {paid.map(({ payout, creator, campaign }) => (
            <div key={payout.id} className="glass p-4 flex items-center justify-between text-sm">
              <div>
                <div className="font-medium text-white">{creator?.name}</div>
                <div className="text-xs text-slate-500">{campaign?.title}</div>
              </div>
              <div className="text-right">
                <div className="font-semibold text-emerald-400">{formatMoney(payout.amount)}</div>
                <div className="text-xs text-slate-600">{t(locale, "c.paid")}</div>
              </div>
            </div>
          ))}
        </section>
      )}
    </div>
  );
}

function MetricTile({ label, value, highlight }: { label: string; value: string; highlight?: boolean }) {
  return (
    <div className={`glass rounded-2xl p-4 text-center ${highlight ? "border-amber-500/30 bg-amber-500/[0.06]" : ""}`}>
      <div className="text-xs text-slate-500 mb-1">{label}</div>
      <div className={`font-bold text-base ${highlight ? "text-amber-300" : "text-white"}`}>{value}</div>
    </div>
  );
}

function SectionHeader({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="text-sm font-semibold uppercase tracking-widest text-slate-500">{children}</h2>
  );
}

function Empty({ children }: { children: React.ReactNode }) {
  return (
    <div className="glass p-5 text-sm text-slate-500 text-center">{children}</div>
  );
}
