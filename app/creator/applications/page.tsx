import Link from "next/link";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { getCreatorApplications } from "@/lib/queries";
import { processAutoReleases } from "@/lib/service";
import CreatorApplicationCard from "@/components/CreatorApplicationCard";

export default async function CreatorApplications() {
  const user = await getCurrentUser();
  if (!user || user.role !== "creator") redirect("/login");

  await processAutoReleases();

  const applications = await getCreatorApplications(user.id);

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-bold">My work</h1>
        <p className="mt-1 text-sm text-slate-600">
          Your applications and where each one stands.
        </p>
      </div>

      {applications.length === 0 ? (
        <div className="card text-center text-sm text-slate-600">
          You haven't applied to anything yet.
          <div className="mt-3">
            <Link href="/creator" className="btn-primary">
              Browse campaigns
            </Link>
          </div>
        </div>
      ) : (
        <div className="space-y-3">
          {applications.map((view) => (
            <CreatorApplicationCard
              key={view.application.id}
              view={view}
              creatorId={user.id}
            />
          ))}
        </div>
      )}
    </div>
  );
}
