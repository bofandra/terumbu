import Image from "next/image";
import Link from "next/link";

import type { ExpeditionCardData } from "@/lib/domain";
import type { ExpeditionSearchFilters } from "@/lib/expedition-marketplace";
import { secondaryPriceLabel } from "@/lib/currency-display";
import { localizedSeoPath } from "@/lib/public-locale-routing";
import type { DisplayCurrency } from "@/lib/user-preferences";
import { formatCurrency } from "@/lib/utils";
import { terumbuWhatsApp } from "@/lib/whatsapp";

import { catalogue, cta, faq, hero, impact } from "./expeditions-copy";
import type { L } from "./bilingual";
import "./expeditions.css";

const impactIcons: Record<string, React.ReactNode> = {
  guide: <><circle cx="12" cy="8" r="3" /><path d="M5 20c.7-3.2 3.1-5 7-5s6.3 1.8 7 5" /><path d="M19 5.5 21 7l-2 1.5" /></>,
  waves: <><path d="M3 15c2.2-3 4.4-3 6.7 0s4.5 3 6.7 0 4.4-3 6.6 0" /><path d="M5 19c2-2.5 4-2.5 6 0s4 2.5 6 0 4-2.5 6 0" /><path d="M17 4v4M15 6h4" /></>,
  shield: <><path d="m12 3 7 3v5c0 4.5-2.8 7.8-7 10-4.2-2.2-7-5.5-7-10V6l7-3Z" /><path d="m8.5 12 2.2 2.2 4.8-5" /></>,
  book: <><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5v-15Z" /><path d="M4 20.5A2.5 2.5 0 0 1 6.5 18H20" /><path d="M8 8h8M8 12h5" /></>,
};

