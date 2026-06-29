import {
  applicationStatusBadge,
  applicationStatusLabel,
  campaignStatusBadge,
  campaignStatusLabel,
} from "@/lib/labels";
import type { ApplicationStatus, CampaignStatus } from "@/lib/types";

export function CampaignBadge({ status }: { status: CampaignStatus }) {
  return (
    <span className={`badge ${campaignStatusBadge[status]}`}>
      {campaignStatusLabel[status]}
    </span>
  );
}

export function ApplicationBadge({ status }: { status: ApplicationStatus }) {
  return (
    <span className={`badge ${applicationStatusBadge[status]}`}>
      {applicationStatusLabel[status]}
    </span>
  );
}
