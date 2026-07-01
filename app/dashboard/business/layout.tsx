"use client";

import DashboardShell from "@/components/DashboardShell";
import { IconBuilding, IconHome, IconInbox, IconMegaphone, IconPlus } from "@/components/icons";
import { useI18n } from "@/lib/i18n";

export default function BusinessDashboardLayout({ children }: { children: React.ReactNode }) {
  const { t } = useI18n();
  return (
    <DashboardShell
      role="business"
      user={{ name: "Mauritrition Café", gradient: "from-emerald-400 to-green-600" }}
      nav={[
        { href: "/dashboard/business", label: t("dash.overview"), icon: <IconHome /> },
        { href: "/dashboard/business/campaigns", label: t("dash.campaigns"), icon: <IconMegaphone /> },
        { href: "/dashboard/business/campaigns/new", label: t("cta.createCampaign"), icon: <IconPlus /> },
        { href: "/dashboard/business/applications", label: t("dash.applications"), icon: <IconInbox /> },
        { href: "/dashboard/business/profile", label: t("dash.profile"), icon: <IconBuilding /> },
      ]}
    >
      {children}
    </DashboardShell>
  );
}
