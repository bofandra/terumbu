import { ImpactSitesView } from "@/components/conservation/impactsites";
import { requirePartnerRole } from "@/lib/auth";

export const metadata = {
  title: "Partner Impact Sites"
};

export const dynamic = "force-dynamic";

export default async function PartnerImpactSitesPage(props: Parameters<typeof ImpactSitesView>[0]) {
  const user = await requirePartnerRole("/partner");
  return ImpactSitesView(props, user.id);
}
