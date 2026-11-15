import Link from "next/link";
import { notFound, redirect } from "next/navigation";

import { CampaignView } from "@/components/conservation/campaign";
import { CampaignsView } from "@/components/conservation/campaigns";
import { ExpeditionView } from "@/components/conservation/expedition";
import { ExpeditionsView } from "@/components/conservation/expeditions";
import { ImpactSitesView } from "@/components/conservation/impactsites";
import { NewCampaignView } from "@/components/conservation/newcampaign";
import { NewExpeditionView } from "@/components/conservation/newexpedition";
import { requireRole } from "@/lib/auth";
import { isTravelId } from "@/lib/expedition-travel";
import { usesWhatsAppOperations } from "@/lib/operating-mode";

const base = "/admin/conservation";
const sections = [
  ["campaigns", "Kampanye dan bukti"], ["expeditions", "Ekspedisi dan permintaan"], ["impact-sites", "Lokasi dan batch restorasi"]
];

export const metadata = { title: "Operasi konservasi" };
export const dynamic = "force-dynamic";

export default async function AdminConservationPage({ params, searchParams }: {
  params: Promise<{ workspace?: string[] }>;
  searchParams: Promise<{ error?: string; saved?: string; tab?: string }>;
}) {
  const user = await requireRole(["admin"], base);
  if (!usesWhatsAppOperations()) notFound();
  const { workspace = [] } = await params;
  const [section, key] = workspace;
  let view;
  if (workspace.length > 2 && !["evidence", "updates"].includes(section)) notFound();
  if (["activity", "updates", "evidence"].includes(section)) {
    redirect(section === "evidence" ? "/admin/campaigns/evidence" : "/admin/conservation/campaigns");
  }
  if (!section) {
    view = <h1 className="text-4xl font-bold">Operasi konservasi</h1>;
  } else if (section === "impact-sites" && !key) {
    view = await ImpactSitesView({ searchParams }, user.id);
  } else if (section === "campaigns") {
    if (!key) view = await CampaignsView({ searchParams }, user.id);
    else if (key === "new") view = await NewCampaignView({ searchParams }, user.id);
    else if (isTravelId(key)) view = await CampaignView({ params: Promise.resolve({ campaignId: key }), searchParams }, user.id);
    else notFound();
  } else if (section === "expeditions") {
    if (!key) view = await ExpeditionsView({ searchParams }, user.id);
    else if (key === "new") view = await NewExpeditionView({ searchParams }, user.id);
    else if (isTravelId(key)) view = await ExpeditionView({ params: Promise.resolve({ expeditionId: key }), searchParams }, user.id);
    else notFound();
  } else {
    notFound();
  }
  return <div className="space-y-6">
    <nav className="flex flex-wrap gap-3" aria-label="Operasi konservasi">{sections.map(([href, label]) =>
      <Link key={href} href={`${base}/${href}`} className="rounded-full border bg-white px-4 py-2 font-bold">{label}</Link>)}</nav>
    {view}
  </div>;
}
