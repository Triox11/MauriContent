"use client";

import Link from "next/link";
import { useState } from "react";
import { businesses, campaigns, creators, faqs, stats, testimonials } from "@/lib/data";
import { compact } from "@/lib/format";
import CampaignCard from "@/components/CampaignCard";
import CreatorCard from "@/components/CreatorCard";
import Avatar from "@/components/Avatar";
import { useI18n } from "@/lib/i18n";

function SectionTitle({ eyebrow, title, sub }: { eyebrow: string; title: string; sub?: string }) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-400">{eyebrow}</p>
      <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">{title}</h2>
      {sub && <p className="mt-4 text-slate-400">{sub}</p>}
    </div>
  );
}

export default function LandingPage() {
  const { t } = useI18n();
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const featured = campaigns.filter((c) => c.featured);
  const heroCreators = creators.slice(0, 3);

  return (
    <div className="overflow-x-clip">
      {/* ───────────── HERO ───────────── */}
      <section className="relative">
        <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[600px] bg-[radial-gradient(ellipse_60%_50%_at_50%_-10%,rgba(16,185,129,0.18),transparent)]" />
        <div className="mx-auto max-w-7xl px-4 pb-16 pt-16 sm:px-6 sm:pt-24 lg:grid lg:grid-cols-2 lg:items-center lg:gap-14">
          <div className="max-w-xl">
            <span className="badge border border-emerald-500/25 bg-emerald-500/10 text-emerald-300">
              🇲🇷 Live in Mauritania
            </span>
            <h1 className="mt-6 text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[3.4rem]">
              {t("hero.title.1")} <span className="gradient-text">{t("hero.title.2")}</span>
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-slate-400">{t("hero.subtitle")}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/campaigns" className="btn-primary px-7 py-3.5 text-base">
                <span className="relative z-10">{t("cta.findCampaigns")}</span>
              </Link>
              <Link href="/signup?type=business" className="btn-secondary px-7 py-3.5 text-base">
                {t("cta.createCampaign")}
              </Link>
            </div>

            {/* stats */}
            <div className="mt-12 grid grid-cols-2 gap-6 sm:grid-cols-4">
              {[
                { v: `${stats.creators}+`, l: "Creators" },
                { v: `${stats.businesses}+`, l: "Businesses" },
                { v: `${compact(stats.campaigns)}+`, l: "Campaigns" },
                { v: `${compact(stats.paidOut)} MRU`, l: "Paid out" },
              ].map((s) => (
                <div key={s.l}>
                  <p className="text-2xl font-bold text-white">{s.v}</p>
                  <p className="mt-1 text-xs uppercase tracking-widest text-slate-500">{s.l}</p>
                </div>
              ))}
            </div>
          </div>

          {/* hero visual: floating creator cards */}
          <div className="relative mt-14 hidden lg:mt-0 lg:block">
            <div className="absolute -inset-8 -z-10 rounded-full bg-emerald-500/10 blur-3xl" />
            <div className="space-y-4">
              {heroCreators.map((c, i) => (
                <div
                  key={c.id}
                  className={`glass-elevated flex items-center gap-4 p-4 animate-float ${
                    i === 1 ? "translate-x-10" : i === 2 ? "translate-x-3" : ""
                  }`}
                  style={{ animationDelay: `${i * 1.4}s` }}
                >
                  <Avatar name={c.name} gradient={c.avatarGradient} size="md" ring />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-bold text-white">{c.name}</p>
                    <p className="text-xs text-slate-500">
                      {c.categories[0]} · {c.location}
                    </p>
                  </div>
                  <div className="text-end">
                    <p className="text-sm font-bold text-emerald-400">
                      {compact(c.socials[0].followers)}
                    </p>
                    <p className="text-[10px] uppercase text-slate-500">{c.socials[0].platform}</p>
                  </div>
                </div>
              ))}
              <div className="glass flex items-center justify-between p-4 translate-x-6">
                <p className="text-sm text-slate-300">
                  ✨ <span className="font-semibold text-white">12 new campaigns</span> this week
                </p>
                <Link href="/campaigns" className="text-xs font-semibold text-emerald-400 hover:text-emerald-300">
                  Browse →
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* business logos */}
        <div className="border-y border-white/[0.05] bg-white/[0.015] py-8">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <p className="text-center text-xs font-semibold uppercase tracking-[0.25em] text-slate-600">
              Trusted by Mauritanian businesses
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
              {businesses.map((b) => (
                <span key={b.id} className="flex items-center gap-2 text-sm font-semibold text-slate-500 transition-colors hover:text-slate-300">
                  <Avatar name={b.name} gradient={b.logoGradient} size="sm" />
                  {b.name}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ───────────── HOW IT WORKS ───────────── */}
      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6">
        <SectionTitle
          eyebrow={t("section.howItWorks")}
          title="From campaign to content in three steps"
          sub="No agencies, no endless DMs. A direct marketplace between brands and creators."
        />
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {[
            {
              n: "01",
              title: "Post or discover a campaign",
              desc: "Businesses publish a brief with budget, platforms and requirements. Creators browse and filter campaigns that match their niche.",
            },
            {
              n: "02",
              title: "Apply and match",
              desc: "Creators pitch with a message, price and portfolio. Businesses compare real follower counts, engagement and ratings, then pick their match.",
            },
            {
              n: "03",
              title: "Create, deliver, get paid",
              desc: "Content goes live, the business confirms delivery, and payment is released in MRU via bank or mobile money within 48 hours.",
            },
          ].map((s) => (
            <div key={s.n} className="glass relative p-7">
              <span className="gradient-text text-4xl font-extrabold">{s.n}</span>
              <h3 className="mt-4 text-lg font-bold text-white">{s.title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-400">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ───────────── FOR CREATORS / BUSINESSES ───────────── */}
      <section className="mx-auto max-w-7xl px-4 pb-24 sm:px-6">
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="glass-elevated p-8 sm:p-10">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-400">
              {t("section.forCreators")}
            </p>
            <h3 className="mt-3 text-2xl font-bold text-white">Turn your audience into income</h3>
            <ul className="mt-6 space-y-3.5">
              {[
                "Discover paid campaigns from real Mauritanian brands",
                "Set your own rates — you negotiate every deal",
                "Get paid reliably in MRU after every delivery",
                "Build a public profile with verified stats and reviews",
              ].map((f) => (
                <li key={f} className="flex items-start gap-3 text-sm text-slate-300">
                  <span className="mt-0.5 text-emerald-400">✓</span> {f}
                </li>
              ))}
            </ul>
            <Link href="/signup?type=creator" className="btn-primary mt-8">
              <span className="relative z-10">Join as a creator</span>
            </Link>
          </div>

          <div className="glass-elevated p-8 sm:p-10">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-400">
              {t("section.forBusinesses")}
            </p>
            <h3 className="mt-3 text-2xl font-bold text-white">Marketing that actually converts</h3>
            <ul className="mt-6 space-y-3.5">
              {[
                "Launch a campaign in minutes, receive applications in hours",
                "Vetted creators with real audience data — no fake followers",
                "Pay only for delivered content, protected until delivery",
                "Track applications, collaborations and performance in one dashboard",
              ].map((f) => (
                <li key={f} className="flex items-start gap-3 text-sm text-slate-300">
                  <span className="mt-0.5 text-emerald-400">✓</span> {f}
                </li>
              ))}
            </ul>
            <Link href="/signup?type=business" className="btn-secondary mt-8">
              Join as a business
            </Link>
          </div>
        </div>
      </section>

      {/* ───────────── FEATURED CAMPAIGNS ───────────── */}
      <section className="mx-auto max-w-7xl px-4 pb-24 sm:px-6">
        <SectionTitle
          eyebrow={t("section.featured")}
          title="Campaigns hiring creators right now"
        />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((c) => (
            <CampaignCard key={c.id} campaign={c} />
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link href="/campaigns" className="btn-secondary">
            Browse all campaigns →
          </Link>
        </div>
      </section>

      {/* ───────────── TOP CREATORS ───────────── */}
      <section className="mx-auto max-w-7xl px-4 pb-24 sm:px-6">
        <SectionTitle eyebrow={t("nav.creators")} title="Meet Mauritania's top creators" />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {creators.slice(0, 3).map((c) => (
            <CreatorCard key={c.id} creator={c} />
          ))}
        </div>
      </section>

      {/* ───────────── SUCCESS STORIES ───────────── */}
      <section className="border-y border-white/[0.05] bg-white/[0.015] py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionTitle eyebrow={t("section.stories")} title="Loved by brands and creators" />
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {testimonials.map((tm) => (
              <figure key={tm.name} className="glass flex flex-col p-7">
                <p className="text-emerald-400">★★★★★</p>
                <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-slate-300">
                  “{tm.quote}”
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3">
                  <Avatar name={tm.name} gradient={tm.gradient} size="sm" />
                  <div>
                    <p className="text-sm font-semibold text-white">{tm.name}</p>
                    <p className="text-xs text-slate-500">{tm.role}</p>
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────── PRICING TEASER ───────────── */}
      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6">
        <SectionTitle
          eyebrow={t("section.pricing")}
          title="Start free. Upgrade when you grow."
          sub="Free for every creator and business to get started — Pro unlocks the tools power users need."
        />
        <div className="mx-auto mt-12 grid max-w-3xl gap-5 sm:grid-cols-2">
          <div className="glass p-8">
            <h3 className="text-lg font-bold text-white">Free</h3>
            <p className="mt-2 text-3xl font-extrabold text-white">0 <span className="text-base font-medium text-slate-500">MRU</span></p>
            <p className="mt-3 text-sm text-slate-400">Profiles, applications and 1 active campaign. Everything you need to start.</p>
          </div>
          <div className="glass-elevated relative p-8">
            <span className="badge absolute -top-3 start-6 border border-emerald-400/40 bg-emerald-500/20 text-emerald-300">Most popular</span>
            <h3 className="text-lg font-bold text-white">Pro</h3>
            <p className="mt-2 text-3xl font-extrabold gradient-text">from 500 <span className="text-base font-medium text-slate-500">MRU/mo</span></p>
            <p className="mt-3 text-sm text-slate-400">Unlimited applications & campaigns, verified badge, analytics and featured placement.</p>
          </div>
        </div>
        <div className="mt-8 text-center">
          <Link href="/pricing" className="text-sm font-semibold text-emerald-400 hover:text-emerald-300">
            See full pricing →
          </Link>
        </div>
      </section>

      {/* ───────────── FAQ ───────────── */}
      <section className="mx-auto max-w-3xl px-4 pb-24 sm:px-6">
        <SectionTitle eyebrow="FAQ" title={t("section.faq")} />
        <div className="mt-10 space-y-3">
          {faqs.map((f, i) => (
            <div key={f.q} className="glass overflow-hidden">
              <button
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
                className="flex w-full items-center justify-between gap-4 px-6 py-4 text-start"
              >
                <span className="text-sm font-semibold text-white">{f.q}</span>
                <span className={`text-emerald-400 transition-transform duration-200 ${openFaq === i ? "rotate-45" : ""}`}>+</span>
              </button>
              {openFaq === i && (
                <p className="px-6 pb-5 text-sm leading-relaxed text-slate-400 animate-fade-up">{f.a}</p>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* ───────────── FINAL CTA ───────────── */}
      <section className="mx-auto max-w-7xl px-4 pb-24 sm:px-6">
        <div className="glass-elevated relative overflow-hidden p-10 text-center sm:p-16">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_50%_80%_at_50%_120%,rgba(16,185,129,0.2),transparent)]" />
          <h2 className="relative text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Ready to grow with <span className="gradient-text">MauriCreators</span>?
          </h2>
          <p className="relative mx-auto mt-4 max-w-xl text-slate-400">
            Join hundreds of Mauritanian creators and businesses already collaborating on the platform.
          </p>
          <div className="relative mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link href="/signup?type=creator" className="btn-primary px-7 py-3.5">
              <span className="relative z-10">{t("cta.findCampaigns")}</span>
            </Link>
            <Link href="/signup?type=business" className="btn-secondary px-7 py-3.5">
              {t("cta.createCampaign")}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
