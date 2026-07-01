export const metadata = { title: "Privacy Policy — MauriCreators" };

const sections = [
  {
    h: "1. Information we collect",
    p: "We collect information you provide when creating an account (name, email, phone), profile data (bio, social media handles, follower statistics, rates), campaign data, and messages exchanged on the platform. We also collect usage data such as pages visited and device information.",
  },
  {
    h: "2. How we use your information",
    p: "We use your data to operate the marketplace: matching creators with campaigns, processing applications, facilitating payments, preventing fraud, and improving the product. We never sell your personal data to third parties.",
  },
  {
    h: "3. Public profile information",
    p: "Creator profiles (name, username, bio, categories, follower counts, rates and portfolio) are publicly visible to help businesses discover you. You control what appears on your profile and can edit it at any time.",
  },
  {
    h: "4. Payments",
    p: "Payment processing is handled through licensed Mauritanian payment providers (Bankily, Masrvi, Sedad and partner banks). We store transaction records but never your full payment credentials.",
  },
  {
    h: "5. Data retention & deletion",
    p: "We retain account data while your account is active. You may request deletion of your account and personal data at any time by contacting privacy@mauricreators.mr; we will process the request within 30 days, subject to legal record-keeping obligations.",
  },
  {
    h: "6. Cookies",
    p: "We use essential cookies for authentication and preferences (such as language), and anonymized analytics to understand product usage. You can disable non-essential cookies in your browser.",
  },
  {
    h: "7. Contact",
    p: "For any privacy question or request, contact our team at privacy@mauricreators.mr or by mail at MauriCreators, Tevragh Zeina, Nouakchott, Mauritania.",
  },
];

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <h1 className="text-3xl font-bold tracking-tight text-white">Privacy Policy</h1>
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
