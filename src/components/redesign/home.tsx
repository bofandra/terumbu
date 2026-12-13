/* eslint-disable @next/next/no-img-element */
import { and, eq, desc } from "drizzle-orm";
import { db } from "@/db/client";
import { expeditionReviews, expeditions, expeditionBookings } from "@/db/schema";
import { Users, Heart, Waves, MapPin } from "lucide-react";
import { getCampaignCards, getExpeditionCards, getImpactMapSites, getImpactStats } from "@/lib/queries";
import type { DisplayCurrency, SupportedLocale } from "@/lib/user-preferences";
import { pageText } from "./content";
import { campaignCard, tripCard, photos } from "./cards";
import { Card } from "./catalog";
import { Documentation, Testimonials, Explorer } from "./community";
import { Gallery, RailControls } from "./interactions";
import Template from "./templates/Homepage";
import Impact from "./templates/ImpactMap";
type Props = { locale: SupportedLocale; currency: DisplayCurrency };
type Sites = Awaited<ReturnType<typeof getImpactMapSites>>;
export function media(s: Sites[number]) {
  return s.evidence
    .filter((e) => e.verificationStatus === "verified" && /\.(jpe?g|png|webp|avif|mp4|webm)(\?|$)/i.test(e.fileUrl))
    .map((e) => ({ src: e.fileUrl, caption: e.title, category: s.type, video: /\.(mp4|webm)(\?|$)/i.test(e.fileUrl) }));
}
export async function Home({ locale, currency }: Props) {
  const [copy, ex, cp, trips, campaigns, stats, sites, reviews] = await Promise.all([
    pageText("Homepage", locale),
    pageText("expeditions", locale),
    pageText("campaigns", locale),
    getExpeditionCards(),
    getCampaignCards(),
    getImpactStats(),
    getImpactMapSites(),
    db
      .select({ body: expeditionReviews.body, title: expeditions.title, image: expeditions.imageUrl })
      .from(expeditionReviews)
      .innerJoin(expeditionBookings, eq(expeditionBookings.id, expeditionReviews.bookingId))
      .innerJoin(expeditions, eq(expeditions.id, expeditionReviews.expeditionId))
      .where(
        and(
          eq(expeditionReviews.status, "published"),
          eq(expeditionBookings.status, "completed"),
          eq(expeditionBookings.paymentStatus, "paid"),
          eq(expeditions.status, "published"),
        ),
      )
      .orderBy(desc(expeditionReviews.createdAt))
      .limit(6),
  ]);
  const id = locale === "id",
    { t } = copy;
  const documentation = sites
    .flatMap(media)
    .filter((p) => !p.video)
    .slice(0, 7);
  const counts = [
    stats[4]?.value,
    stats[5]?.value,
    String(campaigns.filter((c) => c.acceptsDonations).length),
    String(trips.length),
  ];
  return (
    <Template
      copy={copy}
      slots={{
        regions: (
          <>
            <option value="">{t("optAnyDst")}</option>
            {Array.from(new Set(trips.map((t) => t.region))).map((r) => (
              <option key={r}>{r}</option>
            ))}
          </>
        ),
        stats: (
          <div className="wrap stats">
            <ul>
              {[Users, Heart, Waves, MapPin].map((Icon, i) =>
                /[1-9]/.test(counts[i]) ? (
                  <li key={i}>
                    <span className="ic">
                      <Icon className="i" />
                    </span>
                    <div>
                      <b>{counts[i]}</b>
                      <small>{t("s" + (i + 1))}</small>
                    </div>
                  </li>
                ) : null,
              )}
            </ul>
            <p className="stats-note">{t("sNote")}</p>
          </div>
        ),
        trips: trips.slice(0, 8).map((r) => <Card home key={r.slug} id={id} item={tripCard(r, ex, currency)} />),
        campaigns: campaigns
          .slice(0, 8)
          .map((c) => <Card home key={c.slug} id={id} item={campaignCard(c, cp, currency)} />),
        documentation: documentation.length > 0 && (
          <section className="section">
            <div className="wrap">
              <div className="head">
                <h2>{t("gcH")}</h2>
                <div className="hr">
                  <p>{t("gcP")}</p>
                  <a className="link" href={copy.href("/impact-map")}>
                    {t("gcLink")} ↗
                  </a>
                </div>
              </div>
              <Documentation photos={documentation} locale={locale} />
            </div>
          </section>
        ),
        reviews: reviews.length > 0 && (
          <section className="section pale">
            <div className="wrap">
              <div className="head">
                <h2>
                  {t("tsH1")} <em>{t("tsH2")}</em>
                </h2>
                <div className="hr">
                  <p>{t("tsP")}</p>
                </div>
              </div>
              <Testimonials
                id={id}
                reviews={reviews.map((r) => ({ ...r, image: r.image || "/terumbu/20261207/exp-rajaampat.jpg" }))}
              />
            </div>
          </section>
        ),
        gallery: <Gallery photos={photos(copy, true)} locale={locale} />,
      }}
    />
  );
}
export async function ImpactView({ locale, currency, sites }: Props & { sites: Sites }) {
  const [copy, cp, campaigns] = await Promise.all([
    pageText("ImpactMap", locale),
    pageText("campaigns", locale),
    getCampaignCards(),
  ]);
  const { t } = copy,
    cards = campaigns.map((c) => campaignCard(c, cp, currency));
  const labels = Object.fromEntries("lr cAll oAnyR reset emH emP dSupport".split(" ").map((k) => [k, t(k)]));
  const notes = sites.filter((s) => s.verifiedEvidenceCount > 0);
  return (
    <Impact
      copy={copy}
      slots={{
        map: <Explorer labels={labels} sites={sites} cards={cards} locale={locale} />,
        notes: notes.length > 0 && (
          <section className="section soft" id="notes">
            <div className="wrap">
              <div className="head">
                <h2>{t("ntH")}</h2>
                <p>{t("ntP")}</p>
              </div>
              <div className="nts" id="nts">
                {notes.map((s) => {
                  const files = media(s),
                    latest = s.latestEvidence;
                  return (
                    <article className="nt" key={s.id}>
                      <div className="ph">
                        <img
                          alt={s.name}
                          src={
                            files.find((p) => !p.video)?.src ||
                            cards.find((c) => c.slug === s.campaignSlug)?.image ||
                            "/terumbu/20261207/gal-reef.jpg"
                          }
                        />
                      </div>
                      <div className="tx">
                        <strong>
                          {latest?.metricValue
                            ? latest.metricValue + " " + latest.metricLabel
                            : s.verifiedEvidenceCount + " " + (locale === "id" ? "bukti" : "records")}
                        </strong>
                        <h3>{s.name}</h3>
                        <p>{latest?.title}</p>
                        {files.length ? (
                          files.map((f, i) => (
                            <button
                              key={i}
                              className="link"
                              data-group={s.id}
                              style={i ? { display: "none" } : undefined}
                            >
                              {f.video ? (
                                <video hidden src={f.src} aria-label={f.caption} />
                              ) : (
                                <img hidden src={f.src} alt={f.caption} />
                              )}
                              {t("seeM")} ↗
                            </button>
                          ))
                        ) : (
                          <a href={"/campaigns/" + s.campaignSlug + "#evd"}>{t("seeM")} ↗</a>
                        )}
                      </div>
                    </article>
                  );
                })}
              </div>
              <RailControls id="nts" locale={locale} />
            </div>
          </section>
        ),
      }}
    />
  );
}
