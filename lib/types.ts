// Core domain types for MauriContent.
// The whole app is built around the campaign + application state machines.

export type Role = "business" | "creator" | "admin";

export type CampaignStatus =
  | "draft"
  | "funded" // business paid, now live
  | "in_progress"
  | "completed"
  | "cancelled";

export type ApplicationStatus =
  | "applied"
  | "accepted"
  | "rejected"
  | "draft_submitted"
  | "revision_requested"
  | "approved"
  | "posted" // creator submitted the live link
  | "paid";

export type DeliverableStatus =
  | "draft_submitted"
  | "revision_requested"
  | "approved"
  | "posted";

export type EscrowStatus = "held" | "partially_released" | "released" | "refunded";

export type PayoutStatus = "pending" | "paid";

export interface User {
  id: string;
  role: Role;
  name: string;
  email: string;
  phone: string;
  passwordHash: string;
  createdAt: string;
}

export interface CreatorProfile {
  userId: string;
  tiktokHandle: string;
  followers: number;
  avgViews: number;
  niche: string;
  portfolioLinks: string[];
  verified: boolean; // self-reported metrics are unverified for now
}

export interface Campaign {
  id: string;
  businessId: string;
  title: string;
  brief: string;
  niche: string;
  payPerCreator: number; // what each creator receives, in MRU
  numCreators: number;
  videosPerCreator: number;
  platformFeePercent: number;
  total: number; // grand total the business pays = creator pay + fee
  status: CampaignStatus;
  createdAt: string;
}

export interface Application {
  id: string;
  campaignId: string;
  creatorId: string;
  status: ApplicationStatus;
  revisionCount: number;
  flaggedForAdmin: boolean; // revision cap hit -> needs admin review
  postedAt: string | null; // when status became "posted" (starts 72h timer)
  createdAt: string;
}

export interface Deliverable {
  id: string;
  applicationId: string;
  draftUrl: string | null;
  postUrl: string | null;
  status: DeliverableStatus;
  updatedAt: string;
}

export interface Message {
  id: string;
  applicationId: string;
  senderId: string;
  body: string;
  createdAt: string;
}

export interface Escrow {
  id: string;
  campaignId: string;
  amountHeld: number;
  amountReleased: number;
  feeKept: number;
  status: EscrowStatus;
}

export interface Payout {
  id: string;
  applicationId: string;
  campaignId: string;
  creatorId: string;
  amount: number;
  status: PayoutStatus;
  createdAt: string;
  paidAt: string | null;
  reason: "confirmed" | "auto_released"; // why escrow was released
}

export interface Database {
  users: User[];
  creatorProfiles: CreatorProfile[];
  campaigns: Campaign[];
  applications: Application[];
  deliverables: Deliverable[];
  messages: Message[];
  escrows: Escrow[];
  payouts: Payout[];
}
