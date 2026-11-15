import { NewCampaignView } from "@/components/conservation/newcampaign";
import { requirePartnerRole } from "@/lib/auth";

export const metadata = {
  title: "Create Campaign"
};

export const dynamic = "force-dynamic";

export default async function PartnerCreateCampaignPage(props: Parameters<typeof NewCampaignView>[0]) {
  const user = await requirePartnerRole("/partner");
  return NewCampaignView(props, user.id);
}
