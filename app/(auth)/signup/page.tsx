"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";

type AccountType = "creator" | "business";

function SignupForm() {
  const router = useRouter();
  const params = useSearchParams();
  const initial = params.get("type") === "business" ? "business" : params.get("type") === "creator" ? "creator" : null;
  const [type, setType] = useState<AccountType | null>(initial);
  const [loading, setLoading] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!type) return;
    setLoading(true);
    setTimeout(() => router.push(type === "creator" ? "/dashboard/creator" : "/dashboard/business"), 800);
  };

  const typeCard = (value: AccountType, title: string, desc: string, emoji: string) => (
    <button
      type="button"
      onClick={() => setType(value)}
      className={`flex-1 rounded-2xl border p-4 text-start transition-all duration-200 ${
        type === value
          ? "border-emerald-400/60 bg-emerald-500/10 shadow-brand"
          : "border-white/[0.1] bg-white/[0.04] hover:border-white/[0.2]"
      }`}
    >
      <span className="text-xl">{emoji}</span>
      <p className={`mt-2 text-sm font-bold ${type === value ? "text-emerald-300" : "text-white"}`}>{title}</p>
      <p className="mt-1 text-xs leading-relaxed text-slate-400">{desc}</p>
    </button>
  );

  return (
    <div className="glass-elevated p-8 animate-fade-up">
      <h1 className="text-2xl font-bold text-white">Create your account</h1>
      <p className="mt-1.5 text-sm text-slate-400">Free to join — pick how you'll use MauriCreators.</p>

      <form onSubmit={submit} className="mt-7 space-y-5">
        <div>
          <label className="label">Account type</label>
          <div className="flex gap-3">
            {typeCard("creator", "Creator", "I make content and want paid campaigns", "🎥")}
            {typeCard("business", "Business", "I want to hire creators for my brand", "🏢")}
          </div>
        </div>
        <div>
          <label className="label">{type === "business" ? "Company name" : "Full name"}</label>
          <input required className="input" placeholder={type === "business" ? "e.g. Mauritrition Café" : "e.g. Ahmed El Mokhtar"} />
        </div>
        <div>
          <label className="label">Email</label>
          <input required type="email" className="input" placeholder="you@example.com" />
        </div>
        <div>
          <label className="label">Password</label>
          <input required type="password" minLength={8} className="input" placeholder="8+ characters" />
        </div>
        <button type="submit" disabled={!type || loading} className="btn-primary w-full py-3">
          <span className="relative z-10">
            {loading ? "Creating account…" : type ? `Sign up as ${type}` : "Choose an account type"}
          </span>
        </button>
        <p className="text-center text-xs text-slate-600">
          By signing up you agree to our <Link href="/terms" className="text-slate-400 hover:text-emerald-300">Terms</Link> and{" "}
          <Link href="/privacy" className="text-slate-400 hover:text-emerald-300">Privacy Policy</Link>.
        </p>
      </form>

      <div className="divider mt-5" />
      <p className="pt-2 text-center text-sm text-slate-500">
        Already have an account?{" "}
        <Link href="/login" className="font-semibold text-emerald-400 hover:text-emerald-300">Log in</Link>
      </p>
    </div>
  );
}

export default function SignupPage() {
  return (
    <Suspense>
      <SignupForm />
    </Suspense>
  );
}
