import { CampaignsView } from "@/components/conservation/campaigns";
import { requirePartnerRole } from "@/lib/auth";

export const metadata = {
  title: "Partner Campaigns"
};

export const dynamic = "force-dynamic";

export default async function PartnerCampaignsPage(props: Parameters<typeof CampaignsView>[0]) {
  const user = await requirePartnerRole("/partner");
  return CampaignsView(props, user.id);
}
