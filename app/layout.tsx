import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Nav from "@/components/Nav";
import { getLocale, } from "@/lib/locale";
import { isRTL } from "@/lib/i18n";

const inter = Inter({
  subsets: ["latin", "latin-ext"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "MauriContent — créateurs & entreprises, argent protégé",
  description:
    "Connectez votre entreprise avec de vrais créateurs TikTok en Mauritanie. Votre argent est protégé par un système de séquestre jusqu'à la livraison.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const locale = getLocale();
  const rtl = isRTL(locale);

  return (
    <html lang={locale} dir={rtl ? "rtl" : "ltr"} className={inter.variable}>
      <body>
        <Nav />
        <main className="mx-auto max-w-3xl px-4 py-8">{children}</main>
        <footer className="mx-auto max-w-3xl px-4 pb-12 pt-6 text-center text-xs text-slate-600">
          MauriContent &copy; {new Date().getFullYear()} &mdash; argent protégé par séquestre
        </footer>
      </body>
    </html>
  );
}
