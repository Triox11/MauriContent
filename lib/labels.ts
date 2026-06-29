import type { ApplicationStatus, CampaignStatus, PayoutStatus } from "./types";

// Plain-language labels + badge colors. No jargon — built for people who do
// business on WhatsApp and Bankily.

export const campaignStatusLabel: Record<CampaignStatus, string> = {
  draft: "Draft (not paid yet)",
  funded: "Live — funded",
  in_progress: "In progress",
  completed: "Completed",
  cancelled: "Cancelled",
};

export const campaignStatusBadge: Record<CampaignStatus, string> = {
  draft: "bg-slate-100 text-slate-700",
  funded: "bg-emerald-100 text-emerald-800",
  in_progress: "bg-blue-100 text-blue-800",
  completed: "bg-slate-200 text-slate-700",
  cancelled: "bg-red-100 text-red-800",
};

export const applicationStatusLabel: Record<ApplicationStatus, string> = {
  applied: "Applied",
  accepted: "Accepted",
  rejected: "Not selected",
  draft_submitted: "Draft submitted",
  revision_requested: "Changes requested",
  approved: "Approved — post it live",
  posted: "Posted — waiting for payment",
  paid: "Paid",
};

export const applicationStatusBadge: Record<ApplicationStatus, string> = {
  applied: "bg-slate-100 text-slate-700",
  accepted: "bg-blue-100 text-blue-800",
  rejected: "bg-red-100 text-red-800",
  draft_submitted: "bg-amber-100 text-amber-800",
  revision_requested: "bg-orange-100 text-orange-800",
  approved: "bg-teal-100 text-teal-800",
  posted: "bg-indigo-100 text-indigo-800",
  paid: "bg-emerald-100 text-emerald-800",
};

export const payoutStatusBadge: Record<PayoutStatus, string> = {
  pending: "bg-amber-100 text-amber-800",
  paid: "bg-emerald-100 text-emerald-800",
};
