import Link from "next/link";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { getOpenCampaigns, getCreatorProfile } from "@/lib/queries";
import { formatMoney } from "@/lib/money";
import { applyToCampaign } from "@/lib/actions";
import { ActionButton } from "@/components/ActionButton";

export default async function CreatorBrowse() {
  const user = await getCurrentUser();
  if (!user || user.role !== "creator") redirect("/login");

  const profile = await getCreatorProfile(user.id);
  const profileIncomplete = !profile?.tiktokHandle;
  const campaigns = await getOpenCampaigns(user.id);

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-bold">Open campaigns</h1>
        <p className="mt-1 text-sm text-slate-600">
          Apply to the ones that fit you. Your pay is held in escrow before you
          start.
        </p>
      </div>

      {profileIncomplete && (
        <div className="rounded-lg bg-amber-50 px-3 py-3 text-sm text-amber-800">
          Complete your{" "}
          <Link href="/creator/profile" className="font-semibold underline">
            profile
          </Link>{" "}
          so businesses can see your TikTok and metrics when you apply.
        </div>
      )}

      {campaigns.length === 0 ? (
        <p className="card text-sm text-slate-500">
          No open campaigns right now. Check back soon.
        </p>
      ) : (
        <div className="space-y-3">
          {campaigns.map(({ campaign, business, applied }) => (
            <div key={campaign.id} className="card space-y-3">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h2 className="font-semibold">{campaign.title}</h2>
                  <p className="text-sm text-slate-500">
                    {campaign.niche} · by {business?.name ?? "a business"}
                  </p>
                </div>
                <div className="text-right">
                  <div className="font-bold text-brand">
                    {formatMoney(campaign.payPerCreator)}
                  </div>
                  <div className="text-xs text-slate-500">per creator</div>
                </div>
              </div>
              <p className="line-clamp-3 whitespace-pre-wrap text-sm text-slate-700">
                {campaign.brief}
              </p>
              <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-500">
                <span>{campaign.videosPerCreator} video(s)</span>
                <span>{campaign.numCreators} creators wanted</span>
              </div>
              {applied ? (
                <span className="badge bg-slate-100 text-slate-600">
                  Already applied
                </span>
              ) : (
                <ActionButton
                  action={applyToCampaign}
                  fields={{ campaignId: campaign.id }}
                  className="btn-primary w-full"
                >
                  Apply
                </ActionButton>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
