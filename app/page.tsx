import Link from "next/link";
import { getCurrentUser } from "@/lib/auth";

export default async function LandingPage() {
  const user = await getCurrentUser();
  const dashboardHref =
    user?.role === "business"
      ? "/business"
      : user?.role === "creator"
      ? "/creator"
      : user?.role === "admin"
      ? "/admin"
      : null;

  return (
    <div className="space-y-10">
      <section className="space-y-5 text-center">
        <h1 className="text-3xl font-extrabold leading-tight text-slate-900 sm:text-4xl">
          Get real creators.
          <br />
          <span className="text-brand">Your money is protected.</span>
        </h1>
        <p className="mx-auto max-w-md text-slate-600">
          MauriContent connects businesses in Mauritania with content creators.
          You pay upfront, we hold the money safely, and creators only get paid
          when the work is really done.
        </p>

        {dashboardHref ? (
          <Link href={dashboardHref} className="btn-primary">
            Go to my dashboard
          </Link>
        ) : (
          <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link href="/signup?role=business" className="btn-primary w-full sm:w-auto">
              I'm a business
            </Link>
            <Link href="/signup?role=creator" className="btn-secondary w-full sm:w-auto">
              I'm a creator
            </Link>
          </div>
        )}
      </section>

      <section className="grid gap-4 sm:grid-cols-3">
        <div className="card">
          <div className="text-2xl">💰</div>
          <h3 className="mt-2 font-semibold">Pay once, held safely</h3>
          <p className="mt-1 text-sm text-slate-600">
            The business funds the campaign upfront. The money sits in escrow —
            nobody can touch it until the work is done.
          </p>
        </div>
        <div className="card">
          <div className="text-2xl">🎬</div>
          <h3 className="mt-2 font-semibold">Real creators apply</h3>
          <p className="mt-1 text-sm text-slate-600">
            Pick from creators with their TikTok handle, followers and views.
            Review their videos before anything goes live.
          </p>
        </div>
        <div className="card">
          <div className="text-2xl">✅</div>
          <h3 className="mt-2 font-semibold">Creators always get paid</h3>
          <p className="mt-1 text-sm text-slate-600">
            Once the post is live, payment is released — or automatically after
            72 hours, so no creator is ever left unpaid.
          </p>
        </div>
      </section>

      <section className="card space-y-3">
        <h2 className="text-lg font-bold">How it works</h2>
        <ol className="space-y-2 text-sm text-slate-700">
          <li>
            <b>1.</b> A business posts a campaign and funds it (creator pay +
            small platform fee).
          </li>
          <li>
            <b>2.</b> Creators browse and apply with their profile.
          </li>
          <li>
            <b>3.</b> The business accepts creators, reviews drafts, and asks
            for changes if needed.
          </li>
          <li>
            <b>4.</b> The creator posts the video live and the money is
            released from escrow.
          </li>
        </ol>
      </section>
    </div>
  );
}
