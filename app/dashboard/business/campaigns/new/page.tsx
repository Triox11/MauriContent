"use client";

import Link from "next/link";
import { useState } from "react";
import { CATEGORIES, LOCATIONS, PLATFORMS } from "@/lib/data";

export default function NewCampaignPage() {
  const [platforms, setPlatforms] = useState<string[]>(["TikTok"]);
  const [publishing, setPublishing] = useState(false);
  const [published, setPublished] = useState(false);

  const togglePlatform = (p: string) =>
    setPlatforms((cur) => (cur.includes(p) ? cur.filter((x) => x !== p) : [...cur, p]));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setPublishing(true);
    setTimeout(() => {
      setPublishing(false);
      setPublished(true);
    }, 1000);
  };

  if (published) {
    return (
      <div className="glass-elevated mx-auto max-w-lg p-10 text-center animate-fade-up">
        <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-400">
          <svg viewBox="0 0 24 24" className="h-8 w-8" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 13l4 4L19 7" />
          </svg>
        </span>
        <h1 className="mt-5 text-2xl font-bold text-white">Campaign published! 🎉</h1>
        <p className="mt-2 text-sm text-slate-400">
          Your campaign is now live in the marketplace. Creators matching your requirements will be notified.
        </p>
        <div className="mt-7 flex justify-center gap-3">
          <Link href="/dashboard/business/campaigns" className="btn-primary">
            <span className="relative z-10">View my campaigns</span>
          </Link>
          <button onClick={() => setPublished(false)} className="btn-secondary">Create another</button>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6 animate-fade-up">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-white">Create a campaign</h1>
        <p className="mt-1 text-sm text-slate-400">
          A clear brief gets 3× more quality applications. Be specific about deliverables and deadlines.
        </p>
      </div>

      <form onSubmit={submit} className="space-y-6">
        <div className="glass space-y-4 p-6">
          <div>
            <label className="label">Campaign title</label>
            <input required className="input" placeholder='e.g. "Promote new restaurant opening"' />
          </div>
          <div>
            <label className="label">Description</label>
            <textarea
              required
              rows={5}
              className="input"
              placeholder="Describe your business, the goal of the campaign, and what content you expect creators to produce…"
            />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="label">Category</label>
              <select required className="input appearance-none">
                {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label className="label">Location</label>
              <select required className="input appearance-none">
                {LOCATIONS.map((l) => <option key={l}>{l}</option>)}
              </select>
            </div>
          </div>
          <div>
            <label className="label">Platforms</label>
            <div className="flex flex-wrap gap-2">
              {PLATFORMS.map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => togglePlatform(p)}
                  className={`badge border px-4 py-1.5 transition-all ${
                    platforms.includes(p)
                      ? "border-emerald-400/50 bg-emerald-500/15 text-emerald-300"
                      : "border-white/[0.1] bg-white/[0.04] text-slate-400 hover:border-white/[0.2]"
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="glass space-y-4 p-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="label">Total budget (MRU)</label>
              <input required type="number" min={1000} className="input" placeholder="e.g. 20000" />
            </div>
            <div>
              <label className="label">Deadline</label>
              <input required type="date" className="input" />
            </div>
            <div>
              <label className="label">Minimum followers</label>
              <input type="number" className="input" placeholder="e.g. 10000" />
            </div>
            <div>
              <label className="label">Creators needed</label>
              <input type="number" min={1} className="input" placeholder="e.g. 3" />
            </div>
          </div>
          <div>
            <label className="label">Creator requirements</label>
            <textarea
              rows={3}
              className="input"
              placeholder={"One requirement per line, e.g.\n1 TikTok video (30–60s)\nTag our account and use the campaign hashtag"}
            />
          </div>
          <div>
            <label className="label">Images</label>
            <label className="glass-inner flex cursor-pointer flex-col items-center gap-2 border-dashed p-8 text-center transition-colors hover:border-emerald-500/40">
              <svg viewBox="0 0 24 24" className="h-7 w-7 text-slate-500" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 16V4m0 0l-4 4m4-4l4 4" /><path d="M4 16v3a1 1 0 001 1h14a1 1 0 001-1v-3" />
              </svg>
              <span className="text-sm text-slate-400">Drop images here or <span className="text-emerald-400">browse</span></span>
              <span className="text-xs text-slate-600">PNG or JPG, up to 5 MB each</span>
              <input type="file" multiple accept="image/*" className="hidden" />
            </label>
          </div>
        </div>

        <div className="flex items-center justify-between gap-4">
          <p className="text-xs text-slate-500">Your campaign will be reviewed and live within minutes.</p>
          <button type="submit" disabled={publishing || platforms.length === 0} className="btn-primary px-8 py-3">
            <span className="relative z-10">{publishing ? "Publishing…" : "Publish Campaign"}</span>
          </button>
        </div>
      </form>
    </div>
  );
}
