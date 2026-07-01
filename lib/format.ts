export function mru(amount: number): string {
  return `${amount.toLocaleString("en-US")} MRU`;
}

export function compact(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1).replace(/\.0$/, "")}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1).replace(/\.0$/, "")}K`;
  return `${n}`;
}

export function formatDate(iso: string): string {
  return new Date(iso + "T00:00:00").toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });
}

export function daysLeft(iso: string): number {
  const diff = new Date(iso + "T00:00:00").getTime() - Date.now();
  return Math.max(0, Math.ceil(diff / 86400000));
}
