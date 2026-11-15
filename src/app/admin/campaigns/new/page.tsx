import { usesWhatsAppOperations } from "@/lib/operating-mode";
import { redirect } from "next/navigation";

import { requireRole } from "@/lib/auth";

export const metadata = {
  title: "New Donation"
};

export const dynamic = "force-dynamic";

export default async function AdminNewCampaignPage() {
  await requireRole(["admin"], "/admin/campaigns");
  if (usesWhatsAppOperations()) redirect("/admin/conservation/campaigns/new");
  redirect("/admin/campaigns?error=partner-owned");
}
