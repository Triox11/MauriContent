import { cookies } from "next/headers";
import { DEFAULT_LOCALE, type Locale, locales } from "./i18n";

export function getLocale(): Locale {
  const cookie = cookies().get("mc_locale")?.value;
  if (cookie && locales.includes(cookie as Locale)) return cookie as Locale;
  return DEFAULT_LOCALE;
}
