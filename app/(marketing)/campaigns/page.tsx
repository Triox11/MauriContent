"use client";

import { useMemo, useState } from "react";
import { campaigns, CATEGORIES, LOCATIONS, PLATFORMS } from "@/lib/data";
import CampaignCard from "@/components/CampaignCard";
import EmptyState from "@/components/EmptyState";
import { useI18n } from "@/lib/i18n";

const BUDGETS = [
  { label: "Any budget", min: 0, max: Infinity },
  { label: "Under 10,000 MRU", min: 0, max: 10000 },
  { label: "10,000 – 25,000 MRU", min: 10000, max: 25000 },
  { label: "25,000+ MRU", min: 25000, max: Infinity },
];

export default function CampaignsPage() {
  const { t } = useI18n();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [platform, setPlatform] = useState("All");
  const [location, setLocation] = useState("All");
  const [budgetIdx, setBudgetIdx] = useState(0);
  const [showFilters, setShowFilters] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const b = BUDGETS[budgetIdx];
    return campaigns.filter(
      (c) =>
        c.status === "active" &&
        (category === "All" || c.category === category) &&
        (platform === "All" || c.platforms.includes(platform as any)) &&
        (location === "All" || c.location === location) &&
        c.budget >= b.min &&
        c.budget <= b.max &&
        (!q || c.title.toLowerCase().includes(q) || c.description.toLowerCase().includes(q))
    );
  }, [query, category, platform, location, budgetIdx]);

  const select = "input appearance-none py-2.5 pe-8 text-sm";

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <div className="max-w-2xl">
        <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Campaign <span className="gradient-text">marketplace</span>
        </h1>
        <p className="mt-3 text-slate-400">
          Discover paid collaborations from Mauritanian businesses. Filter by niche, platform and budget.
        </p>
      </div>

      {/* Search + filters */}
      <div className="glass mt-8 p-4">
        <div className="flex gap-3">
          <div className="relative flex-1">
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="input ps-10"
              placeholder={`${t("common.search")}…`}
            />
            <svg viewBox="0 0 24 24" className="absolute start-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <circle cx="11" cy="11" r="7" />
              <path d="M21 21l-4-4" />
            </svg>
          </div>
          <button onClick={() => setShowFilters((s) => !s)} className="btn-secondary sm:hidden">
            {t("common.filters")}
          </button>
        </div>

        <div className={`mt-3 grid gap-3 sm:grid-cols-4 ${showFilters ? "grid" : "hidden sm:grid"}`}>
          <select value={category} onChange={(e) => setCategory(e.target.value)} className={select} aria-label="Category">
            <option>All</option>
            {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
          </select>
          <select value={platform} onChange={(e) => setPlatform(e.target.value)} className={select} aria-label="Platform">
            <option>All</option>
            {PLATFORMS.map((p) => <option key={p}>{p}</option>)}
          </select>
          <select value={location} onChange={(e) => setLocation(e.target.value)} className={select} aria-label="Location">
            <option>All</option>
            {LOCATIONS.map((l) => <option key={l}>{l}</option>)}
          </select>
          <select value={budgetIdx} onChange={(e) => setBudgetIdx(Number(e.target.value))} className={select} aria-label="Budget">
            {BUDGETS.map((b, i) => <option key={b.label} value={i}>{b.label}</option>)}
          </select>
        </div>
      </div>

      <p className="mt-6 text-sm text-slate-500">
        {filtered.length} campaign{filtered.length !== 1 && "s"} found
      </p>

      {filtered.length === 0 ? (
        <div className="mt-4">
          <EmptyState
            title="No campaigns match your filters"
            description="Try broadening your search — new campaigns are posted every week."
            action={
              <button
                onClick={() => {
                  setQuery(""); setCategory("All"); setPlatform("All"); setLocation("All"); setBudgetIdx(0);
                }}
                className="btn-secondary"
              >
                Clear all filters
              </button>
            }
          />
        </div>
      ) : (
        <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((c) => (
            <CampaignCard key={c.id} campaign={c} />
          ))}
        </div>
      )}
    </div>
  );
}