export function ExpeditionsView({ locale, currency, filters, results, total }: {
  locale: "id" | "en";
  currency: DisplayCurrency;
  filters: ExpeditionSearchFilters;
  results: ExpeditionCardData[];
  total: number;
}) {
  const t = (text: L) => text[locale];
  const catalogueHref = localizedSeoPath("/expeditions", locale);
  return <div className="pg-list">
    <section className="hero">
      <div className="shell hero-grid">
        <div>
          <h1>{t(hero.h1)}</h1>
          <p className="hero-copy">{t(hero.copy)}</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#expeditions">{t(hero.primary)} <span aria-hidden="true">↘</span></a>
            <a className="button button-secondary" href="#contact">{t(hero.secondary)}</a>
          </div>
        </div>
        <figure className="hero-photo">
          <Image src={hero.photo} alt={t(hero.photoAlt)} fill priority sizes="(max-width: 820px) 100vw, 55vw" />
          <figcaption className="hero-caption"><strong>{t(hero.captionTitle)}</strong><span>{t(hero.captionBody)}</span></figcaption>
        </figure>
      </div>
    </section>

    <section className="catalogue" id="expeditions">
      <div className="shell">
        <div className="section-head"><h2>{t(catalogue.h2)}</h2><p>{t(catalogue.lede)}</p></div>
        <form action={catalogueHref + "#expeditions"} className="catalogue-layout">
          {Object.entries(filters).filter(([key]) => !["q", "destination", "dateFrom", "dateTo", "participants", "sort"].includes(key)).map(([key, value]) =>
            value !== undefined ? <input type="hidden" key={key} name={key} value={String(value)} /> : null)}
          <aside className="filter-panel" aria-label={t(catalogue.filterAria)}>
            <div className="filter-panel-head"><strong>{t(catalogue.filterTitle)}</strong><span>{t(catalogue.filterSub)}</span></div>
            <div className="filter-fields">
              <div className="filter-field"><label htmlFor="filter-search">{t(catalogue.search)}</label><input id="filter-search" name="q" type="search" defaultValue={filters.q} placeholder={t(catalogue.searchPh)} /></div>
              <div className="filter-field"><label htmlFor="filter-destination">{t(catalogue.destination)}</label><input id="filter-destination" name="destination" defaultValue={filters.destination} placeholder={t(catalogue.destinationPh)} /></div>
              <div className="filter-field"><label htmlFor="filter-start">{t(catalogue.departure)}</label><input id="filter-start" name="dateFrom" type="date" defaultValue={filters.dateFrom} /></div>
              <div className="filter-field"><label htmlFor="filter-end">{t(catalogue.returning)}</label><input id="filter-end" name="dateTo" type="date" min={filters.dateFrom} defaultValue={filters.dateTo} /></div>
              <div className="filter-field"><label htmlFor="filter-travelers">{t(catalogue.travelers)}</label><input id="filter-travelers" name="participants" type="number" min={1} max={12} defaultValue={filters.participants} placeholder={t(catalogue.travelersPh)} /></div>
            </div>
            <button type="submit" className="button button-primary mt-4">{t(catalogue.search)}</button>
          </aside>
          <div className="results-panel">
            <div className="result-toolbar">
              <span role="status">{t(catalogue.resultCount(total))}</span>
              <div className="sort-control">
                <select aria-label={t(catalogue.sortAria)} name="sort" defaultValue={filters.sort ?? ""}>
                  <option value="">{t(catalogue.sortRecommended)}</option>
                  <option value="price_asc">{t(catalogue.sortPrice)}</option>
                  <option value="duration_asc">{t(catalogue.sortDuration)}</option>
                </select>
                <button type="submit">{t(catalogue.sortButton)}</button>
              </div>
            </div>
            <div className="expedition-grid">
              {results.map((trip) => {
                const selection = new URLSearchParams();
                if (trip.matchingDepartureId) selection.set("departure", trip.matchingDepartureId);
                if (trip.requestedParticipants) selection.set("participants", String(trip.requestedParticipants));
                const detail = localizedSeoPath(`/expeditions/${trip.slug}`, locale) + (selection.size ? `?${selection}` : "");
                return <article className="expedition-card" key={trip.slug}>
                  <div className="card-media">
                    {trip.imageUrl ? <Image src={trip.imageUrl} alt="" fill sizes="(max-width: 560px) 100vw, 220px" /> : null}
                    {trip.marketplace.typeLabel ? <span className="card-label">{trip.marketplace.typeLabel}</span> : null}
                  </div>
                  <div className="card-body">
                    <div className="card-location">{trip.region}</div><h3>{trip.title}</h3><p>{trip.summary}</p>
                    <div className="card-meta"><span>{trip.duration}</span><span>{trip.availabilityLabel}</span></div>
                    <div className="card-price"><strong>{secondaryPriceLabel(trip.price, trip.currency, currency, locale) ?? formatCurrency(trip.price, trip.currency)}</strong></div>
                    <Link className="card-link" href={detail} aria-label={`${t(catalogue.detail)}: ${trip.title}`}>{t(catalogue.detail)} <span aria-hidden="true">↗</span></Link>
                  </div>
                </article>;
              })}
              {results.length === 0 ? <p>{t(catalogue.empty)} <Link className="card-link" href={catalogueHref + "#expeditions"}>{t(catalogue.reset)}</Link></p> : null}
            </div>
          </div>
        </form>
      </div>
    </section>
        <section className="impact" id="approach">
          <div className="shell impact-grid">
            <div><h2>{t(impact.h2)}</h2><p className="impact-copy">{t(impact.copy)}</p></div>
            <div className="impact-list">
              {impact.items.map((item) => (
                <div className="impact-item" key={item.icon}>
                  <svg className="impact-item-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{impactIcons[item.icon]}</svg>
                  <strong>{t(item.title)}</strong>
                  <p>{t(item.body)}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="faq" id="faq">
          <div className="shell faq-grid">
            <div className="faq-lead"><h2>{t(faq.h2)}</h2><p>{t(faq.lede)}</p></div>
            <div>
              {faq.items.map((item, i) => (
                <details key={i}><summary>{t(item.q)}</summary><p>{t(item.a)}</p></details>
              ))}
            </div>
          </div>
        </section>

        <section className="final-cta" id="contact">
          <div className="shell final-cta-inner">
            <div><h2>{t(cta.h2)}</h2><p>{t(cta.copy)}</p></div>
            <a className="button button-primary" href={terumbuWhatsApp("expedition", locale)} target="_blank" rel="noopener noreferrer">{t(cta.button)} <span aria-hidden="true">↗</span></a>
          </div>
        </section>
  </div>;
}
