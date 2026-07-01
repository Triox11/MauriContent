"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

export type Locale = "en" | "fr" | "ar";

export const LOCALES: { code: Locale; label: string; flag: string }[] = [
  { code: "en", label: "English", flag: "🇬🇧" },
  { code: "fr", label: "Français", flag: "🇫🇷" },
  { code: "ar", label: "العربية", flag: "🇲🇷" },
];

type Dict = Record<string, string>;

const en: Dict = {
  "nav.campaigns": "Campaigns",
  "nav.creators": "Creators",
  "nav.pricing": "Pricing",
  "nav.about": "About",
  "nav.login": "Log in",
  "nav.signup": "Get started",
  "nav.dashboard": "Dashboard",
  "hero.title.1": "Connect Mauritanian brands",
  "hero.title.2": "with digital creators.",
  "hero.subtitle":
    "Businesses launch campaigns. Creators discover opportunities and collaborate.",
  "cta.findCampaigns": "Find Campaigns",
  "cta.createCampaign": "Create Campaign",
  "cta.applyNow": "Apply Now",
  "cta.viewCampaign": "View Campaign",
  "cta.viewProfile": "View Profile",
  "section.howItWorks": "How it works",
  "section.forCreators": "For creators",
  "section.forBusinesses": "For businesses",
  "section.featured": "Featured campaigns",
  "section.stories": "Success stories",
  "section.pricing": "Pricing",
  "section.faq": "Frequently asked questions",
  "common.budget": "Budget",
  "common.deadline": "Deadline",
  "common.platform": "Platform",
  "common.category": "Category",
  "common.location": "Location",
  "common.applicants": "applicants",
  "common.followers": "followers",
  "common.search": "Search",
  "common.filters": "Filters",
  "common.accept": "Accept",
  "common.reject": "Reject",
  "common.message": "Message",
  "common.pending": "Pending",
  "common.accepted": "Accepted",
  "common.rejected": "Rejected",
  "dash.overview": "Overview",
  "dash.applications": "Applications",
  "dash.profile": "Profile",
  "dash.campaigns": "My Campaigns",
  "dash.earnings": "Earnings",
  "dash.notifications": "Notifications",
  "footer.tagline": "The marketplace connecting Mauritanian brands with digital creators.",
};

const fr: Dict = {
  "nav.campaigns": "Campagnes",
  "nav.creators": "Créateurs",
  "nav.pricing": "Tarifs",
  "nav.about": "À propos",
  "nav.login": "Connexion",
  "nav.signup": "Commencer",
  "nav.dashboard": "Tableau de bord",
  "hero.title.1": "Connectez les marques mauritaniennes",
  "hero.title.2": "avec les créateurs digitaux.",
  "hero.subtitle":
    "Les entreprises lancent des campagnes. Les créateurs découvrent des opportunités et collaborent.",
  "cta.findCampaigns": "Trouver des campagnes",
  "cta.createCampaign": "Créer une campagne",
  "cta.applyNow": "Postuler",
  "cta.viewCampaign": "Voir la campagne",
  "cta.viewProfile": "Voir le profil",
  "section.howItWorks": "Comment ça marche",
  "section.forCreators": "Pour les créateurs",
  "section.forBusinesses": "Pour les entreprises",
  "section.featured": "Campagnes en vedette",
  "section.stories": "Témoignages",
  "section.pricing": "Tarifs",
  "section.faq": "Questions fréquentes",
  "common.budget": "Budget",
  "common.deadline": "Date limite",
  "common.platform": "Plateforme",
  "common.category": "Catégorie",
  "common.location": "Lieu",
  "common.applicants": "candidatures",
  "common.followers": "abonnés",
  "common.search": "Rechercher",
  "common.filters": "Filtres",
  "common.accept": "Accepter",
  "common.reject": "Refuser",
  "common.message": "Message",
  "common.pending": "En attente",
  "common.accepted": "Acceptée",
  "common.rejected": "Refusée",
  "dash.overview": "Aperçu",
  "dash.applications": "Candidatures",
  "dash.profile": "Profil",
  "dash.campaigns": "Mes campagnes",
  "dash.earnings": "Revenus",
  "dash.notifications": "Notifications",
  "footer.tagline": "La marketplace qui connecte les marques mauritaniennes aux créateurs digitaux.",
};

const ar: Dict = {
  "nav.campaigns": "الحملات",
  "nav.creators": "المبدعون",
  "nav.pricing": "الأسعار",
  "nav.about": "من نحن",
  "nav.login": "تسجيل الدخول",
  "nav.signup": "ابدأ الآن",
  "nav.dashboard": "لوحة التحكم",
  "hero.title.1": "نربط العلامات التجارية الموريتانية",
  "hero.title.2": "بصنّاع المحتوى الرقمي.",
  "hero.subtitle": "الشركات تطلق الحملات. المبدعون يكتشفون الفرص ويتعاونون.",
  "cta.findCampaigns": "اكتشف الحملات",
  "cta.createCampaign": "أنشئ حملة",
  "cta.applyNow": "قدّم الآن",
  "cta.viewCampaign": "عرض الحملة",
  "cta.viewProfile": "عرض الملف",
  "section.howItWorks": "كيف يعمل",
  "section.forCreators": "لصنّاع المحتوى",
  "section.forBusinesses": "للشركات",
  "section.featured": "حملات مميزة",
  "section.stories": "قصص نجاح",
  "section.pricing": "الأسعار",
  "section.faq": "الأسئلة الشائعة",
  "common.budget": "الميزانية",
  "common.deadline": "الموعد النهائي",
  "common.platform": "المنصة",
  "common.category": "الفئة",
  "common.location": "الموقع",
  "common.applicants": "متقدم",
  "common.followers": "متابع",
  "common.search": "بحث",
  "common.filters": "تصفية",
  "common.accept": "قبول",
  "common.reject": "رفض",
  "common.message": "رسالة",
  "common.pending": "قيد الانتظار",
  "common.accepted": "مقبول",
  "common.rejected": "مرفوض",
  "dash.overview": "نظرة عامة",
  "dash.applications": "الطلبات",
  "dash.profile": "الملف الشخصي",
  "dash.campaigns": "حملاتي",
  "dash.earnings": "الأرباح",
  "dash.notifications": "الإشعارات",
  "footer.tagline": "السوق الذي يربط العلامات الموريتانية بصنّاع المحتوى الرقمي.",
};

const dicts: Record<Locale, Dict> = { en, fr, ar };

interface I18nContextValue {
  locale: Locale;
  setLocale: (l: Locale) => void;
  t: (key: string) => string;
  rtl: boolean;
}

const I18nContext = createContext<I18nContextValue>({
  locale: "en",
  setLocale: () => {},
  t: (k) => en[k] ?? k,
  rtl: false,
});

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("en");

  useEffect(() => {
    const saved = window.localStorage.getItem("mc-locale") as Locale | null;
    if (saved && dicts[saved]) setLocaleState(saved);
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = locale === "ar" ? "rtl" : "ltr";
  }, [locale]);

  const setLocale = (l: Locale) => {
    setLocaleState(l);
    window.localStorage.setItem("mc-locale", l);
  };

  const t = (key: string) => dicts[locale][key] ?? en[key] ?? key;

  return (
    <I18nContext.Provider value={{ locale, setLocale, t, rtl: locale === "ar" }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n() {
  return useContext(I18nContext);
}
