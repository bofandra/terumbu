import { CampaignView } from "@/components/conservation/campaign";
import { requirePartnerRole } from "@/lib/auth";

export const metadata = {
  title: "Manage Campaign"
};

export const dynamic = "force-dynamic";

export default async function PartnerCampaignDetailPage(props: Parameters<typeof CampaignView>[0]) {
  const user = await requirePartnerRole("/partner");
  return CampaignView(props, user.id);
}
