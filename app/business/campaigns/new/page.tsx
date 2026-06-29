import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import CampaignForm from "@/components/CampaignForm";

export default async function NewCampaignPage() {
  const user = await getCurrentUser();
  if (!user || user.role !== "business") redirect("/login");

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-bold">New campaign</h1>
        <p className="mt-1 text-sm text-slate-600">
          Tell creators what you need. You'll fund it before it goes live.
        </p>
      </div>
      <CampaignForm />
    </div>
  );
}
