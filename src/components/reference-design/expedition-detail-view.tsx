import Link from "next/link";

import { secondaryPriceLabel } from "@/lib/currency-display";
import { localizedSeoPath } from "@/lib/public-locale-routing";
import type { getExpeditionDetail } from "@/lib/queries";
import type { DisplayCurrency } from "@/lib/user-preferences";
import { formatCurrency } from "@/lib/utils";
import { terumbuWhatsApp } from "@/lib/whatsapp";

import { DetailGallery } from "./detail-gallery";
import { pramuka } from "./expedition-detail-copy";
import type { L } from "./bilingual";
import "./expedition-detail.css";

export function ExpeditionDetailView({ trip, locale, currency, selectedDeparture, selectedParticipants }: {
  trip: NonNullable<Awaited<ReturnType<typeof getExpeditionDetail>>>;
  locale: "id" | "en";
  currency: DisplayCurrency;
  selectedDeparture?: string;
  selectedParticipants?: string;
}) {
  const t = (text: L) => text[locale];
  const id = locale === "id";
  const date = (value: Date) => value.toLocaleDateString(id ? "id-ID" : "en-US", { dateStyle: "long", timeZone: "Asia/Jakarta" });
  const participants = Number(selectedParticipants);
  const party = Number.isInteger(participants) && participants > 0 && participants <= 12 ? `${participants} ${id ? "peserta" : "travelers"}` : null;
  const departure = trip.departures.find((item) => item.id === selectedDeparture);
  const isPramuka = trip.slug === pramuka.slug;
  const whatsapp = (startsAt?: Date) => terumbuWhatsApp("expedition", locale, [trip.title, startsAt ? date(startsAt) : null, party]);
  const price = formatCurrency(trip.price, trip.currency);
  const converted = secondaryPriceLabel(trip.price, trip.currency, currency, locale);
  const facts = [
    [t(pramuka.facts.duration), `${trip.durationDays} ${id ? "hari" : trip.durationDays === 1 ? "day" : "days"}`],
    [id ? "Lokasi" : "Location", trip.region],
    [t(pramuka.facts.focus), trip.categoryLabel || trip.marketplace.typeLabel || trip.activitySummary],
    [t(pramuka.facts.price), converted ?? price]
  ];
  return <div className="pg-detail">
    <nav className="shell crumbs" aria-label={t(pramuka.breadcrumbAria)}>
      <Link href={localizedSeoPath("/expeditions", locale)}>{id ? "Ekspedisi" : "Expeditions"}</Link><span aria-hidden="true">/</span>
      <span aria-current="page">{trip.title}</span>
    </nav>
    <section className="hero"><div className="shell hero-grid">
      <div>
        <div className="eyebrow">{trip.categoryLabel} · {trip.region}</div>
        <h1>{isPramuka ? <>{t(pramuka.hero.h1a)} <em>{t(pramuka.hero.h1b)}</em></> : trip.title}</h1>
        <p className="hero-copy">{isPramuka ? t(pramuka.hero.copy) : trip.summary}</p>
        <div className="hero-actions">
          <Link className="button button-sun" href="#contact">{t(pramuka.hero.primary)} <span aria-hidden="true">↗</span></Link>
          <Link className="button button-secondary" href={localizedSeoPath("/expeditions", locale)}>{t(pramuka.hero.secondary)}</Link>
        </div>
      </div>
      <DetailGallery images={trip.galleryImages} duration={facts[0][1]} label={trip.marketplace.typeLabel} locale={locale} />
    </div></section>

    <section className="facts-wrap" aria-label={t(pramuka.facts.aria)}>
      <div className="shell facts">{facts.map(([label, value], index) => <div className="fact" key={label}>
        <span className="fact-label">{label}</span><strong>{value}</strong>{index === 3 ? <small>{t(pramuka.facts.perPerson)}</small> : null}
      </div>)}</div>
    </section>

    <section className="section intro"><div className="shell intro-grid">
      <div className="intro-lead"><h2>{trip.overview.title || t(pramuka.intro.h2)}</h2></div>
      <div className="intro-copy">{(trip.overview.paragraphs.length ? trip.overview.paragraphs : [trip.summary]).map((line) => <p key={line}>{line}</p>)}</div>
    </div></section>

    {trip.itinerary.length > 0 ? <section className="section itinerary" id="itinerary"><div className="shell itinerary-grid">
      <div className="itinerary-intro"><h2>{trip.itineraryTitle || t(pramuka.itinerary.h2)}</h2><p>{t(pramuka.itinerary.lede)}</p></div>
      <div className="day-list">{trip.itinerary.map((day, index) => <article className="day" key={`${day.day}-${index}`}>
        <div className="day-number">{day.day || String(index + 1).padStart(2, "0")}</div>
        <div><h3>{day.title}</h3>{day.activities.map((activity) => <p key={activity}>{activity}</p>)}</div>
      </article>)}{trip.itineraryDisclaimer ? <p className="itinerary-note">{trip.itineraryDisclaimer}</p> : null}</div>
    </div></section> : null}

    <section className="section prepare"><div className="shell">
      <div className="section-head"><h2>{t(pramuka.prepare.h2)}</h2><p>{t(pramuka.prepare.lede)}</p></div>
      <div className="prepare-grid">
        <article className="prepare-card"><h3>{t(pramuka.prepare.needTitle)}</h3><ul>{[...trip.requirements, ...trip.safety].map((item) => <li key={item}>{item}</li>)}</ul>
          {trip.requiredAcademyCourse ? <Link className="impact-link" href={`/academy/courses/${trip.requiredAcademyCourse.slug}`}>{trip.requiredAcademyCourse.title} ↗</Link> : null}
        </article>
        <article className="prepare-card"><h3>{t(pramuka.prepare.helpTitle)}</h3><ul>{trip.included.map((item) => <li key={item}>{item}</li>)}</ul></article>
      </div>
    </div></section>

    <section className="section impact" id="impact"><div className="shell impact-grid">
      <div><h2>{trip.impact.title || t(pramuka.impact.h2)}</h2><p className="impact-copy">{trip.impact.summary}</p>
        <Link className="impact-link" href={localizedSeoPath("/impact-map", locale)}>{t(pramuka.impact.link)}</Link></div>
      <div className="impact-list">
        {trip.associatedCampaign?.slug ? <article className="impact-item"><strong>{trip.associatedCampaign.title}</strong>
          <p>{trip.associatedCampaign.summary}</p><Link className="impact-link" href={`/campaigns/${trip.associatedCampaign.slug}`}>{id ? "Lihat kampanye" : "View campaign"} ↗</Link>
        </article> : null}
        {trip.route.sites.map((site) => <article className="impact-item" key={site.id}><strong>{site.name}</strong>
          {site.latestEvidence ? <Link className="impact-link" href={site.latestEvidence.sourceHref}>{site.latestEvidence.title} ↗</Link> : <p>{site.region}</p>}
        </article>)}
      </div>
    </div></section>

    {trip.faqs.length > 0 ? <section className="section faq" id="faq"><div className="shell faq-grid">
      <div className="faq-lead"><h2>{t(pramuka.faq.h2)}</h2><p>{t(pramuka.faq.lede)}</p></div>
      <div>{trip.faqs.map(([question, answer], index) => <details key={`${question}-${index}`}><summary>{question}</summary><p>{answer}</p></details>)}</div>
    </div></section> : null}

    <section className="section final-cta" id="contact"><div className="shell final-cta-inner">
      <div><h2>{t(pramuka.cta.h2)}</h2><p>{t(pramuka.cta.copy)}</p>
        {trip.departures.some((item) => item.canBook) ? <details className="mt-5">
          <summary>{id ? "Lihat jadwal keberangkatan" : "See departure dates"}</summary>
          <ul className="mt-3 grid gap-2">{trip.departures.filter((item) => item.canBook).map((item) =>
            <li key={item.id}><a className="button button-sun" href={whatsapp(item.startsAt)}>{date(item.startsAt)} · {item.availableSeats} {id ? "kursi" : "seats"} ↗</a></li>)}</ul>
        </details> : null}
      </div>
      <a className="button button-sun" href={whatsapp(departure?.startsAt)}>{t(pramuka.cta.button)} <span aria-hidden="true">↗</span></a>
    </div></section>
  </div>;
}
