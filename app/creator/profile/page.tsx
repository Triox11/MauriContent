import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { getCreatorProfile } from "@/lib/queries";
import { saveCreatorProfile } from "@/lib/actions";

export default async function CreatorProfilePage({
  searchParams,
}: {
  searchParams: { saved?: string };
}) {
  const user = await getCurrentUser();
  if (!user || user.role !== "creator") redirect("/login");

  const profile = await getCreatorProfile(user.id);

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-bold">My profile</h1>
        <p className="mt-1 text-sm text-slate-600">
          Businesses see this when you apply. Be honest — metrics are marked
          "unverified" for now.
        </p>
      </div>

      {searchParams.saved && (
        <p className="rounded-lg bg-emerald-50 px-3 py-2 text-sm text-emerald-700">
          Profile saved.
        </p>
      )}

      <form action={saveCreatorProfile} className="card space-y-4">
        <div>
          <label className="label" htmlFor="tiktokHandle">
            TikTok handle
          </label>
          <input
            id="tiktokHandle"
            name="tiktokHandle"
            className="input"
            placeholder="@yourhandle"
            defaultValue={profile?.tiktokHandle ?? ""}
          />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="label" htmlFor="followers">
              Followers
            </label>
            <input
              id="followers"
              name="followers"
              type="number"
              min={0}
              className="input"
              defaultValue={profile?.followers ?? 0}
            />
          </div>
          <div>
            <label className="label" htmlFor="avgViews">
              Average views
            </label>
            <input
              id="avgViews"
              name="avgViews"
              type="number"
              min={0}
              className="input"
              defaultValue={profile?.avgViews ?? 0}
            />
          </div>
        </div>
        <div>
          <label className="label" htmlFor="niche">
            Niche
          </label>
          <input
            id="niche"
            name="niche"
            className="input"
            placeholder="e.g. Comedy, Food, Beauty"
            defaultValue={profile?.niche ?? ""}
          />
        </div>
        <div>
          <label className="label" htmlFor="portfolioLinks">
            Portfolio links (one per line)
          </label>
          <textarea
            id="portfolioLinks"
            name="portfolioLinks"
            className="input min-h-[100px]"
            placeholder="https://tiktok.com/@you/video/..."
            defaultValue={(profile?.portfolioLinks ?? []).join("\n")}
          />
        </div>

        <p className="text-xs text-slate-500">
          Metrics are self-reported and shown as “unverified”. (HOOK: a TikTok
          metric verification API can flip the verified flag later.)
        </p>

        <button className="btn-primary w-full" type="submit">
          Save profile
        </button>
      </form>
    </div>
  );
}
