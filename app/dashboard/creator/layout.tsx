"use client";

import DashboardShell from "@/components/DashboardShell";
import { IconHome, IconInbox, IconMegaphone, IconUser } from "@/components/icons";
import { useI18n } from "@/lib/i18n";

export default function CreatorDashboardLayout({ children }: { children: React.ReactNode }) {
  const { t } = useI18n();
  return (
    <DashboardShell
      role="creator"
      user={{ name: "Ahmed El Mokhtar", gradient: "from-emerald-400 to-cyan-500" }}
      nav={[
        { href: "/dashboard/creator", label: t("dash.overview"), icon: <IconHome /> },
        { href: "/dashboard/creator/applications", label: t("dash.applications"), icon: <IconInbox /> },
        { href: "/dashboard/creator/profile", label: t("dash.profile"), icon: <IconUser /> },
        { href: "/campaigns", label: t("nav.campaigns"), icon: <IconMegaphone /> },
      ]}
    >
      {children}
    </DashboardShell>
  );
}
