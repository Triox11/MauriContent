export const metadata = { title: "Terms of Service — MauriCreators" };

const sections = [
  {
    h: "1. The service",
    p: "MauriCreators is a marketplace that connects businesses with social media creators in Mauritania. We facilitate discovery, applications and payments; the collaboration itself is an agreement between the business and the creator.",
  },
  {
    h: "2. Accounts",
    p: "You must be at least 16 years old and provide accurate information. Creator statistics (followers, engagement) must reflect real audiences — buying followers or misrepresenting metrics leads to suspension.",
  },
  {
    h: "3. Campaigns & applications",
    p: "Businesses are responsible for the accuracy of campaign briefs, budgets and deadlines. Creators are responsible for delivering the agreed content on time and complying with each platform's advertising disclosure rules.",
  },
  {
    h: "4. Payments & fees",
    p: "Campaign budgets are funded before work begins and released to the creator after the business confirms delivery. MauriCreators charges a 10% platform fee on completed campaigns. Subscription fees for Pro plans are billed monthly and are non-refundable once the period has started.",
  },
  {
    h: "5. Content & conduct",
    p: "You retain ownership of content you create, subject to the usage rights agreed in each campaign. Harassment, spam, fraudulent activity and content violating Mauritanian law are prohibited.",
  },
  {
    h: "6. Disputes",
    p: "If a delivery is contested, both parties can open a dispute within 7 days. Our team reviews the brief, the deliverables and the communication history, and issues a binding resolution — release, partial release, or refund.",
  },
  {
    h: "7. Liability & changes",
    p: "The service is provided “as is”. We may update these terms with 30 days' notice; continued use of the platform constitutes acceptance. These terms are governed by the laws of the Islamic Republic of Mauritania.",
  },
];

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <h1 className="text-3xl font-bold tracking-tight text-white">Terms of Service</h1>
      <p className="mt-2 text-sm text-slate-500">Last updated: June 2026</p>
      <div className="mt-10 space-y-8">
        {sections.map((s) => (
          <section key={s.h}>
            <h2 className="text-lg font-bold text-white">{s.h}</h2>
            <p className="mt-2.5 leading-relaxed text-slate-400">{s.p}</p>
          </section>
        ))}
      </div>
    </div>
  );
}
