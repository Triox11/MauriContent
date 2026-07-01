"use client";

import Link from "next/link";
import { useState } from "react";
import { CATEGORIES, creators } from "@/lib/data";
import Avatar from "@/components/Avatar";

const me = creators[0]; // Ahmed El Mokhtar

export default function CreatorProfileEditPage() {
  const [categories, setCategories] = useState<string[]>(me.categories);
  const [saved, setSaved] = useState(false);

  const toggleCategory = (c: string) =>
    setCategories((cur) => (cur.includes(c) ? cur.filter((x) => x !== c) : [...cur, c]));

  const save = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="space-y-6 animate-fade-up">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white">Creator profile</h1>
          <p className="mt-1 text-sm text-slate-400">This is what businesses see when you apply.</p>
        </div>
        <Link href={`/creators/${me.id}`} className="btn-secondary">View public profile →</Link>
      </div>

      <form onSubmit={save} className="grid gap-6 lg:grid-cols-[1fr_320px]">
        <div className="space-y-6">
          <div className="glass space-y-4 p-6">
            <div className="flex items-center gap-4">
              <Avatar name={me.name} gradient={me.avatarGradient} size="lg" ring />
              <button type="button" className="btn-secondary text-xs">Change photo</button>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="label">Name</label>
                <input className="input" defaultValue={me.name} />
              </div>
              <div>
                <label className="label">Username</label>
                <input className="input" defaultValue={me.username} />
              </div>
              <div>
                <label className="label">Location</label>
                <input className="input" defaultValue={me.location} />
              </div>
              <div>
                <label className="label">Languages</label>
                <input className="input" defaultValue={me.languages.join(", ")} />
              </div>
            </div>
            <div>
              <label className="label">Bio</label>
              <textarea rows={3} className="input" defaultValue={me.bio} />
            </div>
            <div>
              <label className="label">Categories</label>
              <div className="flex flex-wrap gap-2">
                {CATEGORIES.map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => toggleCategory(c)}
                    className={`badge border transition-all ${
                      categories.includes(c)
                        ? "border-emerald-400/50 bg-emerald-500/15 text-emerald-300"
                        : "border-white/[0.1] bg-white/[0.04] text-slate-400 hover:border-white/[0.2]"
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="glass space-y-4 p-6">
            <h2 className="font-bold text-white">Social media</h2>
            {me.socials.map((s) => (
              <div key={s.platform} className="grid gap-3 sm:grid-cols-[110px_1fr_140px]">
                <input className="input" defaultValue={s.platform} disabled />
                <input className="input" defaultValue={s.handle} />
                <input className="input" type="number" defaultValue={s.followers} aria-label="Followers" />
              </div>
            ))}
            <button type="button" className="btn-ghost text-xs">+ Add another platform</button>
          </div>

          <div className="glass space-y-4 p-6">
            <h2 className="font-bold text-white">Portfolio</h2>
            {me.portfolio.map((p) => (
              <div key={p.title} className="glass-inner flex items-center justify-between gap-3 p-3.5">
                <p className="text-sm text-slate-300">{p.title}</p>
                <span className="text-xs text-emerald-400">{p.views} views</span>
              </div>
            ))}
            <button type="button" className="btn-secondary text-xs">+ Add portfolio piece</button>
          </div>
        </div>

        <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
          <div className="glass space-y-4 p-6">
            <h2 className="font-bold text-white">Rates</h2>
            <div>
              <label className="label">Minimum (MRU / video)</label>
              <input className="input" type="number" defaultValue={me.priceMin} />
            </div>
            <div>
              <label className="label">Maximum (MRU / video)</label>
              <input className="input" type="number" defaultValue={me.priceMax} />
            </div>
          </div>
          <button type="submit" className="btn-primary w-full py-3">
            <span className="relative z-10">{saved ? "✓ Saved!" : "Save changes"}</span>
          </button>
          {saved && (
            <p className="text-center text-xs text-emerald-400 animate-fade-up">Profile updated (demo — changes aren't persisted).</p>
          )}
        </aside>
      </form>
    </div>
  );
}
