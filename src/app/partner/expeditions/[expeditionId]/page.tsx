import { ExpeditionView } from "@/components/conservation/expedition";
import { requirePartnerRole } from "@/lib/auth";

export const metadata = {
  title: "Manage Expedition"
};

export const dynamic = "force-dynamic";

export default async function PartnerExpeditionDetailPage(props: Parameters<typeof ExpeditionView>[0]) {
  const user = await requirePartnerRole("/partner");
  return ExpeditionView(props, user.id);
}
