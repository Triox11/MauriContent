"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { faqs } from "@/lib/data";

const topics = [
  { icon: "🚀", title: "Getting started", desc: "Creating your account, choosing creator or business, completing your profile." },
  { icon: "📣", title: "Campaigns", desc: "Posting a campaign, writing a good brief, budgets and deadlines." },
  { icon: "✉️", title: "Applications", desc: "Applying to campaigns, proposals, accepting and rejecting creators." },
  { icon: "💸", title: "Payments", desc: "Funding, mobile money, payout timing and the 10% platform fee." },
  { icon: "✅", title: "Verification", desc: "How the verified badge works for creators and businesses." },
  { icon: "🛡️", title: "Trust & safety", desc: "Disputes, refunds, reporting problems and account security." },
];

export default function HelpPage() {
  const [q, setQ] = useState("");
  const results = useMemo(() => {
    const query = q.trim().toLowerCase();
    if (!query) return null;
    return faqs.filter((f) => (f.q + f.a).toLowerCase().includes(query));
  }, [q]);

  return (
    <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-400">Help Center</p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">How can we help?</h1>
        <div className="relative mt-8">
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            className="input py-4 ps-12 text-base"
            placeholder="Search help articles…"
          />
          <svg viewBox="0 0 24 24" className="absolute start-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-500" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <circle cx="11" cy="11" r="7" />
            <path d="M21 21l-4-4" />
          </svg>
        </div>
      </div>

      {results ? (
        <div className="mx-auto mt-10 max-w-3xl space-y-3">
          <p className="text-sm text-slate-500">{results.length} result{results.length !== 1 && "s"}</p>
          {results.map((f) => (
            <div key={f.q} className="glass p-6">
              <h3 className="font-semibold text-white">{f.q}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">{f.a}</p>
            </div>
          ))}
        </div>
      ) : (
        <>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {topics.map((tpc) => (
              <button key={tpc.title} className="glass p-6 text-start transition-all hover:-translate-y-0.5">
                <span className="text-2xl">{tpc.icon}</span>
                <h3 className="mt-3 font-bold text-white">{tpc.title}</h3>
                <p className="mt-1.5 text-sm text-slate-400">{tpc.desc}</p>
              </button>
            ))}
          </div>

          <div className="mx-auto mt-14 max-w-3xl">
            <h2 className="text-lg font-bold text-white">Popular questions</h2>
            <div className="mt-4 space-y-3">
              {faqs.slice(0, 4).map((f) => (
                <div key={f.q} className="glass p-6">
                  <h3 className="font-semibold text-white">{f.q}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">{f.a}</p>
                </div>
              ))}
            </div>
          </div>
        </>
      )}

      <div className="glass-elevated mx-auto mt-14 max-w-3xl p-8 text-center">
        <h2 className="text-lg font-bold text-white">Still stuck?</h2>
        <p className="mt-2 text-sm text-slate-400">Our support team answers within one business day.</p>
        <Link href="/contact" className="btn-primary mt-5 inline-flex">
          <span className="relative z-10">Contact support</span>
        </Link>
      </div>
    </div>
  );
}
