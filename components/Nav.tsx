import Link from "next/link";
import { getCurrentUser } from "@/lib/auth";
import { getLocale } from "@/lib/locale";
import { t } from "@/lib/i18n";
import { logOut } from "@/lib/actions";
import LanguageSwitcher from "./LanguageSwitcher";

export default async function Nav() {
  const user = await getCurrentUser();
  const locale = getLocale();

  const links: { href: string; label: string }[] = [];
  if (user?.role === "business") {
    links.push({ href: "/business", label: t(locale, "nav.myCampaigns") });
    links.push({ href: "/business/campaigns/new", label: t(locale, "nav.newCampaign") });
  } else if (user?.role === "creator") {
    links.push({ href: "/creator", label: t(locale, "nav.browse") });
    links.push({ href: "/creator/applications", label: t(locale, "nav.myWork") });
    links.push({ href: "/creator/profile", label: t(locale, "nav.profile") });
  } else if (user?.role === "admin") {
    links.push({ href: "/admin", label: t(locale, "nav.admin") });
  }

  return (
    <header className="sticky top-0 z-30">
      {/* Glass nav bar */}
      <div className="border-b border-white/[0.06] bg-black/40" style={{ backdropFilter: "blur(24px) saturate(1.4)" }}>
        <div className="mx-auto flex max-w-3xl items-center justify-between px-4 py-3 gap-3">
          {/* Wordmark */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-teal-500 to-cyan-500 shadow-lg shadow-teal-500/30 transition group-hover:shadow-teal-500/50">
              <svg viewBox="0 0 20 20" className="h-4 w-4 fill-white" xmlns="http://www.w3.org/2000/svg">
                <path d="M10 2L3 7v6l7 5 7-5V7L10 2zm0 2.5l5 3.5-5 3.5L5 8l5-3.5z"/>
              </svg>
            </div>
            <span className="font-bold tracking-tight text-white">
              Mauri<span className="gradient-text">Content</span>
            </span>
          </Link>

          {/* Nav links */}
          <nav className="flex items-center gap-0.5 text-sm flex-1 justify-center">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="rounded-xl px-3 py-1.5 font-medium text-slate-400 transition hover:bg-white/[0.06] hover:text-white"
              >
                {l.label}
              </Link>
            ))}
          </nav>

          {/* Right: lang switcher + auth */}
          <div className="flex items-center gap-2">
            <LanguageSwitcher current={locale} />
            {user ? (
              <form action={logOut}>
                <button className="btn-ghost text-xs">
                  {t(locale, "nav.logOut")}
                </button>
              </form>
            ) : (
              <>
                <Link href="/login" className="btn-ghost text-xs">
                  {t(locale, "nav.logIn")}
                </Link>
                <Link href="/signup" className="btn-primary px-4 py-2 text-xs">
                  {t(locale, "nav.signUp")}
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
