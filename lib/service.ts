import { mutate, newId, readDb } from "./db";
import { isPastAutoRelease } from "./money";
import type {
  Application,
  Campaign,
  Database,
  Escrow,
  Payout,
} from "./types";

// ---------------------------------------------------------------------------
// Escrow release — the heart of the money rules.
//
// Releasing escrow NEVER moves real money. It creates a Payout record with
// status "pending". The admin pays the creator by hand (Bankily) and marks it
// paid. We automate payouts later once volume is proven.
// HOOK: automated payout integration goes where markPayoutPaid lives.
// ---------------------------------------------------------------------------

export function releaseEscrowForApplication(
  db: Database,
  application: Application,
  reason: Payout["reason"]
): Payout | null {
  // Guard: only release once, and only for posted work.
  if (application.status === "paid") return null;
  if (application.status !== "posted") return null;

  const campaign = db.campaigns.find((c) => c.id === application.campaignId);
  if (!campaign) return null;

  const escrow = db.escrows.find((e) => e.campaignId === campaign.id);
  if (!escrow) return null;

  const amount = campaign.payPerCreator; // creator gets their full promised pay

  // Move money out of "held" into "released" inside the escrow record.
  escrow.amountHeld = Math.max(0, escrow.amountHeld - amount);
  escrow.amountReleased += amount;
  escrow.status =
    escrow.amountHeld <= escrow.feeKept ? "released" : "partially_released";

  // Create the pending payout for the admin queue.
  const payout: Payout = {
    id: newId("payout"),
    applicationId: application.id,
    campaignId: campaign.id,
    creatorId: application.creatorId,
    amount,
    status: "pending",
    createdAt: new Date().toISOString(),
    paidAt: null,
    reason,
  };
  db.payouts.push(payout);

  application.status = "paid";

  // If every accepted application is now paid, the campaign is complete.
  maybeCompleteCampaign(db, campaign);

  return payout;
}

function maybeCompleteCampaign(db: Database, campaign: Campaign) {
  const apps = db.applications.filter(
    (a) => a.campaignId === campaign.id && a.status !== "rejected"
  );
  const accepted = apps.filter((a) => a.status !== "applied");
  if (
    accepted.length > 0 &&
    accepted.every((a) => a.status === "paid")
  ) {
    campaign.status = "completed";
  }
}

// ---------------------------------------------------------------------------
// Auto-release: any "posted" application older than 72h is released so a
// creator can never be left unpaid by an inactive business.
//
// MVP approach: we run this lazily whenever a dashboard loads. There is no
// background worker yet.
// HOOK: move this to a cron/queue job (e.g. Vercel Cron) for production.
// ---------------------------------------------------------------------------
export async function processAutoReleases(): Promise<number> {
  return mutate((db) => {
    let released = 0;
    for (const app of db.applications) {
      if (
        app.status === "posted" &&
        app.postedAt &&
        isPastAutoRelease(app.postedAt)
      ) {
        const payout = releaseEscrowForApplication(db, app, "auto_released");
        if (payout) released++;
      }
    }
    return released;
  });
}

// --- Read helpers -----------------------------------------------------------

export async function getEscrowForCampaign(
  campaignId: string
): Promise<Escrow | undefined> {
  const db = await readDb();
  return db.escrows.find((e) => e.campaignId === campaignId);
}
