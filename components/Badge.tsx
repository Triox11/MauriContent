import type { ApplicationStatus, Platform } from "@/lib/types";

const platformStyles: Record<Platform, string> = {
  TikTok: "bg-fuchsia-500/15 text-fuchsia-300 border-fuchsia-500/25",
  Instagram: "bg-rose-500/15 text-rose-300 border-rose-500/25",
  YouTube: "bg-red-500/15 text-red-300 border-red-500/25",
  Facebook: "bg-blue-500/15 text-blue-300 border-blue-500/25",
};

export function PlatformBadge({ platform }: { platform: Platform }) {
  return (
    <span className={`badge border ${platformStyles[platform]}`}>{platform}</span>
  );
}

export function CategoryBadge({ category }: { category: string }) {
  return (
    <span className="badge border border-emerald-500/25 bg-emerald-500/10 text-emerald-300">
      {category}
    </span>
  );
}

const statusStyles: Record<ApplicationStatus, string> = {
  pending: "bg-amber-500/15 text-amber-300 border-amber-500/25",
  accepted: "bg-emerald-500/15 text-emerald-300 border-emerald-500/25",
  rejected: "bg-red-500/15 text-red-300 border-red-500/25",
};

export function StatusBadge({ status, label }: { status: ApplicationStatus; label?: string }) {
  return (
    <span className={`badge border capitalize ${statusStyles[status]}`}>
      {label ?? status}
    </span>
  );
}

export function VerifiedBadge() {
  return (
    <span className="inline-flex items-center gap-1 text-emerald-400" title="Verified">
      <svg viewBox="0 0 20 20" className="h-4 w-4" fill="currentColor">
        <path
          fillRule="evenodd"
          d="M16.4 3.9a1 1 0 01.2 1.4l-7 9a1 1 0 01-1.5.1l-4-4a1 1 0 011.4-1.4l3.2 3.2 6.3-8.1a1 1 0 011.4-.2z"
          clipRule="evenodd"
        />
        <circle cx="10" cy="10" r="9" fill="none" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    </span>
  );
}
