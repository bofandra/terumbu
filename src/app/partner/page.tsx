import { OverviewView } from "@/components/conservation/overview";
import { requirePartnerRole } from "@/lib/auth";

export const metadata = {
  title: "Partner Portal"
};

export const dynamic = "force-dynamic";

export default async function PartnerPortalPage() {
  const user = await requirePartnerRole("/partner");
  return OverviewView(user.id);
}
