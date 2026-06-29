import { getLocale } from "@/lib/locale";
import { t } from "@/lib/i18n";
import type { ApplicationStatus, CampaignStatus } from "@/lib/types";

const campaignColor: Record<CampaignStatus, string> = {
  draft: "bg-white/[0.06] text-slate-400 border border-white/[0.08]",
  funded: "bg-teal-500/15 text-teal-300 border border-teal-500/20",
  in_progress: "bg-blue-500/15 text-blue-300 border border-blue-500/20",
  completed: "bg-white/[0.08] text-slate-300 border border-white/[0.10]",
  cancelled: "bg-red-500/15 text-red-300 border border-red-500/20",
};

const applicationColor: Record<ApplicationStatus, string> = {
  applied: "bg-white/[0.06] text-slate-400 border border-white/[0.08]",
  accepted: "bg-blue-500/15 text-blue-300 border border-blue-500/20",
  rejected: "bg-red-500/15 text-red-400 border border-red-500/20",
  draft_submitted: "bg-amber-500/15 text-amber-300 border border-amber-500/20",
  revision_requested: "bg-orange-500/15 text-orange-300 border border-orange-500/20",
  approved: "bg-teal-500/15 text-teal-300 border border-teal-500/20",
  posted: "bg-indigo-500/15 text-indigo-300 border border-indigo-500/20",
  paid: "bg-emerald-500/15 text-emerald-300 border border-emerald-500/20",
};

export async function CampaignBadge({ status }: { status: CampaignStatus }) {
  const locale = getLocale();
  return (
    <span className={`badge ${campaignColor[status]}`}>
      {t(locale, `s.${status}` as Parameters<typeof t>[1])}
    </span>
  );
}

export async function ApplicationBadge({ status }: { status: ApplicationStatus }) {
  const locale = getLocale();
  return (
    <span className={`badge ${applicationColor[status]}`}>
      {t(locale, `s.${status}` as Parameters<typeof t>[1])}
    </span>
  );
}
