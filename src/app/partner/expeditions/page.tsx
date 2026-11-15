import { ExpeditionsView } from "@/components/conservation/expeditions";
import { requirePartnerRole } from "@/lib/auth";

export const metadata = {
  title: "Partner Expeditions"
};

export const dynamic = "force-dynamic";

export default async function PartnerExpeditionsPage(props: Parameters<typeof ExpeditionsView>[0]) {
  const user = await requirePartnerRole("/partner");
  return ExpeditionsView(props, user.id);
}
