export const CURRENCY = "MRU"; // Mauritanian ouguiya

export const DEFAULT_PLATFORM_FEE_PERCENT = 10;

// 72-hour auto-release window once a creator marks their post live.
export const AUTO_RELEASE_HOURS = 72;

export interface CampaignCosting {
  creatorPayTotal: number; // payPerCreator * numCreators
  platformFee: number; // fee added ON TOP so creators get full amount
  total: number; // what the business pays up front
}

// The single source of truth for campaign money math.
// Fee is added on top of creator pay, so creators always receive their full
// promised amount.
export function costCampaign(
  payPerCreator: number,
  numCreators: number,
  feePercent: number
): CampaignCosting {
  const creatorPayTotal = Math.round(payPerCreator * numCreators);
  const platformFee = Math.round((creatorPayTotal * feePercent) / 100);
  const total = creatorPayTotal + platformFee;
  return { creatorPayTotal, platformFee, total };
}

export function formatMoney(amount: number): string {
  return `${new Intl.NumberFormat("en-US").format(Math.round(amount))} ${CURRENCY}`;
}

// Hours remaining before auto-release, given the posted timestamp.
export function hoursUntilAutoRelease(postedAtISO: string): number {
  const posted = new Date(postedAtISO).getTime();
  const deadline = posted + AUTO_RELEASE_HOURS * 60 * 60 * 1000;
  const remainingMs = deadline - Date.now();
  return remainingMs / (60 * 60 * 1000);
}

export function isPastAutoRelease(postedAtISO: string): boolean {
  return hoursUntilAutoRelease(postedAtISO) <= 0;
}
