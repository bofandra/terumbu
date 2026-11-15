import { ArrowUpRight, BookOpen, HandHeart, MapPin, ShieldCheck, Sprout, Waves } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { PartnerLogoStrip } from "@/components/partner-logo-strip";
import { PassportPreview } from "@/components/passport-preview";
import { secondaryPriceLabel } from "@/lib/currency-display";
import { localizedSeoPath } from "@/lib/public-locale-routing";
import type { getCampaignCards, getExpeditionCards, getFeaturedFieldUpdate, getFeaturedPublicPassport, getHomepagePartners, getImpactMapSites, getImpactStats } from "@/lib/queries";
import type { DisplayCurrency } from "@/lib/user-preferences";
import { formatCurrency } from "@/lib/utils";
import { terumbuWhatsApp } from "@/lib/whatsapp";

import { HomeImpact } from "./home-impact";
import { homeCopy } from "./home-copy";
import "./home.css";

type HomeData = {
  locale: "id" | "en";
  currency: DisplayCurrency;
  stats: Awaited<ReturnType<typeof getImpactStats>>;
  trips: Awaited<ReturnType<typeof getExpeditionCards>>;
  campaigns: Awaited<ReturnType<typeof getCampaignCards>>;
  sites: Awaited<ReturnType<typeof getImpactMapSites>>;
  fieldUpdate: Awaited<ReturnType<typeof getFeaturedFieldUpdate>>;
  passport: Awaited<ReturnType<typeof getFeaturedPublicPassport>>;
  partners: Awaited<ReturnType<typeof getHomepagePartners>>;
};

const statIcons = [Waves, ShieldCheck, Sprout, ShieldCheck, HandHeart, HandHeart];
const processIcons = [HandHeart, Waves, BookOpen, ShieldCheck];

