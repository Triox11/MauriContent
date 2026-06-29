import Link from "next/link";
import { getCurrentUser } from "@/lib/auth";
import { getLocale } from "@/lib/locale";
import { t } from "@/lib/i18n";

export default async function LandingPage() {
  const user = await getCurrentUser();
  const locale = getLocale();

  const dashboardHref =
    user?.role === "business"
      ? "/business"
      : user?.role === "creator"
      ? "/creator"
      : user?.role === "admin"
      ? "/admin"
      : null;

  return (
    <div className="space-y-12">
      {/* Hero */}
      <section className="relative py-10 text-center">
        {/* Decorative orb */}
        <div
          className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
          aria-hidden
        >
          <div className="absolute left-1/2 top-0 h-[500px] w-[600px] -translate-x-1/2 -translate-y-1/4 rounded-full opacity-20 blur-[120px]"
            style={{ background: "radial-gradient(circle, #14b8a6 0%, #6366f1 60%, transparent 80%)" }}
          />
        </div>

        <div className="animate-fade-up space-y-6">
          {/* Eyebrow */}
          <div className="inline-flex items-center gap-2 rounded-full border border-teal-500/20 bg-teal-500/10 px-4 py-1.5 text-xs font-semibold text-teal-300">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-teal-400 animate-glow-pulse" />
            Mauritanie · TikTok · Bankily
          </div>

          <h1 className="mx-auto max-w-2xl text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl leading-[1.05]">
            {t(locale, "landing.hero1")}
            <br />
            <span className="gradient-text">{t(locale, "landing.hero2")}</span>
          </h1>

          <p className="mx-auto max-w-lg text-base text-slate-400 leading-relaxed">
            {t(locale, "landing.sub")}
          </p>

          {dashboardHref ? (
            <Link href={dashboardHref} className="btn-primary inline-flex px-8 py-3 text-sm">
              {t(locale, "landing.cta.dashboard")}
            </Link>
          ) : (
            <div className="flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
              <Link
                href="/signup?role=business"
                className="btn-primary w-full sm:w-auto px-8 py-3 text-sm"
              >
                {t(locale, "landing.cta.business")}
              </Link>
              <Link
                href="/signup?role=creator"
                className="btn-secondary w-full sm:w-auto px-8 py-3 text-sm"
              >
                {t(locale, "landing.cta.creator")}
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* Feature cards */}
      <section className="grid gap-4 sm:grid-cols-3">
        {(
          [
            { icon: "💰", title: t(locale, "landing.f1.title"), body: t(locale, "landing.f1.body") },
            { icon: "🎬", title: t(locale, "landing.f2.title"), body: t(locale, "landing.f2.body") },
            { icon: "✅", title: t(locale, "landing.f3.title"), body: t(locale, "landing.f3.body") },
          ] as const
        ).map(({ icon, title, body }) => (
          <div
            key={title}
            className="glass p-6 space-y-3 transition-all duration-300 hover:-translate-y-1"
          >
            <div className="text-3xl">{icon}</div>
            <h3 className="font-semibold text-white">{title}</h3>
            <p className="text-sm text-slate-400 leading-relaxed">{body}</p>
          </div>
        ))}
      </section>

      {/* How it works */}
      <section className="glass-elevated p-8 space-y-6">
        <h2 className="text-lg font-bold text-white">{t(locale, "landing.how.title")}</h2>
        <ol className="space-y-4">
          {(["1", "2", "3", "4"] as const).map((n) => (
            <li key={n} className="flex gap-4">
              <div className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-teal-500 to-cyan-500 text-xs font-bold text-white shadow shadow-teal-500/30">
                {n}
              </div>
              <p className="text-sm text-slate-300 leading-relaxed pt-0.5">
                {t(locale, `landing.how.${n}` as Parameters<typeof t>[1])}
              </p>
            </li>
          ))}
        </ol>
      </section>

      {/* Trust strip */}
      <div className="flex flex-wrap items-center justify-center gap-6 text-xs text-slate-500">
        <span className="flex items-center gap-1.5"><span className="text-teal-400">🔒</span> Séquestre garanti</span>
        <span className="flex items-center gap-1.5"><span className="text-teal-400">⚡</span> Bankily · Bamis · Sedad</span>
        <span className="flex items-center gap-1.5"><span className="text-teal-400">📱</span> Mobile-first</span>
        <span className="flex items-center gap-1.5"><span className="text-teal-400">🇲🇷</span> 100 % Mauritanie</span>
      </div>
    </div>
  );
}
