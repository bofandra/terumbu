import type { CampaignCardData, ExpeditionCardData } from "@/lib/domain";
import type { DisplayCurrency } from "@/lib/user-preferences";
import { convertDisplayAmount } from "@/lib/currency-display";
import { money } from "./money";
import { pageText, type PageText } from "./content";
import { Catalog, type CardData } from "./catalog";
import { Gallery } from "./interactions";
import ExpeditionTemplate from "./templates/expeditions";
import CampaignTemplate from "./templates/campaigns";
export const reef = "restore-raja-ampat-reefs",
  raja = "raja-ampat-coral-restoration";
export function percent(raised: number, goal: number) {
  return goal > 0 ? Math.min(100, Math.round((raised * 100) / goal)) : 0;
}
export function campaignCard(c: CampaignCardData, { t, locale }: PageText, currency: DisplayCurrency): CardData {
  const prefix = (
    { [reef]: "raja", "cleanup-komodo-coast": "komodo", "mangrove-shield-bali": "bali" } as Record<string, string>
  )[c.slug];
  const read = (suffix: string) => (prefix ? t(prefix + suffix) : "");
  return {
    slug: c.slug,
    href: "/campaigns/" + c.slug,
    title: read("t") || c.title,
    description: prefix === "raja" && c.impactTarget !== 10000 ? c.summary : read("d") || c.summary,
    region: read("loc") || c.region,
    category: read("cat") || c.category,
    group: c.category,
    image: (prefix && t("media_" + prefix + "alt")) || c.imageUrl || "/terumbu/20261207/camp-reef.jpg",
    amount: money(c.raised, c.currency, currency),
    campaign: {
      open: !!c.acceptsDonations,
      goal: money(c.goal, c.currency, currency),
      impact: locale === "id" ? "Target " + c.impact.replace(/ target$/, "") : c.impact,
      progress: percent(c.raised, c.goal),
    },
  };
}
export function tripCard(trip: ExpeditionCardData, { t, locale, href }: PageText, currency: DisplayCurrency): CardData {
  const prefix = trip.slug === raja ? "e1" : trip.slug === "wakatobi-reef-monitoring" ? "e2" : "";
  const id = locale === "id";
  const group = /mangrove/i.test(trip.title)
    ? "mangrove"
    : /coral|reef|karang/i.test(trip.title)
      ? "karang"
      : /wildlife|satwa/i.test(trip.title)
        ? "satwa"
        : /island|pulau|coast|snorkel/i.test(trip.title)
          ? "pulau"
          : trip.marketplace.typeLabel;
  const query = new URLSearchParams();
  if (trip.matchingDepartureId) query.set("departure", trip.matchingDepartureId);
  if (trip.requestedParticipants) query.set("participants", String(trip.requestedParticipants));
  return {
    slug: trip.slug,
    title: trip.title,
    href: href("/expeditions/" + trip.slug) + (query.size ? "?" + query : ""),
    region: trip.region,
    group,
    category:
      ({ karang: t("cCoral"), mangrove: t("cMang"), pulau: t("cIsl") } as Record<string, string>)[group] ||
      trip.marketplace.typeLabel,
    description: (prefix && t(prefix + "d")) || trip.summary,
    image: (prefix && t("media_" + prefix + "alt")) || trip.imageUrl || "/terumbu/20261207/exp-rajaampat.jpg",
    amount: money(trip.price, trip.currency, currency),
    trip: {
      duration: id ? trip.duration.replace("days", "hari").replace("nights", "malam") : trip.duration,
      availability: id
        ? trip.availabilityLabel
            .replace("seats available", "kursi tersedia")
            .replace("No open departures", "Tanya jadwal")
            .replace("Departure schedule pending", "Tanya jadwal")
        : trip.availabilityLabel,
      includes: trip.marketplace.benefits.slice(0, 3).join(", "),
    },
  };
}
export function photos({ t }: PageText, home = false) {
  return Array.from({ length: 6 }, (_, i) => {
    const key = (home ? "gk" : "g") + (i + 1);
    return {
      src: t("media_" + key),
      caption: t(key),
      category: ["pulau", "mangrove", "pulau", "mangrove", "pulau", "pulau"][i],
    };
  }).filter((p) => p.src);
}
type Props = {
  locale: "en" | "id";
  currency: DisplayCurrency;
  params?: Record<string, string | string[] | undefined>;
  trips?: ExpeditionCardData[];
  campaigns?: CampaignCardData[];
  regions?: string[];
};
export async function Listing({ locale, currency, params, trips, campaigns = [], regions }: Props) {
  const copy = await pageText(trips ? "expeditions" : "campaigns", locale);
  const initial: Record<string, string> = {};
  for (const [key, val] of Object.entries(params ?? {})) {
    const value = Array.isArray(val) ? val[0] : val;
    const name =
      (
        { destinasi: "destination", dari: "dateFrom", sampai: "dateTo", peserta: "participants" } as Record<
          string,
          string
        >
      )[key] ?? key;
    if (value) initial[name] = value;
  }
  const labels = Object.fromEntries(
    "sortL ls sRec sNew sPrice sPct sDur sRaised reset filter fH closeA lq phq ld lr oAnyD oAnyR le lp phpax fnote seeAll cAll emH emP eDate"
      .split(" ")
      .map((k) => [k, copy.t(k)]),
  );
  const rows = campaigns
    .map((c) => ({ c, item: campaignCard(c, copy, currency) }))
    .filter(
      ({ c, item }) =>
        (!initial.region || c.region === initial.region) &&
        (!initial.q ||
          [c.title, c.summary, c.region, item.title, item.description, item.category]
            .join(" ")
            .toLowerCase()
            .includes(initial.q.toLowerCase())),
    );
  if (initial.sort === "percent") rows.sort((a, b) => b.c.raised / b.c.goal - a.c.raised / a.c.goal);
  if (initial.sort === "funded")
    rows.sort(
      (a, b) =>
        (convertDisplayAmount(b.c.raised, b.c.currency, currency) ?? b.c.raised) -
        (convertDisplayAmount(a.c.raised, a.c.currency, currency) ?? a.c.raised),
    );
  if (initial.sort === "ending") rows.sort((a, b) => a.c.daysLeft - b.c.daysLeft);
  if (trips && initial.sort === "price_asc") {
    const quote = (item: ExpeditionCardData) => convertDisplayAmount(item.price, item.currency, currency);
    if (trips.every((t) => quote(t) !== null)) trips = [...trips].sort((a, b) => quote(a)! - quote(b)!);
  }
  const items = trips ? trips.map((t) => tripCard(t, copy, currency)) : rows.map((r) => r.item);
  const catalog = (
    <Catalog
      key={JSON.stringify(initial)}
      initial={initial}
      items={items}
      labels={labels}
      trip={!!trips}
      id={locale === "id"}
      regions={regions ?? Array.from(new Set(campaigns.map((c) => c.region)))}
    />
  );
  return trips ? (
    <ExpeditionTemplate
      copy={copy}
      slots={{ catalog, gallery: <Gallery photos={photos(copy)} locale={locale} similar /> }}
    />
  ) : (
    <CampaignTemplate copy={copy} slots={{ catalog }} allOpen={campaigns.every((c) => c.acceptsDonations)} />
  );
}
