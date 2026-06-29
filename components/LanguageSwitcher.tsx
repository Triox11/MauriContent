import { setLocale } from "@/lib/actions";
import type { Locale } from "@/lib/i18n";

const flags: Record<Locale, string> = {
  fr: "🇫🇷",
  ar: "🇲🇷",
  en: "🇬🇧",
};

const labels: Record<Locale, string> = {
  fr: "FR",
  ar: "ع",
  en: "EN",
};

export default function LanguageSwitcher({ current }: { current: Locale }) {
  const others = (["fr", "ar", "en"] as Locale[]).filter((l) => l !== current);
  return (
    <div className="flex items-center gap-1 rounded-xl border border-white/[0.08] bg-white/[0.04] p-1">
      {/* Active */}
      <span className="flex items-center gap-1 rounded-lg bg-white/[0.10] px-2.5 py-1 text-xs font-semibold text-white">
        {flags[current]} {labels[current]}
      </span>
      {/* Switchable */}
      {others.map((locale) => (
        <form key={locale} action={setLocale}>
          <input type="hidden" name="locale" value={locale} />
          <button
            type="submit"
            className="flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-medium text-slate-400 transition hover:bg-white/[0.06] hover:text-white"
          >
            {flags[locale]} {labels[locale]}
          </button>
        </form>
      ))}
    </div>
  );
}
