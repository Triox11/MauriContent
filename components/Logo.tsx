import Link from "next/link";

export default function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <Link href="/" className="group flex items-center gap-2.5">
      <span className="relative flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-400 to-emerald-600 shadow-brand transition-transform duration-200 group-hover:scale-105">
        <svg viewBox="0 0 24 24" className="h-4.5 w-4.5 h-[18px] w-[18px] text-white" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 19V6l5 6 3-4 3 4 5-6v13" />
        </svg>
        <span className="absolute -inset-1 -z-10 rounded-xl bg-emerald-500/40 blur-lg opacity-0 transition-opacity group-hover:opacity-100" />
      </span>
      {!compact && (
        <span className="text-lg font-bold tracking-tight text-white">
          Mauri<span className="text-emerald-400">Creators</span>
        </span>
      )}
    </Link>
  );
}
