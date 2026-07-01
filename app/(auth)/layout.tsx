import Logo from "@/components/Logo";
import Link from "next/link";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative flex min-h-dvh flex-col items-center justify-center px-4 py-12">
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[500px] bg-[radial-gradient(ellipse_60%_50%_at_50%_-10%,rgba(16,185,129,0.15),transparent)]" />
      <Logo />
      <div className="mt-8 w-full max-w-md">{children}</div>
      <Link href="/" className="mt-8 text-xs text-slate-600 transition-colors hover:text-slate-400">
        ← Back to home
      </Link>
    </div>
  );
}
