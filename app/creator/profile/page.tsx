import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { getLocale } from "@/lib/locale";
import { t } from "@/lib/i18n";
import { getCreatorProfile } from "@/lib/queries";
import { saveCreatorProfile } from "@/lib/actions";

export default async function CreatorProfilePage({
  searchParams,
}: {
  searchParams: { saved?: string };
}) {
  const user = await getCurrentUser();
  if (!user || user.role !== "creator") redirect("/login");
  const locale = getLocale();
  const profile = await getCreatorProfile(user.id);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">{t(locale, "cr.profile.title")}</h1>
        <p className="mt-1 text-sm text-slate-400">{t(locale, "cr.profile.sub")}</p>
      </div>

      {searchParams.saved && (
        <div className="glass rounded-xl border border-emerald-500/20 bg-emerald-500/[0.06] px-4 py-3 text-sm text-emerald-300">
          {t(locale, "cr.profile.saved")}
        </div>
      )}

      <form action={saveCreatorProfile} className="glass-elevated p-6 space-y-5">
        <div>
          <label className="label" htmlFor="tiktokHandle">
            {t(locale, "cr.profile.handle")}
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
              {t(locale, "cr.profile.followers")}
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
              {t(locale, "cr.profile.avgViews")}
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
            {t(locale, "cr.profile.niche")}
          </label>
          <input
            id="niche"
            name="niche"
            className="input"
            placeholder="Cuisine, Mode, Beauté…"
            defaultValue={profile?.niche ?? ""}
          />
        </div>

        <div>
          <label className="label" htmlFor="portfolioLinks">
            {t(locale, "cr.profile.portfolio")}
          </label>
          <textarea
            id="portfolioLinks"
            name="portfolioLinks"
            className="input min-h-[100px]"
            placeholder="https://tiktok.com/@you/video/..."
            defaultValue={(profile?.portfolioLinks ?? []).join("\n")}
          />
        </div>

        <p className="text-xs text-slate-600">{t(locale, "cr.profile.note")}</p>

        <button className="btn-primary w-full py-3" type="submit">
          {t(locale, "cr.profile.save")}
        </button>
      </form>
    </div>
  );
}
