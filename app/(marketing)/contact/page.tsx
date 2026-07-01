"use client";

import { useState } from "react";

export default function ContactPage() {
  const [sent, setSent] = useState(false);

  return (
    <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6">
      <div className="grid gap-10 lg:grid-cols-[1fr_380px]">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-400">Contact</p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">Talk to our team</h1>
          <p className="mt-4 max-w-lg text-slate-400">
            Questions about campaigns, payments or partnerships? Send us a message and we'll get back to you within one business day.
          </p>

          {sent ? (
            <div className="glass-elevated mt-8 p-8 text-center animate-fade-up">
              <p className="text-3xl">📬</p>
              <h2 className="mt-3 text-lg font-bold text-white">Message sent!</h2>
              <p className="mt-2 text-sm text-slate-400">Thanks for reaching out — we'll reply to your email shortly.</p>
              <button onClick={() => setSent(false)} className="btn-secondary mt-6">Send another</button>
            </div>
          ) : (
            <form
              onSubmit={(e) => { e.preventDefault(); setSent(true); }}
              className="glass mt-8 space-y-4 p-7"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="label">Name</label>
                  <input required className="input" placeholder="Your name" />
                </div>
                <div>
                  <label className="label">Email</label>
                  <input required type="email" className="input" placeholder="you@example.com" />
                </div>
              </div>
              <div>
                <label className="label">Subject</label>
                <select className="input appearance-none">
                  <option>General question</option>
                  <option>Campaign support</option>
                  <option>Payments</option>
                  <option>Partnership</option>
                  <option>Press</option>
                </select>
              </div>
              <div>
                <label className="label">Message</label>
                <textarea required rows={5} className="input" placeholder="How can we help?" />
              </div>
              <button type="submit" className="btn-primary">
                <span className="relative z-10">Send message</span>
              </button>
            </form>
          )}
        </div>

        <aside className="space-y-4 lg:pt-24">
          {[
            { t: "Office", d: "Tevragh Zeina, Nouakchott, Mauritania" },
            { t: "Email", d: "hello@mauricreators.mr" },
            { t: "WhatsApp", d: "+222 36 00 00 00" },
            { t: "Hours", d: "Sunday – Thursday, 9:00 – 18:00 GMT" },
          ].map((c) => (
            <div key={c.t} className="glass p-5">
              <p className="text-xs font-semibold uppercase tracking-widest text-slate-500">{c.t}</p>
              <p className="mt-1.5 text-sm font-medium text-white">{c.d}</p>
            </div>
          ))}
        </aside>
      </div>
    </div>
  );
}
