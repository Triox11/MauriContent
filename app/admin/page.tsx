import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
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

  const { campaigns, flagged, payouts, totals } = await getAdminData();
  const pendingPayouts = payouts.filter((p) => p.payout.status === "pending");
  const paidPayouts = payouts.filter((p) => p.payout.status === "paid");

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Admin</h1>
        <p className="mt-1 text-sm text-slate-600">
          Escrow, disputes and the payout queue.
        </p>
      </div>

      {/* Money overview */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <Stat label="In escrow" value={formatMoney(totals.held)} />
        <Stat label="Released" value={formatMoney(totals.released)} />
        <Stat label="Platform fees" value={formatMoney(totals.fees)} />
        <Stat
          label="Pending payouts"
          value={formatMoney(totals.pendingPayouts)}
          highlight
        />
      </div>

      {/* Payout queue */}
      <section className="space-y-3">
        <h2 className="font-semibold">
          Payout queue — pay creators by hand ({pendingPayouts.length})
        </h2>
        {pendingPayouts.length === 0 ? (
          <p className="card text-sm text-slate-500">
            No payouts waiting. 🎉
          </p>
        ) : (
          pendingPayouts.map(({ payout, creator, campaign }) => (
            <div
              key={payout.id}
              className="card flex items-center justify-between gap-3"
            >
              <div>
                <div className="font-semibold">{creator?.name ?? "Creator"}</div>
                <div className="text-xs text-slate-500">
                  {creator?.phone || "no phone"} · {campaign?.title}
                </div>
                <div className="mt-1 text-xs text-slate-500">
                  {payout.reason === "auto_released"
                    ? "Auto-released (72h)"
                    : "Confirmed by business"}
                </div>
              </div>
              <div className="text-right">
                <div className="font-bold text-brand">
                  {formatMoney(payout.amount)}
                </div>
                <ActionButton
                  action={markPayoutPaid}
                  fields={{ payoutId: payout.id }}
                  className="btn-primary mt-2 px-3 py-1.5 text-xs"
                  confirm={`Mark ${formatMoney(
                    payout.amount
                  )} as paid to ${creator?.name ?? "creator"} via Bankily?`}
                >
                  Mark as paid
                </ActionButton>
              </div>
            </div>
          ))
        )}
      </section>

      {/* Disputes / flagged */}
      <section className="space-y-3">
        <h2 className="font-semibold">
          Disputes — revision cap hit ({flagged.length})
        </h2>
        {flagged.length === 0 ? (
          <p className="card text-sm text-slate-500">Nothing flagged.</p>
        ) : (
          flagged.map(({ application, creator, campaign, deliverable }) => (
            <div key={application.id} className="card space-y-3">
              <div>
                <div className="font-semibold">{campaign?.title}</div>
                <div className="text-xs text-slate-500">
                  {creator?.name} · {application.revisionCount}/2 revisions used
                </div>
              </div>
              {deliverable?.draftUrl && (
                <a
                  href={deliverable.draftUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-sm font-medium text-brand underline"
                >
                  ▶ Watch latest draft
                </a>
              )}
              <div className="flex gap-2">
                <ActionButton
                  action={adminResolveFlag}
                  fields={{ applicationId: application.id, decision: "approve" }}
                >
                  Force approve
                </ActionButton>
                <ActionButton
                  action={adminResolveFlag}
                  fields={{ applicationId: application.id, decision: "reject" }}
                  className="btn-danger"
                >
                  Reject
                </ActionButton>
              </div>
            </div>
          ))
        )}
      </section>

      {/* All campaigns + escrow */}
      <section className="space-y-3">
        <h2 className="font-semibold">All campaigns ({campaigns.length})</h2>
        {campaigns.length === 0 ? (
          <p className="card text-sm text-slate-500">No campaigns yet.</p>
        ) : (
          campaigns.map(({ campaign, escrow, business }) => (
            <div key={campaign.id} className="card space-y-2">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="font-semibold">{campaign.title}</div>
                  <div className="text-xs text-slate-500">
                    by {business?.name ?? "business"}
                  </div>
                </div>
                <CampaignBadge status={campaign.status} />
              </div>
              {escrow && (
                <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-500">
                  <span>Held {formatMoney(escrow.amountHeld)}</span>
                  <span>Released {formatMoney(escrow.amountReleased)}</span>
                  <span>Fee {formatMoney(escrow.feeKept)}</span>
                  <span className="capitalize">
                    {escrow.status.replace("_", " ")}
                  </span>
                </div>
              )}
            </div>
          ))
        )}
      </section>

      {/* Paid history */}
      {paidPayouts.length > 0 && (
        <section className="space-y-3">
          <h2 className="font-semibold">Paid history ({paidPayouts.length})</h2>
          {paidPayouts.map(({ payout, creator, campaign }) => (
            <div
              key={payout.id}
              className="card flex items-center justify-between text-sm"
            >
              <div>
                <div className="font-medium">{creator?.name}</div>
                <div className="text-xs text-slate-500">{campaign?.title}</div>
              </div>
              <div className="text-right">
                <div className="font-semibold text-emerald-700">
                  {formatMoney(payout.amount)}
                </div>
                <div className="text-xs text-slate-400">paid</div>
              </div>
            </div>
          ))}
        </section>
      )}
    </div>
  );
}

function Stat({
  label,
  value,
  highlight,
}: {
  label: string;
  value: string;
  highlight?: boolean;
}) {
  return (
    <div
      className={`rounded-xl p-3 text-center ring-1 ${
        highlight
          ? "bg-amber-50 ring-amber-200"
          : "bg-white ring-slate-200"
      }`}
    >
      <div className="text-xs text-slate-500">{label}</div>
      <div className="mt-0.5 font-bold text-slate-800">{value}</div>
    </div>
  );
}
