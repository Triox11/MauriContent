"use client";

import { useState } from "react";
import { businesses } from "@/lib/data";
import Avatar from "@/components/Avatar";

const me = businesses[0]; // Mauritrition Café

const industries = [
  "Restaurant & Café",
  "Fashion Retail",
  "Technology & Telecom",
  "Travel & Tourism",
  "Beauty & Wellness",
  "Education",
  "Other",
];

export default function BusinessProfilePage() {
  const [saved, setSaved] = useState(false);

  const save = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="mx-auto max-w-3xl space-y-6 animate-fade-up">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-white">Business profile</h1>
        <p className="mt-1 text-sm text-slate-400">Creators see this information on your campaigns.</p>
      </div>

      <form onSubmit={save} className="space-y-6">
        <div className="glass space-y-4 p-6">
          <div className="flex items-center gap-4">
            <Avatar name={me.name} gradient={me.logoGradient} size="lg" />
            <button type="button" className="btn-secondary text-xs">Change logo</button>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="label">Company name</label>
              <input className="input" defaultValue={me.name} />
            </div>
            <div>
              <label className="label">Industry</label>
              <select className="input appearance-none" defaultValue={me.industry}>
                {industries.map((i) => <option key={i}>{i}</option>)}
              </select>
            </div>
            <div>
              <label className="label">Location</label>
              <input className="input" defaultValue={me.location} />
            </div>
            <div>
              <label className="label">Website</label>
              <input className="input" defaultValue={me.website} />
            </div>
          </div>
          <div>
            <label className="label">Description</label>
            <textarea rows={4} className="input" defaultValue={me.description} />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="label">Instagram</label>
              <input className="input" placeholder="@yourbusiness" defaultValue="@mauritrition" />
            </div>
            <div>
              <label className="label">Facebook</label>
              <input className="input" placeholder="facebook.com/…" defaultValue="fb.com/mauritrition" />
            </div>
          </div>
        </div>

        <div className="flex items-center justify-end gap-4">
          {saved && <span className="text-sm text-emerald-400 animate-fade-up">✓ Saved (demo)</span>}
          <button type="submit" className="btn-primary px-8 py-3">
            <span className="relative z-10">Save changes</span>
          </button>
        </div>
      </form>
    </div>
  );
}
