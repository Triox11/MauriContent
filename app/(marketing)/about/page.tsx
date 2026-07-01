import Link from "next/link";
import { stats } from "@/lib/data";
import { compact } from "@/lib/format";

export const metadata = { title: "About — MauriCreators" };

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-400">About us</p>
      <h1 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
        Building the creator economy of <span className="gradient-text">Mauritania</span>
      </h1>
      <div className="mt-8 space-y-5 leading-relaxed text-slate-300">
        <p>
          MauriCreators was born in Nouakchott from a simple observation: Mauritanian businesses
          struggle to reach young audiences, while talented local creators struggle to turn their
          influence into income. The two sides needed each other — they just had no place to meet.
        </p>
        <p>
          We built that place. MauriCreators is the first marketplace connecting Mauritanian brands
          with digital creators on TikTok, Instagram, YouTube and Facebook. Businesses post
          campaigns with clear budgets and requirements; creators apply with their real audience
          data and portfolio; payment is protected until content is delivered.
        </p>
        <p>
          Our mission is to make creator marketing accessible to every business in the country —
          from a café in Tevragh Zeina to a tour operator in Atar — and to help every creator, in
          every wilaya, build a sustainable career doing what they love.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4">
        {[
          { v: `${stats.creators}+`, l: "Creators" },
          { v: `${stats.businesses}+`, l: "Businesses" },
          { v: `${compact(stats.campaigns)}+`, l: "Campaigns run" },
          { v: `${compact(stats.paidOut)} MRU`, l: "Paid to creators" },
        ].map((s) => (
          <div key={s.l} className="glass p-6 text-center">
            <p className="text-2xl font-extrabold gradient-text">{s.v}</p>
            <p className="mt-1 text-xs uppercase tracking-widest text-slate-500">{s.l}</p>
          </div>
        ))}
      </div>

      <div className="glass-elevated mt-12 p-8 text-center">
        <h2 className="text-xl font-bold text-white">Want to be part of the story?</h2>
        <p className="mt-2 text-sm text-slate-400">We're hiring in Nouakchott and always happy to meet creators and partners.</p>
        <Link href="/contact" className="btn-primary mt-6 inline-flex">
          <span className="relative z-10">Get in touch</span>
        </Link>
      </div>
    </div>
  );
}
