import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { getLocale } from "@/lib/locale";
import { t } from "@/lib/i18n";
import CampaignForm from "@/components/CampaignForm";

export default async function NewCampaignPage() {
  const user = await getCurrentUser();
  if (!user || user.role !== "business") redirect("/login");
  const locale = getLocale();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">{t(locale, "camp.new.title")}</h1>
        <p className="mt-1 text-sm text-slate-400">{t(locale, "camp.new.sub")}</p>
      </div>
      <CampaignForm
        texts={{
          titleLabel: t(locale, "camp.title"),
          titlePh: t(locale, "camp.titlePh"),
          nicheLabel: t(locale, "camp.niche"),
          nichePh: t(locale, "camp.nichePh"),
          briefLabel: t(locale, "camp.brief"),
          briefPh: t(locale, "camp.briefPh"),
          numCreators: t(locale, "camp.numCreators"),
          videosEach: t(locale, "camp.videosEach"),
          pay: t(locale, "camp.pay"),
          payHelp: t(locale, "camp.payHelp"),
          creatorsLabel: t(locale, "camp.creatorsLabel"),
          platformFee: t(locale, "camp.platformFee"),
          youPay: t(locale, "camp.youPay"),
          continue: t(locale, "camp.continue"),
        }}
      />
    </div>
  );
}
