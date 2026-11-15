"use client";

import Link from "next/link";
import { useState } from "react";

import { ImpactSiteLeafletMap } from "@/components/impact-site-leaflet-map";
import type { ImpactSiteData } from "@/lib/domain";

export function HomeImpact({ sites, locale, href }: { sites: ImpactSiteData[]; locale: "id" | "en"; href: string }) {
  const [selectedId, setSelectedId] = useState<string | null>(sites[0]?.id ?? null);
  const selected = sites.find((site) => site.id === selectedId);
  const id = locale === "id";
  return <div className="impact-layout">
    <div className="map-stage">
      <ImpactSiteLeafletMap sites={sites} visibleSites={sites} selectedSiteId={selectedId} onSelect={setSelectedId} locale={locale} />
    </div>
    <aside className="impact-summary">
      <p className="mini-label">{id ? "PETA DAMPAK LANGSUNG" : "LIVE IMPACT MAP"}</p>
      {selected ? <>
        <h3>{selected.name}</h3>
        <p>{selected.region} · {selected.type}</p>
        <div className="summary-status"><span>{id ? "Bukti terverifikasi" : "Verified evidence"}</span><strong>{selected.verifiedEvidenceCount}</strong></div>
        {selected.latestEvidence ? <p className="summary-note"><Link className="text-link" href={selected.latestEvidence.sourceHref}>{selected.latestEvidence.title} ↗</Link></p> : null}
      </> : <h3>{id ? "Lokasi sedang disiapkan" : "Sites are being prepared"}</h3>}
      <Link className="button button-primary" href={href}>{id ? "Lihat peta lengkap" : "Explore the full map"} →</Link>
    </aside>
  </div>;
}
