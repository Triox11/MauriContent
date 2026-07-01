"use client";

import Link from "next/link";
import { useState } from "react";

type Audience = "creators" | "businesses";

const plans = {
  creators: [
    {
      name: "Free",
      price: "0 MRU",
      period: "forever",
      desc: "Everything you need to land your first campaigns.",
      features: [
        "Create a public creator profile",
        "Apply to campaigns",
        "Up to 5 applications per month",
        "Standard support",
      ],
      cta: "Start free",
      href: "/signup?type=creator",
      highlight: false,
    },
    {
      name: "Creator Pro",
      price: "500 MRU",
      period: "per month",
      desc: "For creators serious about growing their income.",
      features: [
        "Unlimited applications",
        "Verified badge after review",
        "Profile boost in search results",
        "Early access to featured campaigns",
        "Priority support",
      ],
      cta: "Go Pro",
      href: "/signup?type=creator",
      highlight: true,
    },
  ],
  businesses: [
    {
      name: "Free",
      price: "0 MRU",
      period: "forever",
      desc: "Test the platform with your first campaign.",
      features: [
        "Business profile",
        "1 active campaign at a time",
        "Basic application management",
        "Standard support",
      ],
      cta: "Start free",
      href: "/signup?type=business",
      highlight: false,
    },
    {
      name: "Business Pro",
      price: "2,500 MRU",
      period: "per month",
      desc: "For brands running always-on creator marketing.",
      features: [
        "Unlimited active campaigns",
        "Advanced creator filters & search",
        "Featured campaign placement",
        "Campaign analytics dashboard",
        "Dedicated account support",
      ],
      cta: "Go Pro",
      href: "/signup?type=business",
      highlight: true,
    },
  ],
};

export default function PricingPage() {
  const [audience, setAudience] = useState<Audience>("creators");

  return (
    <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-400">Pricing</p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Simple pricing, built for <span className="gradient-text">Mauritania</span>
        </h1>
        <p className="mt-4 text-slate-400">
          Start free. Upgrade to Pro when you're ready to scale. No commissions hidden in the fine print — 10% platform fee on completed campaigns only.
        </p>
      </div>

      {/* Toggle */}
      <div className="mt-10 flex justify-center">
        <div className="glass-inner inline-flex p-1">
          {(["creators", "businesses"] as Audience[]).map((a) => (
            <button
              key={a}
              onClick={() => setAudience(a)}
              className={`rounded-lg px-6 py-2 text-sm font-semibold capitalize transition-all ${
                audience === a ? "bg-emerald-500/20 text-emerald-300 shadow-brand" : "text-slate-400 hover:text-white"
              }`}
            >
              For {a}
            </button>
          ))}
        </div>
      </div>

      <div className="mx-auto mt-10 grid max-w-3xl gap-6 sm:grid-cols-2">
        {plans[audience].map((p) => (
          <div
            key={p.name}
            className={`relative flex flex-col p-8 ${p.highlight ? "glass-elevated" : "glass"}`}
          >
            {p.highlight && (
              <span className="badge absolute -top-3 start-6 border border-emerald-400/40 bg-emerald-500/20 text-emerald-300">
                Most popular
              </span>
            )}
            <h2 className="text-lg font-bold text-white">{p.name}</h2>
            <p className="mt-3">
              <span className={`text-4xl font-extrabold ${p.highlight ? "gradient-text" : "text-white"}`}>{p.price}</span>
              <span className="ms-2 text-sm text-slate-500">{p.period}</span>
            </p>
            <p className="mt-3 text-sm text-slate-400">{p.desc}</p>
            <ul className="mt-6 flex-1 space-y-3">
              {p.features.map((f) => (
                <li key={f} className="flex items-start gap-3 text-sm text-slate-300">
                  <span className="mt-0.5 text-emerald-400">✓</span> {f}
                </li>
              ))}
            </ul>
            <Link href={p.href} className={`${p.highlight ? "btn-primary" : "btn-secondary"} mt-8 w-full py-3`}>
              <span className="relative z-10">{p.cta}</span>
            </Link>
          </div>
        ))}
      </div>

      <p className="mt-10 text-center text-sm text-slate-500">
        Pay by Bankily, Masrvi, Sedad or bank transfer. Cancel anytime. Questions?{" "}
        <Link href="/contact" className="text-emerald-400 hover:text-emerald-300">Talk to us</Link>.
      </p>
    </div>
  );
}
