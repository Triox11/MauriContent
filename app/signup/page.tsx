import Link from "next/link";
import { redirect } from "next/navigation";
import { signUp } from "@/lib/actions";
import { getCurrentUser } from "@/lib/auth";

const errors: Record<string, string> = {
  role: "Please choose whether you're a business or a creator.",
  missing: "Please fill in your name, email and password.",
  exists: "An account with that email already exists.",
};

export default async function SignupPage({
  searchParams,
}: {
  searchParams: { role?: string; error?: string };
}) {
  const user = await getCurrentUser();
  if (user) redirect("/");

  const defaultRole =
    searchParams.role === "creator" ? "creator" : "business";
  const error = searchParams.error ? errors[searchParams.error] : null;

  return (
    <div className="mx-auto max-w-sm space-y-5">
      <div className="text-center">
        <h1 className="text-2xl font-bold">Create your account</h1>
        <p className="mt-1 text-sm text-slate-600">
          It takes a minute. No card needed to sign up.
        </p>
      </div>

      {error && (
        <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">
          {error}
        </p>
      )}

      <form action={signUp} className="card space-y-4">
        <div>
          <label className="label">I am a…</label>
          <div className="grid grid-cols-2 gap-2">
            <label className="flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-slate-300 px-3 py-2.5 text-sm font-medium has-[:checked]:border-brand has-[:checked]:bg-brand/5">
              <input
                type="radio"
                name="role"
                value="business"
                defaultChecked={defaultRole === "business"}
              />
              Business
            </label>
            <label className="flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-slate-300 px-3 py-2.5 text-sm font-medium has-[:checked]:border-brand has-[:checked]:bg-brand/5">
              <input
                type="radio"
                name="role"
                value="creator"
                defaultChecked={defaultRole === "creator"}
              />
              Creator
            </label>
          </div>
        </div>

        <div>
          <label className="label" htmlFor="name">
            Name or business name
          </label>
          <input id="name" name="name" className="input" required />
        </div>
        <div>
          <label className="label" htmlFor="phone">
            Phone (WhatsApp / Bankily)
          </label>
          <input id="phone" name="phone" className="input" placeholder="+222 ..." />
        </div>
        <div>
          <label className="label" htmlFor="email">
            Email
          </label>
          <input id="email" name="email" type="email" className="input" required />
        </div>
        <div>
          <label className="label" htmlFor="password">
            Password
          </label>
          <input
            id="password"
            name="password"
            type="password"
            className="input"
            required
          />
        </div>

        <button className="btn-primary w-full" type="submit">
          Create account
        </button>
      </form>

      <p className="text-center text-sm text-slate-600">
        Already have an account?{" "}
        <Link href="/login" className="font-semibold text-brand">
          Log in
        </Link>
      </p>
    </div>
  );
}
