import Link from "next/link";
import { getCurrentUser } from "@/lib/auth";
import { logOut } from "@/lib/actions";

export default async function Nav() {
  const user = await getCurrentUser();

  const links: { href: string; label: string }[] = [];
  if (user?.role === "business") {
    links.push({ href: "/business", label: "My campaigns" });
    links.push({ href: "/business/campaigns/new", label: "New campaign" });
  } else if (user?.role === "creator") {
    links.push({ href: "/creator", label: "Browse" });
    links.push({ href: "/creator/applications", label: "My work" });
    links.push({ href: "/creator/profile", label: "Profile" });
  } else if (user?.role === "admin") {
    links.push({ href: "/admin", label: "Admin" });
  }

  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-3xl items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-2 font-bold text-brand">
          <span className="text-lg">🛡️</span>
          <span>MauriContent</span>
        </Link>
        <nav className="flex items-center gap-1 text-sm">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="rounded-lg px-2.5 py-1.5 font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900"
            >
              {l.label}
            </Link>
          ))}
          {user ? (
            <form action={logOut}>
              <button className="rounded-lg px-2.5 py-1.5 font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900">
                Log out
              </button>
            </form>
          ) : (
            <>
              <Link
                href="/login"
                className="rounded-lg px-2.5 py-1.5 font-medium text-slate-600 hover:bg-slate-100"
              >
                Log in
              </Link>
              <Link href="/signup" className="btn-primary px-3 py-1.5">
                Sign up
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
