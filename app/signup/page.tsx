import Link from "next/link";
import { redirect } from "next/navigation";
import { signUp } from "@/lib/actions";
import { getCurrentUser } from "@/lib/auth";
import { getLocale } from "@/lib/locale";
import { t } from "@/lib/i18n";

const errKeys: Record<string, string> = {
  role: "auth.err.role",
  missing: "auth.err.missing",
  exists: "auth.err.exists",
};

export default async function SignupPage({
  searchParams,
}: {
  searchParams: { role?: string; error?: string };
}) {
  const user = await getCurrentUser();
  if (user) redirect("/");
  const locale = getLocale();
  const defaultRole = searchParams.role === "creator" ? "creator" : "business";
  const errKey = searchParams.error ? errKeys[searchParams.error] : null;

  return (
    <div className="mx-auto max-w-sm space-y-6">
      {/* Decorative orb */}
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden>
        <div className="absolute left-1/2 top-1/4 h-[400px] w-[400px] -translate-x-1/2 rounded-full opacity-15 blur-[100px]"
          style={{ background: "radial-gradient(circle, #14b8a6 0%, #6366f1 70%)" }} />
      </div>

      <div className="text-center space-y-1">
        <h1 className="text-2xl font-bold text-white">{t(locale, "auth.createAccount")}</h1>
        <p className="text-sm text-slate-400">{t(locale, "auth.createSub")}</p>
      </div>

      {errKey && (
        <div className="glass rounded-xl border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-300">
          {t(locale, errKey as Parameters<typeof t>[1])}
        </div>
      )}

      <form action={signUp} className="glass-elevated p-6 space-y-5">
        {/* Role picker */}
        <div>
          <p className="label">{t(locale, "auth.iAm")}</p>
          <div className="grid grid-cols-2 gap-2.5">
            {(["business", "creator"] as const).map((role) => (
              <label
                key={role}
                className="relative flex cursor-pointer flex-col items-center gap-2 rounded-xl border border-white/[0.08] bg-white/[0.04] p-4 text-sm font-medium text-slate-300 transition has-[:checked]:border-teal-500/50 has-[:checked]:bg-teal-500/10 has-[:checked]:text-white"
              >
                <input
                  type="radio"
                  name="role"
                  value={role}
                  className="sr-only"
                  defaultChecked={defaultRole === role}
                />
                <span className="text-xl">{role === "business" ? "🏢" : "🎬"}</span>
                <span>{t(locale, `auth.${role}` as Parameters<typeof t>[1])}</span>
              </label>
            ))}
          </div>
        </div>

        <Field id="name" name="name" label={t(locale, "auth.name")} />
        <Field id="phone" name="phone" label={t(locale, "auth.phone")} placeholder="+222 ..." />
        <Field id="email" name="email" type="email" label={t(locale, "auth.email")} />
        <Field id="password" name="password" type="password" label={t(locale, "auth.password")} />

        <button className="btn-primary w-full py-3" type="submit">
          {t(locale, "auth.submit")}
        </button>
      </form>

      <p className="text-center text-sm text-slate-500">
        {t(locale, "auth.alreadyHave")}{" "}
        <Link href="/login" className="font-semibold text-teal-400 hover:text-teal-300 transition">
          {t(locale, "auth.logIn")}
        </Link>
      </p>
    </div>
  );
}

function Field({
  id,
  name,
  label,
  type = "text",
  placeholder,
}: {
  id: string;
  name: string;
  label: string;
  type?: string;
  placeholder?: string;
}) {
  return (
    <div>
      <label className="label" htmlFor={id}>{label}</label>
      <input
        id={id}
        name={name}
        type={type}
        className="input"
        placeholder={placeholder}
      />
    </div>
  );
}
