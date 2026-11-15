import Image from "next/image";
import Link from "next/link";

import { ImpactMapPreview } from "@/components/impact-map-preview";
import type { ImpactSiteData } from "@/lib/domain";
import { isIndonesianImpactSiteLocation } from "@/lib/impact-map-location";
import { localizedSeoPath } from "@/lib/public-locale-routing";

import type { L } from "./bilingual";
import { cta, explorer, faq, hero, levels, notes, read, stats } from "./impact-map-copy";
import "./impact-map.css";

const readIcons: Record<string, React.ReactNode> = {
  pin: <><path d="M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11Z" /><circle cx="12" cy="10" r="2.5" /></>,
  shield: <><path d="m12 3 7 3v5c0 4.5-2.8 7.8-7 10-4.2-2.2-7-5.5-7-10V6l7-3Z" /><path d="m8.5 12 2.2 2.2 4.8-5" /></>,
  book: <><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5v-15Z" /><path d="M4 20.5A2.5 2.5 0 0 1 6.5 18H20" /><path d="M8 8h8M8 12h5" /></>,
  heart: <path d="M12 21s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 5.6-7 10-7 10Z" />,
};
function Icon({ children, className }: { children: React.ReactNode; className?: string }) {
  return <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{children}</svg>;
}

export function ImpactMapView({ sites, locale }: { sites: ImpactSiteData[]; locale: "id" | "en" }) {
  const t = (label: L) => label[locale];
  const mapped = sites.filter(isIndonesianImpactSiteLocation);
  const metrics = [
    { value: mapped.length, label: t(stats.items[0].label) },
    { value: mapped.filter((site) => site.verifiedEvidenceCount > 0).length, label: t(stats.items[1].label) },
    { value: mapped.filter((site) => site.pendingEvidenceCount > 0).length, label: t(stats.items[2].label) }
  ];
  return <div className="pg-impact">
        <section className="hero">
          <div className="shell hero-grid">
            <div>
              <h1>{t(hero.title)}</h1>
              <p className="hero-copy">{t(hero.copy)}</p>
              <div className="hero-actions">
                <a className="button button-primary" href="#explore-map">{t(hero.cta1)} <span aria-hidden="true">↘</span></a>
                <Link className="button button-secondary" href="/campaigns">{t(hero.cta2)}</Link>
              </div>
              <ul className="trust">{hero.trust.map((x) => <li key={x.id}>{t(x)}</li>)}</ul>
            </div>
            <figure className="hero-photo">
              <Image src={hero.photo} alt={t(hero.photoAlt)} fill priority sizes="(min-width: 821px) 55vw, 100vw" />
              <figcaption className="hero-caption"><strong>{t(hero.capTitle)}</strong><span>{t(hero.capBody)}</span></figcaption>
            </figure>
          </div>
        </section>

        <section className="stat-rail" aria-label={t(stats.aria)}>
          <div className="shell">
            <ul className="stat-list">
              {metrics.map(({ value, label }) => <li key={label}><strong>{value}</strong><span>{label}</span></li>)}
            </ul>
            <p className="stat-note">{t(stats.note)}</p>
          </div>
        </section>

        <section className="explorer" id="explore-map">
          <div className="shell">
            <div className="section-head"><h2>{t(explorer.title)}</h2><p>{t(explorer.copy)}</p></div>
            <div className="terumbu-editorial"><ImpactMapPreview sites={sites} locale={locale} layout="editorial" /></div>
          </div>
        </section>

        <section className="notes">
          <div className="shell">
            <div className="section-head" style={{ marginBottom: 0 }}><h2>{t(notes.title)}</h2><p>{t(notes.copy)}</p></div>
            <div className="note-grid">
              {sites.filter((site) => site.latestEvidence).slice(0, 3).map((site) => {
                const evidence = site.latestEvidence!;
                return <article className="note" key={site.id}>
                  <div className="note-top"><Icon>{readIcons.pin}</Icon><b>{[evidence.metricValue, evidence.metricLabel].filter(Boolean).join(" ") || evidence.stageLabel}</b></div>
                  <div className="note-body">
                    <div className="loc">{site.region}</div>
                    <h3>{evidence.title}</h3>
                    {evidence.observation ? <p>{evidence.observation}</p> : null}
                    <Link href={evidence.sourceHref}>{t(notes.open)}</Link>
                  </div>
                </article>;
              })}
            </div>
          </div>
        </section>

        <section className="read" id="cara-baca">
          <div className="shell read-grid">
            <div className="read-lead"><h2>{t(read.title)}</h2><p>{t(read.copy)}</p></div>
            <ul className="read-list">
              {read.items.map((r) => (
                <li className="read-item" key={r.icon}><Icon>{readIcons[r.icon]}</Icon><strong>{t(r.title)}</strong><p>{t(r.body)}</p></li>
              ))}
            </ul>
          </div>
        </section>

        <section className="levels">
          <div className="shell">
            <h2>{t(levels.title)}</h2>
            <div className="level-grid">
              <div className="level-card"><h3>{t(levels.levelTitle)}</h3><p>{t(levels.levelBody)}</p><ul>{levels.levelList.map((l) => <li key={l}>{l}</li>)}</ul></div>
              <div className="level-card"><h3>{t(levels.recordTitle)}</h3><p>{t(levels.recordBody)}</p></div>
            </div>
          </div>
        </section>

        <section className="faq" id="faq">
          <div className="shell faq-grid">
            <div className="faq-lead"><h2>{t(faq.title)}</h2><p>{t(faq.copy)}</p></div>
            <div>{faq.items.map((i) => <details key={i.q.id}><summary>{t(i.q)}</summary><p>{t(i.a)}</p></details>)}</div>
          </div>
        </section>

        <section className="final-cta" id="contact">
          <div className="shell final-cta-inner">
            <div><h2>{t(cta.title)}</h2><p>{t(cta.copy)}</p></div>
            <div className="final-actions">
              <Link className="button button-lime" href="/campaigns">{t(cta.b1)} <span aria-hidden="true">↗</span></Link>
              <Link className="button button-secondary" href={localizedSeoPath("/expeditions", locale)}>{t(cta.b2)}</Link>
            </div>
          </div>
        </section>
  </div>;
}
