/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { MapPin, Clock, Users, Check, X } from "lucide-react";
import type { getCampaignDetail, getExpeditionDetail } from "@/lib/queries";
import { type ExpeditionCardData, suggestedDonationAmounts } from "@/lib/domain";
import type { SupportedLocale, DisplayCurrency } from "@/lib/user-preferences";
import { terumbuWhatsApp } from "@/lib/whatsapp";
import { calculateDonationImpact } from "@/lib/impact-calculations";
import { pageText, type PageText } from "./content";
import { reef, raja, campaignCard, tripCard } from "./cards";
import { money } from "./money";
import { Book, Donate } from "./support";
import { Gallery, RailControls } from "./interactions";
import Expedition from "./templates/expedition-detail";
import Campaign from "./templates/campaign-detail";
import { media } from "./home";
type Props = { locale: SupportedLocale; currency: DisplayCurrency };
type Trip = NonNullable<Awaited<ReturnType<typeof getExpeditionDetail>>>;
type Project = NonNullable<Awaited<ReturnType<typeof getCampaignDetail>>>;
function labels(copy: PageText, list: string) {
  return Object.fromEntries(list.split(" ").map((key) => [key, copy.t(key)]));
}
function Faq({ copy, entries }: { copy: PageText; entries?: (readonly string[])[] }) {
  const { t, locale } = copy;
  const rows =
    entries ??
    Array.from({ length: 8 }, (_, i) => [t("fq" + (i + 1) + "q"), t("fq" + (i + 1) + "a")]).filter(([q, a]) => q && a);
  return rows.length ? (
    <section className="section" id="faq">
      <div className="wrap faqg">
        <div className="lead">
          <h2>{t("fqH")}</h2>
          <p>{t("fqP")}</p>
          <a className="btn sec" href={terumbuWhatsApp("contact", locale)}>
            {t("fqCta")} ↗
          </a>
        </div>
        <div>
          {rows.map(([q, a], i) => (
            <details key={i} className={i >= 5 ? "more" : ""}>
              <summary>
                <span>{q}</span>
              </summary>
              <p>{a}</p>
            </details>
          ))}
          {rows.length > 5 && (
            <button className="btn sec faqmore">
              {t("fqMore") || (locale === "id" ? "Lihat lainnya" : "See more")}
            </button>
          )}
        </div>
      </div>
    </section>
  ) : null;
}
function Contact({
  copy,
  title,
  link,
  action,
  featured,
}: {
  copy: PageText;
  title: string;
  link: string;
  action: string;
  featured: boolean;
}) {
  return (
    <section className="cta-band" id="contact">
      <img src="/terumbu/20261207/cta-bg.jpg" alt="" loading="lazy" />
      <div className="wrap">
        <div className="big-cta">
          <h2>{featured ? copy.t("ctH") : title}</h2>
          {featured && <p>{copy.t("ctP")}</p>}
          <a href={link} className="btn lime">
            {action} ↗
          </a>
        </div>
      </div>
    </section>
  );
}
export async function ExpeditionDetailView({
  trip,
  locale,
  currency,
  selectedDeparture,
  selectedParticipants,
}: Props & { trip: Trip; selectedDeparture?: string; selectedParticipants?: string }) {
  const [copy, list] = await Promise.all([pageText("expedition-detail", locale), pageText("expeditions", locale)]);
  const { t, href } = copy,
    featured = trip.slug === raja,
    card = tripCard(trip, list, currency);
  const dates = trip.departures
    .filter((d) => d.canBook && d.startsAt > new Date() && d.availableSeats > 0)
    .map((d) => ({
      id: d.id,
      label: d.startsAt.toLocaleDateString(locale === "id" ? "id-ID" : "en-US", {
        dateStyle: "long",
        timeZone: "Asia/Jakarta",
      }),
      seats: d.availableSeats,
    }));
  const capacity = Math.max(0, ...dates.map((d) => d.seats));
  const duration = card.trip!.duration,
    project = trip.associatedCampaign;
  const activities = featured
    ? [1, 2, 3, 4].map((i) => ({ title: t("a" + i + "h"), body: t("a" + i + "p"), src: t("media_a" + i + "alt") }))
    : trip.highlights.map((h, i) => ({
        title: h.title,
        body: h.status,
        src: trip.galleryImages[i]?.src || card.image,
      }));
  const images = trip.galleryImages.filter((i) => i.src).map((i) => ({ src: i.src, caption: i.caption || i.label }));
  return (
    <Expedition
      copy={copy}
      slots={{
        amount: card.amount,
        hero: (
          <section className="hero dhero">
            <img className="hbg" src={featured ? t("media_heroalt") : card.image} alt={trip.title} />
            <div className="wrap">
              <nav className="crumb">
                <a href={href("/expeditions")}>{t("crumb1")}</a> / <span>{trip.title}</span>
              </nav>
              <p className="hchip">{featured ? t("hchip") : card.category}</p>
              <h1>{trip.title}</h1>
              <p className="sub">{featured && trip.durationDays === 4 ? t("sub") : trip.summary}</p>
              <ul className="hfacts">
                <li>
                  <Clock className="i" />
                  {duration}
                </li>
                <li>
                  <MapPin className="i" />
                  {trip.region}
                </li>
                {capacity > 0 && (
                  <li>
                    <Users className="i" />
                    {capacity} {locale === "id" ? "kursi" : "seats"}
                  </li>
                )}
              </ul>
              <div className="hact">
                <a className="btn lime" href="#book">
                  {t("hCta")} ↗
                </a>
                <a className="btn ghost" href={href("/expeditions")}>
                  {t("hCta2")}
                </a>
              </div>
            </div>
          </section>
        ),
        aside: (
          <aside className="book" id="book">
            <div className="bk">
              <p className="from">{t("from")}</p>
              <p className="amt">
                <strong>{card.amount}</strong> <span>{t("perPax")}</span>
              </p>
              <ul className="bf">
                <li>
                  <Clock className="i" />
                  {duration}
                </li>
                <li>
                  <Users className="i" />
                  {capacity > 0
                    ? capacity + (locale === "id" ? " kursi tersedia" : " seats available")
                    : card.trip!.availability}
                </li>
                {trip.included.length > 0 && (
                  <li>
                    <Check className="i" />
                    {trip.included.slice(0, 3).join(", ")}
                  </li>
                )}
              </ul>
              <Book
                locale={locale}
                currency={currency}
                source={trip.currency}
                title={trip.title}
                price={trip.price}
                dates={dates}
                departure={selectedDeparture}
                party={selectedParticipants}
                labels={labels(copy, "bkT bDate bPaxL minus plus est bGo bNote")}
              />
            </div>
          </aside>
        ),
        description: (
          <>
            <section className="dsec">
              <div className="head">
                <h2>{t("doH")}</h2>
                <p>{featured ? t("doP") : trip.activitySummary || trip.summary}</p>
              </div>
              <div className="acts4" id="acts">
                {activities.map((a, i) => (
                  <article key={i}>
                    <div className="ph">
                      <img src={a.src} alt={a.title} />
                    </div>
                    <div className="tx">
                      <h3>{a.title}</h3>
                      <p>{a.body}</p>
                    </div>
                  </article>
                ))}
              </div>
              <RailControls id="acts" locale={locale} />
            </section>
            {trip.itinerary.length > 0 && (
              <section className="dsec" id="plan">
                <div className="head">
                  <h2>{trip.durationDays === 4 ? t("itH") : trip.itineraryTitle || duration}</h2>
                  <p>{trip.itineraryDisclaimer || t("itP")}</p>
                </div>
                <div className="it">
                  {trip.itinerary.map((d, i) => (
                    <details open={i === 0} key={i}>
                      <summary>
                        <span className="dn">{d.day}</span>
                        <span>{d.title}</span>
                      </summary>
                      <p>{d.activities.join(" ")}</p>
                    </details>
                  ))}
                </div>
              </section>
            )}
            {trip.included.length + trip.notIncluded.length > 0 && (
              <section className="dsec" id="incl">
                <div className="head">
                  <h2>{t("inH")}</h2>
                  <p>{t("inP")}</p>
                </div>
                <div className="inx">
                  {[trip.included, trip.notIncluded].map((items, i) => (
                    <div key={i} className={i ? "box no" : "box yes"}>
                      <h3>{t(i ? "noH" : "yesH")}</h3>
                      <ul>
                        {items.map((s, j) => (
                          <li key={j}>
                            {i ? <X className="i" /> : <Check className="i" />}
                            <span>{s}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </>
        ),
        gallery: images.length > 0 && (
          <section className="section soft">
            <div className="wrap">
              <div className="head">
                <h2>{t("glH")}</h2>
                <p>{t("glP")}</p>
              </div>
              <Gallery photos={images} locale={locale} />
            </div>
          </section>
        ),
        impact: project?.slug && (
          <section className="section">
            <div className="wrap">
              <div className="impact">
                <img src={project.imageUrl || card.image} alt="" />
                <div className="imc">
                  <p className="hchip dk">{t("imChip")}</p>
                  <h2>{project.slug === reef ? t("imH") : project.title}</h2>
                  <p>{project.slug === reef ? t("imP") : project.summary}</p>
                  <div className="row">
                    <a className="btn" href={"/campaigns/" + project.slug}>
                      {project.slug === reef ? t("imC1") : project.title}
                    </a>
                    <a className="btn sec" href={href("/impact-map")}>
                      {t("imC2")}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </section>
        ),
        cta: (
          <Contact
            copy={copy}
            featured={featured}
            title={trip.title}
            link={terumbuWhatsApp("expedition", locale, [trip.title])}
            action={t("ctCta")}
          />
        ),
        faq: <Faq copy={copy} entries={trip.faqs.length ? trip.faqs : featured ? undefined : []} />,
      }}
    />
  );
}
export async function CampaignDetailView({
  campaign: c,
  trips,
  locale,
  currency,
}: Props & { campaign: Project; trips: ExpeditionCardData[] }) {
  const [copy, list, exp] = await Promise.all([
    pageText("campaign-detail", locale),
    pageText("campaigns", locale),
    pageText("expeditions", locale),
  ]);
  const { t, href } = copy,
    card = campaignCard(c, list, currency),
    featured = c.slug === reef,
    id = locale === "id";
  const canDonate = c.acceptsDonations;
  const { progress, goal } = card.campaign!,
    remaining = money(Math.max(0, c.goal - c.raised), c.currency, currency);
  const values = c.currency === "USD" ? [10, 20, 50, 100] : suggestedDonationAmounts(c.goal, c.currency);
  const target = {
    goalAmount: c.goal,
    impactTarget: c.impactTarget,
    impactUnit: c.impactUnit,
    impactUnitCost: c.impactUnitCost,
    impactTargets: c.impactTargets,
  };
  const generalFaq = Array.from({ length: 6 }, (_, i) => [list.t("fq" + (i + 1) + "q"), list.t("fq" + (i + 1) + "a")]);
  const gallery = c.sites.flatMap(media);
  const related = trips
    .slice()
    .sort((a, b) => Number(b.region === c.region) - Number(a.region === c.region))
    .slice(0, 3)
    .map((r) => tripCard(r, exp, currency));
  const title = featured ? t("title") : card.title;
  return (
    <Campaign
      canDonate={canDonate}
      copy={copy}
      slots={{
        amount: progress + "%",
        hero: (
          <section className="hero khero">
            <img className="hbg" src={featured ? t("media_heroalt") : card.image} alt={title} />
            <div className="wrap">
              <nav className="crumb">
                <Link href="/campaigns">{t("crumb1")}</Link> / <span>{title}</span>
              </nav>
              <p className="hchip">{card.category}</p>
              <h1>{title}</h1>
              <p className="sub">{featured && c.impactTarget === 10000 ? t("sub") : card.description}</p>
              <ul className="hmeta">
                <li>
                  <MapPin className="i" />
                  {card.region}
                </li>
              </ul>
            </div>
          </section>
        ),
        aside: (
          <aside id="donate" className="donate">
            <div className="dc">
              <p className="big">{card.amount}</p>
              <p className="of">
                {t("raisedOf")} {goal}
              </p>
              <div className="pbar">
                <i style={{ width: progress + "%" }} />
              </div>
              <div className="dstats">
                <div>
                  <b>{progress}%</b>
                  <span>{t("funded")}</span>
                </div>
                <div>
                  <b>{c.donors}</b>
                  <span>{t("donors")}</span>
                </div>
                <div>
                  <b>{remaining}</b>
                  <span>{t("left")}</span>
                </div>
              </div>
              {canDonate ? (
                <Donate
                  title={title}
                  source={c.currency}
                  currency={currency}
                  locale={locale}
                  labels={labels(copy, "dnT amtA other phAmt estPre donate")}
                  campaign={target}
                  values={values}
                />
              ) : (
                <>
                  <h2 className="dh">{id ? "Donasi ditutup" : "Donations closed"}</h2>
                  <a className="btn block" href="#trn">
                    {t("fundH")} ↓
                  </a>
                  <a className="link" href={terumbuWhatsApp("contact", locale, [title])}>
                    {t("fqCta")} ↗
                  </a>
                </>
              )}
            </div>
          </aside>
        ),
        sum: (
          <>
            <h2 id="sumH">{t("sumH")}</h2>
            <div className="story">
              <p>{featured ? t("st1") : c.story || card.description}</p>
            </div>
            {featured && (
              <>
                <h3 className="dh">{t("usesH")}</h3>
                <ul className="uses" id="uses">
                  {[1, 2, 3, 4].map((i) => (
                    <li key={i}>
                      <img src={t("media_u" + i + "a")} alt={t("u" + i + "a")} />
                      <span>{t("u" + i)}</span>
                    </li>
                  ))}
                </ul>
                <RailControls id="uses" locale={locale} />
              </>
            )}
          </>
        ),
        imp: (
          <>
            <h2 id="impH">{t("impH")}</h2>
            <div className="tgtbox">
              <div className="ti">
                <img src={featured ? t("media_g2") : card.image} alt="" />
                <div className="tt">
                  <b>{c.impactTarget.toLocaleString(id ? "id-ID" : "en-US")}</b>
                  <span>{c.impactUnit}</span>
                </div>
              </div>
              <div className="ti">
                <img src={card.image} alt="" />
                <div className="tt">
                  <b>{goal}</b>
                  <span>{t("fTg")}</span>
                </div>
              </div>
            </div>
            <h3 className="dh">{t("tierH")}</h3>
            <div className="tiers">
              {values.slice(0, 3).map((v, i) => {
                const result = calculateDonationImpact({ amount: v, currency: c.currency, campaign: target });
                return (
                  <div key={v}>
                    <img src={featured ? t("media_u" + (i + 1) + "a") : card.image} alt="" />
                    <b>{money(v, c.currency, currency)}</b>
                    <span>
                      ≈ {Number(result.impactUnitCount.toFixed(2))} {result.impactUnit}
                    </span>
                  </div>
                );
              })}
            </div>
            <p className="fine">
              {featured && c.goal === 35000 && c.impactTarget === 10000 && c.currency === "USD"
                ? t("tierN")
                : id
                  ? "Perkiraan berdasarkan target kampanye."
                  : "Estimates are based on campaign targets."}
            </p>
          </>
        ),
        evd: (
          <>
            <h2 id="evH">{t("evH")}</h2>
            {c.updates.map((u) => (
              <article key={u.id} className="upd">
                <h3>
                  <a href={card.href + "/updates/" + u.id}>{u.title}</a>
                </h3>
                <p>{u.body}</p>
              </article>
            ))}
            {c.evidence
              .filter((e) => e.verificationStatus === "verified")
              .map((e) => (
                <p key={e.id}>
                  <a className="link" href={/^(https?:\/\/|\/(?!\/))/.test(e.fileUrl) ? e.fileUrl : undefined}>
                    {e.title} ↗
                  </a>
                </p>
              ))}
            {gallery.length > 0 && <Gallery photos={gallery} locale={locale} />}
            <p>
              <a className="link" href={href("/impact-map")}>
                {t("mapL")} ↗
              </a>
            </p>
          </>
        ),
        trn: (
          <>
            <h2 id="trH">{t("trH")}</h2>
            <div className="partner">
              <div className="av">{c.partner.slice(0, 2)}</div>
              <div>
                <span className="tag">{t("ptag")}</span>
                <h3>
                  <a href={"/partners/" + c.partnerSlug}>{c.partner}</a>
                </h3>
                <p>{c.partnerDescription}</p>
              </div>
            </div>
            <h3 className="dh">{t("fundH")}</h3>
            <div className="fund">
              {[goal, card.amount, remaining, c.donors].map((v, i) => (
                <div key={i}>
                  <b>{v}</b>
                  <span>{t(["fTg", "fRs", "fLf", "fDn"][i])}</span>
                </div>
              ))}
            </div>
          </>
        ),
        rel: related.length > 0 && (
          <>
            <h2 id="rlH">{t("rlH")}</h2>
            <p className="lead">{t("rlP")}</p>
            <div className="sim" id="sim">
              {related.map((r) => (
                <a className="rexp" key={r.slug} href={r.href}>
                  <div className="ph">
                    <img src={r.image} alt={r.title} />
                  </div>
                  <div className="tx">
                    <span className="loc">{r.region}</span>
                    <h3>{r.title}</h3>
                    <p>{r.description}</p>
                    <strong>{r.amount}</strong>
                  </div>
                </a>
              ))}
            </div>
            <RailControls id="sim" locale={locale} />
            <a href={href("/expeditions")} className="link">
              {t("allExp")} ↗
            </a>
          </>
        ),
        cta: (
          <Contact
            copy={copy}
            title={title}
            featured={featured && canDonate}
            action={canDonate ? t("donate") : t("nSum")}
            link={canDonate ? "#donate" : "#sum"}
          />
        ),
        faq: <Faq copy={copy} entries={featured ? undefined : generalFaq} />,
      }}
    />
  );
}
