import Link from "next/link";
import { redirect } from "next/navigation";
import { logIn } from "@/lib/actions";
import { getCurrentUser } from "@/lib/auth";
import { getLocale } from "@/lib/locale";
import { t } from "@/lib/i18n";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: { error?: string };
}) {
  const user = await getCurrentUser();
  if (user) redirect("/");
  const locale = getLocale();

  return (
    <div className="mx-auto max-w-sm space-y-6">
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden>
        <div className="absolute left-1/2 top-1/4 h-[400px] w-[400px] -translate-x-1/2 rounded-full opacity-15 blur-[100px]"
          style={{ background: "radial-gradient(circle, #14b8a6 0%, #6366f1 70%)" }} />
      </div>

      <div className="text-center space-y-1">
        <h1 className="text-2xl font-bold text-white">{t(locale, "auth.welcome")}</h1>
        <p className="text-sm text-slate-400">{t(locale, "auth.welcomeSub")}</p>
      </div>

      {searchParams.error && (
        <div className="glass rounded-xl border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-300">
          {t(locale, "auth.err.invalid")}
        </div>
      )}

      <form action={logIn} className="glass-elevated p-6 space-y-5">
        <div>
          <label className="label" htmlFor="email">{t(locale, "auth.email")}</label>
          <input id="email" name="email" type="email" className="input" required />
        </div>
        <div>
          <label className="label" htmlFor="password">{t(locale, "auth.password")}</label>
          <input id="password" name="password" type="password" className="input" required />
        </div>
        <button className="btn-primary w-full py-3" type="submit">
          {t(locale, "auth.loginSubmit")}
        </button>
      </form>

      <p className="text-center text-sm text-slate-500">
        {t(locale, "auth.noAccount")}{" "}
        <Link href="/signup" className="font-semibold text-teal-400 hover:text-teal-300 transition">
          {t(locale, "auth.signUp")}
        </Link>
      </p>
    </div>
  );
}
