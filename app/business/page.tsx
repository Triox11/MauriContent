import Link from "next/link";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { getBusinessCampaigns } from "@/lib/queries";
import { processAutoReleases } from "@/lib/service";
import { formatMoney } from "@/lib/money";
import { CampaignBadge } from "@/components/Badge";

export default async function BusinessDashboard() {
  const user = await getCurrentUser();
  if (!user || user.role !== "business") redirect("/login");

  // Lazily run the 72h auto-release timer on dashboard load.
  await processAutoReleases();

  const campaigns = await getBusinessCampaigns(user.id);

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">My campaigns</h1>
          <p className="mt-1 text-sm text-slate-600">Hi {user.name} 👋</p>
        </div>
        <Link href="/business/campaigns/new" className="btn-primary">
          + New
        </Link>
      </div>

      {campaigns.length === 0 ? (
        <div className="card text-center text-sm text-slate-600">
          You don't have any campaigns yet.
          <div className="mt-3">
            <Link href="/business/campaigns/new" className="btn-primary">
              Create your first campaign
            </Link>
          </div>
        </div>
      ) : (
        <div className="space-y-3">
          {campaigns.map((c) => (
            <Link
              key={c.id}
              href={`/business/campaigns/${c.id}`}
              className="card block hover:ring-brand/40"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h2 className="font-semibold">{c.title}</h2>
                  <p className="text-sm text-slate-500">{c.niche}</p>
                </div>
                <CampaignBadge status={c.status} />
              </div>
              <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-500">
                <span>{c.numCreators} creators</span>
                <span>{c.videosPerCreator} video(s) each</span>
                <span>{formatMoney(c.payPerCreator)} / creator</span>
                <span className="font-medium text-slate-700">
                  Total {formatMoney(c.total)}
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
