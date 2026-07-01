"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import Logo from "./Logo";
import Avatar from "./Avatar";
import LanguageSwitcher from "./LanguageSwitcher";

export interface NavItem {
  href: string;
  label: string;
  icon: React.ReactNode;
}

const notifications = [
  { text: "Your application to “Eid collection lookbook” was viewed", time: "2h ago", unread: true },
  { text: "New campaign matches your Food category", time: "6h ago", unread: true },
  { text: "Payment of 5,000 MRU released for “Weekend brunch”", time: "1d ago", unread: false },
];

export default function DashboardShell({
  nav,
  user,
  role,
  children,
}: {
  nav: NavItem[];
  user: { name: string; gradient: string };
  role: string;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const notifRef = useRef<HTMLDivElement>(null);

  useEffect(() => setMobileOpen(false), [pathname]);
  useEffect(() => {
    const close = (e: MouseEvent) => {
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) setNotifOpen(false);
    };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  const sidebar = (
    <div className="flex h-full flex-col">
      <div className="flex h-16 items-center px-5">
        <Logo />
      </div>
      <nav className="flex-1 space-y-1 px-3 py-4">
        {nav.map((item) => {
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-all ${
                active
                  ? "bg-emerald-500/12 bg-emerald-500/10 text-emerald-300 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]"
                  : "text-slate-400 hover:bg-white/[0.05] hover:text-white"
              }`}
            >
              <span className={active ? "text-emerald-400" : "text-slate-500"}>{item.icon}</span>
              {item.label}
            </Link>
          );
        })}
      </nav>
      <div className="border-t border-white/[0.06] p-4">
        <div className="flex items-center gap-3">
          <Avatar name={user.name} gradient={user.gradient} size="sm" />
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-white">{user.name}</p>
            <p className="text-xs capitalize text-slate-500">{role}</p>
          </div>
        </div>
        <Link href="/" className="btn-ghost mt-3 w-full justify-start text-xs">
          ← Back to site
        </Link>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-dvh">
      {/* Desktop sidebar */}
      <aside className="fixed inset-y-0 start-0 z-30 hidden w-64 border-e border-white/[0.06] bg-black/40 backdrop-blur-xl lg:block">
        {sidebar}
      </aside>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div className="absolute inset-0 bg-black/70" onClick={() => setMobileOpen(false)} />
          <aside className="absolute inset-y-0 start-0 w-72 border-e border-white/[0.08] bg-[#0a0a12] animate-fade-up">
            {sidebar}
          </aside>
        </div>
      )}

      <div className="flex min-w-0 flex-1 flex-col lg:ps-64">
        {/* Topbar */}
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between gap-3 border-b border-white/[0.06] bg-black/40 px-4 backdrop-blur-xl sm:px-6">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setMobileOpen(true)}
              className="btn-ghost p-2 lg:hidden"
              aria-label="Open menu"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            </button>
            <div className="relative hidden sm:block">
              <input
                className="input w-64 py-2 ps-9 text-xs"
                placeholder="Search campaigns, creators…"
              />
              <svg viewBox="0 0 24 24" className="absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <circle cx="11" cy="11" r="7" />
                <path d="M21 21l-4-4" />
              </svg>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <LanguageSwitcher />
            <div ref={notifRef} className="relative">
              <button
                onClick={() => setNotifOpen((o) => !o)}
                className="btn-ghost relative p-2"
                aria-label="Notifications"
              >
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 8a6 6 0 10-12 0c0 7-3 9-3 9h18s-3-2-3-9M13.7 21a2 2 0 01-3.4 0" />
                </svg>
                <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(16,185,129,0.8)]" />
              </button>
              {notifOpen && (
                <div className="glass-elevated absolute end-0 top-full z-50 mt-2 w-80 overflow-hidden p-2 animate-fade-up">
                  <p className="px-3 py-2 text-xs font-semibold uppercase tracking-widest text-slate-500">
                    Notifications
                  </p>
                  {notifications.map((n, i) => (
                    <div
                      key={i}
                      className="flex items-start gap-2.5 rounded-xl px-3 py-2.5 transition-colors hover:bg-white/[0.05]"
                    >
                      <span
                        className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${
                          n.unread ? "bg-emerald-400" : "bg-slate-700"
                        }`}
                      />
                      <div>
                        <p className="text-sm leading-snug text-slate-300">{n.text}</p>
                        <p className="mt-0.5 text-xs text-slate-600">{n.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
            <Avatar name={user.name} gradient={user.gradient} size="sm" />
          </div>
        </header>

        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6">{children}</main>
      </div>
    </div>
  );
}
