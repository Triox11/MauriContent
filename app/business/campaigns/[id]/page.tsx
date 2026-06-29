import Link from "next/link";
import { redirect, notFound } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import {
  getCampaign,
  getEscrow,
  getApplicationsForCampaign,
} from "@/lib/queries";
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
      <Link href="/business" className="text-sm text-brand">
        ← All campaigns
      </Link>

      <div className="card space-y-3">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h1 className="text-xl font-bold">{campaign.title}</h1>
            <p className="text-sm text-slate-500">{campaign.niche}</p>
          </div>
          <CampaignBadge status={campaign.status} />
        </div>
        <p className="whitespace-pre-wrap text-sm text-slate-700">
          {campaign.brief}
        </p>
        <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-500">
          <span>{campaign.numCreators} creators</span>
          <span>{campaign.videosPerCreator} video(s) each</span>
          <span>{formatMoney(campaign.payPerCreator)} / creator</span>
        </div>
      </div>

      {/* Funding step (draft -> funded) */}
      {campaign.status === "draft" && (
        <div className="card space-y-3 ring-2 ring-brand/30">
          <h2 className="font-semibold">Fund this campaign to go live</h2>
          <div className="rounded-xl bg-slate-50 p-4 text-sm">
            <Row
              label={`Creators (${campaign.numCreators} × ${formatMoney(
                campaign.payPerCreator
              )})`}
              value={formatMoney(campaign.payPerCreator * campaign.numCreators)}
            />
            <Row
              label={`Platform fee (${campaign.platformFeePercent}%)`}
              value={formatMoney(
                campaign.total - campaign.payPerCreator * campaign.numCreators
              )}
            />
            <div className="my-2 border-t border-slate-200" />
            <Row label="Total to pay" value={formatMoney(campaign.total)} bold />
          </div>
          <div className="rounded-lg bg-amber-50 px-3 py-2 text-xs text-amber-800">
            Pay {formatMoney(campaign.total)} to our Bankily merchant number,
            then confirm below. We hold the funds in escrow until creators
            deliver. (Payment confirmation is manual for now.)
          </div>
          <ActionButton
            action={fundCampaign}
            fields={{ campaignId: campaign.id }}
            confirm={`Confirm you've paid ${formatMoney(
              campaign.total
            )} via Bankily?`}
          >
            I've paid — fund & go live
          </ActionButton>
        </div>
      )}

      {/* Escrow summary */}
      {escrow && (
        <div className="card">
          <h2 className="mb-2 font-semibold">Escrow</h2>
          <div className="grid grid-cols-3 gap-2 text-center text-sm">
            <Stat label="Held" value={formatMoney(escrow.amountHeld)} />
            <Stat label="Released" value={formatMoney(escrow.amountReleased)} />
            <Stat label="Status" value={escrow.status.replace("_", " ")} />
          </div>
        </div>
      )}

      {/* Applicants */}
      {(campaign.status === "funded" ||
        campaign.status === "in_progress" ||
        campaign.status === "completed") && (
        <div className="space-y-3">
          <h2 className="font-semibold">
            Applicants ({applications.length})
          </h2>
          {applications.length === 0 ? (
            <p className="card text-sm text-slate-500">
              No applicants yet. Creators will see your campaign in their browse
              list.
            </p>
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

      {/* Cancel (only before accepting anyone) */}
      {(campaign.status === "draft" ||
        campaign.status === "funded") &&
        !hasAccepted && (
          <ActionButton
            action={cancelCampaign}
            fields={{ campaignId: campaign.id }}
            className="btn-danger w-full"
            confirm="Cancel this campaign? If it was funded, you'll be refunded in full."
          >
            Cancel campaign{escrow ? " & refund" : ""}
          </ActionButton>
        )}
    </div>
  );
}

function Row({
  label,
  value,
  bold,
}: {
  label: string;
  value: string;
  bold?: boolean;
}) {
  return (
    <div className="flex items-center justify-between py-0.5">
      <span className={bold ? "font-semibold text-slate-900" : "text-slate-600"}>
        {label}
      </span>
      <span className={bold ? "font-bold text-brand" : "text-slate-800"}>
        {value}
      </span>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg bg-slate-50 p-2">
      <div className="text-xs text-slate-500">{label}</div>
      <div className="font-semibold capitalize text-slate-800">{value}</div>
    </div>
  );
}
