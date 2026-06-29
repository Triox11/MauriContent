import { readDb } from "./db";
import type {
  Application,
  Campaign,
  CreatorProfile,
  Deliverable,
  Escrow,
  Message,
  Payout,
  User,
} from "./types";

// Read-side helpers. Pages stay thin by pulling shaped data from here.

export interface ApplicationView {
  application: Application;
  creator: User | undefined;
  profile: CreatorProfile | undefined;
  campaign: Campaign | undefined;
  deliverable: Deliverable | undefined;
}

export async function getBusinessCampaigns(
  businessId: string
): Promise<Campaign[]> {
  const db = await readDb();
  return db.campaigns
    .filter((c) => c.businessId === businessId)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export async function getCampaign(id: string): Promise<Campaign | undefined> {
  const db = await readDb();
  return db.campaigns.find((c) => c.id === id);
}

export async function getEscrow(
  campaignId: string
): Promise<Escrow | undefined> {
  const db = await readDb();
  return db.escrows.find((e) => e.campaignId === campaignId);
}

export async function getApplicationsForCampaign(
  campaignId: string
): Promise<ApplicationView[]> {
  const db = await readDb();
  return db.applications
    .filter((a) => a.campaignId === campaignId)
    .sort((a, b) => a.createdAt.localeCompare(b.createdAt))
    .map((application) => ({
      application,
      creator: db.users.find((u) => u.id === application.creatorId),
      profile: db.creatorProfiles.find(
        (p) => p.userId === application.creatorId
      ),
      campaign: db.campaigns.find((c) => c.id === application.campaignId),
      deliverable: db.deliverables.find(
        (d) => d.applicationId === application.id
      ),
    }));
}

// Campaigns a creator can browse + apply to (live, not already applied).
export async function getOpenCampaigns(
  creatorId: string
): Promise<{ campaign: Campaign; business: User | undefined; applied: boolean }[]> {
  const db = await readDb();
  return db.campaigns
    .filter((c) => c.status === "funded" || c.status === "in_progress")
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    .map((campaign) => ({
      campaign,
      business: db.users.find((u) => u.id === campaign.businessId),
      applied: db.applications.some(
        (a) => a.campaignId === campaign.id && a.creatorId === creatorId
      ),
    }));
}

export async function getCreatorApplications(
  creatorId: string
): Promise<ApplicationView[]> {
  const db = await readDb();
  return db.applications
    .filter((a) => a.creatorId === creatorId)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    .map((application) => ({
      application,
      creator: db.users.find((u) => u.id === application.creatorId),
      profile: db.creatorProfiles.find(
        (p) => p.userId === application.creatorId
      ),
      campaign: db.campaigns.find((c) => c.id === application.campaignId),
      deliverable: db.deliverables.find(
        (d) => d.applicationId === application.id
      ),
    }));
}

export async function getApplicationView(
  applicationId: string
): Promise<ApplicationView | null> {
  const db = await readDb();
  const application = db.applications.find((a) => a.id === applicationId);
  if (!application) return null;
  return {
    application,
    creator: db.users.find((u) => u.id === application.creatorId),
    profile: db.creatorProfiles.find((p) => p.userId === application.creatorId),
    campaign: db.campaigns.find((c) => c.id === application.campaignId),
    deliverable: db.deliverables.find(
      (d) => d.applicationId === application.id
    ),
  };
}

export async function getMessages(
  applicationId: string
): Promise<{ message: Message; sender: User | undefined }[]> {
  const db = await readDb();
  return db.messages
    .filter((m) => m.applicationId === applicationId)
    .sort((a, b) => a.createdAt.localeCompare(b.createdAt))
    .map((message) => ({
      message,
      sender: db.users.find((u) => u.id === message.senderId),
    }));
}

export async function getCreatorProfile(
  userId: string
): Promise<CreatorProfile | undefined> {
  const db = await readDb();
  return db.creatorProfiles.find((p) => p.userId === userId);
}

export interface AdminData {
  campaigns: { campaign: Campaign; escrow: Escrow | undefined; business: User | undefined }[];
  flagged: ApplicationView[];
  payouts: { payout: Payout; creator: User | undefined; campaign: Campaign | undefined }[];
  totals: { held: number; released: number; fees: number; pendingPayouts: number };
}

export async function getAdminData(): Promise<AdminData> {
  const db = await readDb();

  const campaigns = db.campaigns
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    .map((campaign) => ({
      campaign,
      escrow: db.escrows.find((e) => e.campaignId === campaign.id),
      business: db.users.find((u) => u.id === campaign.businessId),
    }));

  const flagged: ApplicationView[] = db.applications
    .filter((a) => a.flaggedForAdmin)
    .map((application) => ({
      application,
      creator: db.users.find((u) => u.id === application.creatorId),
      profile: db.creatorProfiles.find(
        (p) => p.userId === application.creatorId
      ),
      campaign: db.campaigns.find((c) => c.id === application.campaignId),
      deliverable: db.deliverables.find(
        (d) => d.applicationId === application.id
      ),
    }));

  const payouts = db.payouts
    .sort((a, b) => {
      // Pending first, then most recent.
      if (a.status !== b.status) return a.status === "pending" ? -1 : 1;
      return b.createdAt.localeCompare(a.createdAt);
    })
    .map((payout) => ({
      payout,
      creator: db.users.find((u) => u.id === payout.creatorId),
      campaign: db.campaigns.find((c) => c.id === payout.campaignId),
    }));

  const totals = {
    held: db.escrows
      .filter((e) => e.status !== "refunded")
      .reduce((s, e) => s + e.amountHeld, 0),
    released: db.escrows.reduce((s, e) => s + e.amountReleased, 0),
    fees: db.escrows
      .filter((e) => e.status !== "refunded")
      .reduce((s, e) => s + e.feeKept, 0),
    pendingPayouts: db.payouts
      .filter((p) => p.status === "pending")
      .reduce((s, p) => s + p.amount, 0),
  };

  return { campaigns, flagged, payouts, totals };
}
