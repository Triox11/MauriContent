import Link from "next/link";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { getLocale } from "@/lib/locale";
import { t } from "@/lib/i18n";
import { getCreatorApplications } from "@/lib/queries";
import { processAutoReleases } from "@/lib/service";
import CreatorApplicationCard from "@/components/CreatorApplicationCard";

export default async function CreatorApplications() {
  const user = await getCurrentUser();
  if (!user || user.role !== "creator") redirect("/login");
  await processAutoReleases();
  const locale = getLocale();
  const applications = await getCreatorApplications(user.id);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">{t(locale, "cr.apps.title")}</h1>
        <p className="mt-1 text-sm text-slate-400">{t(locale, "cr.apps.sub")}</p>
      </div>

      {applications.length === 0 ? (
        <div className="glass p-10 text-center space-y-4">
          <div className="text-4xl">🎬</div>
          <p className="text-slate-400">{t(locale, "cr.apps.none")}</p>
          <Link href="/creator" className="btn-primary inline-flex px-6">
            {t(locale, "cr.apps.browse")}
          </Link>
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
