"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function LoginPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => router.push("/dashboard/creator"), 800);
  };

  return (
    <div className="glass-elevated p-8 animate-fade-up">
      <h1 className="text-2xl font-bold text-white">Welcome back</h1>
      <p className="mt-1.5 text-sm text-slate-400">Log in to your MauriCreators account.</p>

      <form onSubmit={submit} className="mt-7 space-y-4">
        <div>
          <label className="label">Email</label>
          <input required type="email" className="input" placeholder="you@example.com" />
        </div>
        <div>
          <div className="flex items-center justify-between">
            <label className="label">Password</label>
            <button type="button" className="mb-1.5 text-xs text-emerald-400 hover:text-emerald-300">
              Forgot password?
            </button>
          </div>
          <input required type="password" className="input" placeholder="••••••••" />
        </div>
        <button type="submit" disabled={loading} className="btn-primary w-full py-3">
          <span className="relative z-10">{loading ? "Signing in…" : "Log in"}</span>
        </button>
      </form>

      <div className="divider mt-7" />
      <p className="pt-2 text-center text-sm text-slate-500">
        New to MauriCreators?{" "}
        <Link href="/signup" className="font-semibold text-emerald-400 hover:text-emerald-300">
          Create an account
        </Link>
      </p>
    </div>
  );
}
