"use client";

import { useMemo, useState } from "react";
import { CATEGORIES, creators, LOCATIONS } from "@/lib/data";
import CreatorCard from "@/components/CreatorCard";
import EmptyState from "@/components/EmptyState";
import { useI18n } from "@/lib/i18n";

export default function CreatorsPage() {
  const { t } = useI18n();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [location, setLocation] = useState("All");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return creators.filter(
      (c) =>
        (category === "All" || c.categories.includes(category as any)) &&
        (location === "All" || c.location === location) &&
        (!q ||
          c.name.toLowerCase().includes(q) ||
          c.username.toLowerCase().includes(q) ||
          c.bio.toLowerCase().includes(q))
    );
  }, [query, category, location]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <div className="max-w-2xl">
        <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Discover <span className="gradient-text">creators</span>
        </h1>
        <p className="mt-3 text-slate-400">
          Verified Mauritanian creators across TikTok, Instagram, YouTube and Facebook.
        </p>
      </div>

      <div className="glass mt-8 grid gap-3 p-4 sm:grid-cols-[1fr_180px_180px]">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="input"
          placeholder={`${t("common.search")}…`}
        />
        <select value={category} onChange={(e) => setCategory(e.target.value)} className="input appearance-none py-2.5" aria-label="Category">
          <option>All</option>
          {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
        </select>
        <select value={location} onChange={(e) => setLocation(e.target.value)} className="input appearance-none py-2.5" aria-label="Location">
          <option>All</option>
          {LOCATIONS.map((l) => <option key={l}>{l}</option>)}
        </select>
      </div>

      {filtered.length === 0 ? (
        <div className="mt-8">
          <EmptyState
            title="No creators found"
            description="Try a different category or location."
            action={
              <button onClick={() => { setQuery(""); setCategory("All"); setLocation("All"); }} className="btn-secondary">
                Clear filters
              </button>
            }
          />
        </div>
      ) : (
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((c) => <CreatorCard key={c.id} creator={c} />)}
        </div>
      )}
    </div>
  );
}
