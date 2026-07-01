"use client";

import Link from "next/link";
import Logo from "./Logo";
import { useI18n } from "@/lib/i18n";

export default function SiteFooter() {
  const { t } = useI18n();

  const columns = [
    {
      title: "Platform",
      links: [
        { href: "/campaigns", label: t("nav.campaigns") },
        { href: "/creators", label: t("nav.creators") },
        { href: "/pricing", label: t("nav.pricing") },
        { href: "/signup", label: t("nav.signup") },
      ],
    },
    {
      title: "Company",
      links: [
        { href: "/about", label: t("nav.about") },
        { href: "/contact", label: "Contact" },
        { href: "/help", label: "Help Center" },
      ],
    },
    {
      title: "Legal",
      links: [
        { href: "/privacy", label: "Privacy Policy" },
        { href: "/terms", label: "Terms of Service" },
      ],
    },
  ];

  return (
    <footer className="border-t border-white/[0.06] bg-black/30">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div>
            <Logo />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-400">
              {t("footer.tagline")}
            </p>
            <p className="mt-4 text-xs text-slate-600">Nouakchott, Mauritania 🇲🇷</p>
          </div>
          {columns.map((col) => (
            <div key={col.title}>
              <h4 className="text-xs font-semibold uppercase tracking-widest text-slate-500">
                {col.title}
              </h4>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.href + l.label}>
                    <Link
                      href={l.href}
                      className="text-sm text-slate-400 transition-colors hover:text-emerald-300"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="divider mt-10" />
        <div className="flex flex-col items-center justify-between gap-3 pt-4 text-xs text-slate-600 sm:flex-row">
          <span>© {new Date().getFullYear()} MauriCreators. All rights reserved.</span>
          <span className="flex gap-4">
            <span>TikTok</span>
            <span>Instagram</span>
            <span>LinkedIn</span>
          </span>
        </div>
      </div>
    </footer>
  );
}