export function HomeView({ locale, currency, stats, trips, campaigns, sites, fieldUpdate, passport, partners }: HomeData) {
  const copy = homeCopy[locale];
  const expeditionsHref = localizedSeoPath("/expeditions", locale);
  const impactHref = localizedSeoPath("/impact-map", locale);
  const id = locale === "id";

  return <div className="pg-home">
    <section className="hero" id="top">
      <Image className="hero-image" src="/terumbu/reference/Form-Main-Page.jpg" alt={copy.images.hero} fill priority sizes="100vw" />
      <div className="hero-overlay" />
      <div className="shell hero-inner">
        <div className="hero-copy">
          <h1>{copy.hero.title} <em>{copy.hero.titleAccent}</em></h1>
          <p className="hero-lede">{copy.hero.lede}</p>
          <form className="finder" action={expeditionsHref}>
            <div className="finder-field"><label htmlFor="home-date-from">{copy.hero.departure}</label><div><input id="home-date-from" name="dateFrom" type="date" /></div></div>
            <div className="finder-field"><label htmlFor="home-date-to">{copy.hero.return}</label><div><input id="home-date-to" name="dateTo" type="date" /></div></div>
            <div className="finder-field"><label htmlFor="home-participants">{copy.hero.participants}</label><div><input id="home-participants" name="participants" type="number" min={1} max={12} placeholder={copy.hero.participantsPlaceholder} /></div></div>
            <div className="finder-field"><label htmlFor="home-destination">{copy.hero.destination}</label><div><MapPin aria-hidden="true" className="icon" /><input id="home-destination" name="destination" placeholder={copy.hero.destinationPlaceholder} /></div></div>
            <div className="finder-field"><label htmlFor="home-activity">{copy.hero.activity}</label><div><input id="home-activity" name="q" type="search" placeholder={copy.hero.activityPlaceholder} /></div></div>
            <button type="submit" className="button button-primary">{copy.hero.search} <span aria-hidden="true">→</span></button>
          </form>
        </div>
        {fieldUpdate ? <aside className="field-update">
          <h2>{fieldUpdate.title}</h2><p>{fieldUpdate.description}</p>
          <Link className="button button-ghost-light" href={impactHref}>{copy.hero.updateCta} <ArrowUpRight size={14} aria-hidden="true" /></Link>
        </aside> : null}
      </div>
    </section>

    <section className="stats-strip" aria-label={id ? "Ringkasan dampak" : "Impact summary"}>
      {stats.map((stat, index) => {
        const Icon = statIcons[index] ?? Waves;
        return <div className={`stat-card stat-${["coral", "blue", "lime"][index % 3]}`} key={stat.label}>
          <span className="stat-icon"><Icon className="icon" aria-hidden="true" /></span>
          <div><strong>{stat.value}</strong><span>{copy.stats[index] ?? stat.label}</span></div>
        </div>;
      })}
    </section>

    <section className="section trips" id="trips"><div className="shell">
      <div className="section-heading-row"><h2>{copy.trips.title} <em>{copy.trips.titleAccent}</em></h2>
        <div><p className="section-lede">{copy.trips.lede}</p><Link className="text-link" href={expeditionsHref}>{copy.trips.cta} →</Link></div>
      </div>
      <div className="trip-grid">
        {trips.slice(0, 2).map((trip) => <Link className="trip-card" href={localizedSeoPath(`/expeditions/${trip.slug}`, locale)} key={trip.slug}>
          <div className="trip-image">{trip.imageUrl ? <Image src={trip.imageUrl} alt="" fill sizes="(min-width: 980px) 33vw, 100vw" /> : null}</div>
          <div className="trip-body"><span className="trip-region">{trip.region}</span><h3>{trip.title}</h3><p>{trip.summary}</p>
            <div className="trip-footer"><span>{trip.duration}</span><strong>{secondaryPriceLabel(trip.price, trip.currency, currency, locale) ?? formatCurrency(trip.price, trip.currency)}</strong></div>
            <span className="trip-link">{copy.trips.cardCta} <span aria-hidden="true">↗</span></span>
          </div>
        </Link>)}
        <Link className="trip-card trip-more" href={expeditionsHref}><div><span className="trip-region">{copy.trips.moreRegion}</span>
          <h3>{copy.trips.moreTitle}</h3><p>{copy.trips.moreBody}</p><span className="trip-link">{copy.trips.moreCta} →</span></div>
          <ArrowUpRight className="icon" aria-hidden="true" />
        </Link>
      </div>
    </div></section>

    <section className="section campaigns" id="campaigns"><div className="shell">
      <div className="section-heading-row"><h2>{copy.campaigns.title} <em>{copy.campaigns.titleAccent}</em></h2>
        <div><p className="section-lede">{copy.campaigns.lede}</p><Link className="text-link" href="/campaigns">{copy.campaigns.cta} →</Link></div>
      </div>
      <div className="campaign-grid">{campaigns.map((campaign, index) => {
        const progress = campaign.goal > 0 ? Math.max(0, Math.min(100, Math.round(campaign.raised / campaign.goal * 100))) : 0;
        return <article className="campaign-card" key={campaign.slug}>
          <div className="campaign-image">{campaign.imageUrl ? <Image src={campaign.imageUrl} alt="" fill sizes="(min-width: 980px) 33vw, 100vw" /> : null}</div>
          <div className="campaign-body"><span className="campaign-tag">{campaign.category}</span><h3>{campaign.title}</h3>
            <p className="campaign-location">{campaign.region}</p><p>{campaign.summary}</p>
            <div className="campaign-progress"><div><span>{progress}%</span><strong>{formatCurrency(campaign.raised, campaign.currency)}</strong></div>
              <div className="progress-track" role="progressbar" aria-label={campaign.title} aria-valuemin={0} aria-valuemax={100} aria-valuenow={progress}>
                <span className={`progress-${index % 2 ? "lime" : "blue"}`} style={{ width: `${progress}%` }} />
              </div>
            </div>
            <Link className="button button-primary campaign-button" href={`/campaigns/${campaign.slug}`}>{copy.campaigns.cardCta}</Link>
          </div>
        </article>;
      })}</div>
    </div></section>

    <section className="section impact" id="impact"><div className="shell">
      <div className="section-heading-row"><h2>{copy.impact.title}</h2><p className="section-lede">{copy.impact.lede}</p></div>
      <HomeImpact sites={sites} locale={locale} href={impactHref} />
    </div></section>

    <section className="section how" id="academy"><div className="shell">
      <div className="process-heading"><h2>{copy.process.title}</h2></div>
      <div className="process-grid">{copy.process.steps.map((step, index) => {
        const Icon = processIcons[index];
        return <article className="process-step" key={step.title}><span>{String(index + 1).padStart(2, "0")}</span><Icon className="icon" aria-hidden="true" /><h3>{step.title}</h3><p>{step.body}</p></article>;
      })}</div>
    </div></section>

    <section className="section passport" id="passport"><div className="shell passport-grid">
      <div className="passport-copy"><h2>{copy.passport.title}</h2><p>{copy.passport.body}</p>
        <Link className="text-link" href={passport?.preview.href ?? "/login?next=/dashboard/passport"}>{passport ? copy.passport.cta : id ? "Buka Impact Passport" : "Open Impact Passport"} →</Link></div>
      <div className="passport-visual p-5">{passport ? <PassportPreview passport={passport.preview} locale={locale} /> :
        <div className="passport-card"><h3>Impact Passport</h3><p>{copy.passport.body}</p></div>}</div>
    </div></section>

    <section className="section partners"><div className="shell">
      <div className="section-heading-row"><h2>{copy.partners.title}</h2>
        <div><p className="section-lede">{copy.partners.lede}</p><Link className="text-link" href="/about">{copy.partners.cta} →</Link></div></div>
      <div className="partner-list">{copy.partners.chips.map((chip) => <span key={chip}>{chip}</span>)}</div>
    </div><PartnerLogoStrip partners={partners} locale={locale} /></section>

    <section className="cta" id="contact"><div className="shell cta-inner">
      <h2>{copy.cta.title} <em>{copy.cta.titleAccent}</em></h2><p>{copy.cta.body}</p>
      <a className="button button-primary" href={terumbuWhatsApp("contact", locale)}>{copy.cta.button} <ArrowUpRight size={16} aria-hidden="true" /></a>
    </div></section>
  </div>;
}
