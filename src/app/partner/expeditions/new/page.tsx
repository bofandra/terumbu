import { NewExpeditionView } from "@/components/conservation/newexpedition";
import { requirePartnerRole } from "@/lib/auth";

export const metadata = {
  title: "New Expedition"
};

export const dynamic = "force-dynamic";

export default async function NewPartnerExpeditionPage(props: Parameters<typeof NewExpeditionView>[0]) {
  const user = await requirePartnerRole("/partner");
  return NewExpeditionView(props, user.id);
}
