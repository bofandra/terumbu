"use client";
/* eslint-disable @next/next/no-img-element */
import { useState, useRef, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { ImpactSiteLeafletMap } from "@/components/impact-site-leaflet-map";
import type { ImpactSiteData } from "@/lib/domain";
import type { CardData } from "./catalog";
import { RailControls, type Photo } from "./interactions";

export function Testimonials({
  reviews,
  id,
}: {
  reviews: { body: string; title: string; image: string }[];
  id: boolean;
}) {
  const [index, set] = useState(0),
    ref = useRef<HTMLDivElement>(null),
    start = useRef(0);
  const shift = (direction: number) => set((i) => (i + direction + reviews.length) % reviews.length);
  useEffect(() => {
    const node = ref.current;
    if (!node || reviews.length < 2) return;
    const timer = setInterval(() => {
      const box = node.getBoundingClientRect();
      if (
        !document.hidden &&
        !node.matches(":hover,:focus-within,:active") &&
        box.top < innerHeight &&
        box.bottom > 0 &&
        !matchMedia("(prefers-reduced-motion: reduce)").matches
      )
        set((i) => (i + 1) % reviews.length);
    }, 6500);
    return () => clearInterval(timer);
  }, [reviews.length]);
  return (
    <div
      className="tsl"
      ref={ref}
      onTouchStart={(e) => (start.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        const dx = start.current - e.changedTouches[0].clientX;
        if (Math.abs(dx) > 50) shift(Math.sign(dx));
      }}
    >
      <ul className="ttrack">
        {reviews.map((r, i) => (
          <li key={i} className={"tslide" + (i === index ? " on" : "")}>
            <figure className="tcard">
              <div className="tph">
                <img loading="lazy" src={r.image} alt={r.title} />
              </div>
              <div className="tbody">
                <blockquote>“{r.body}”</blockquote>
                <figcaption className="who">
                  <b>{id ? "Peserta terverifikasi" : "Verified participant"}</b>
                  <span>{r.title}</span>
                </figcaption>
              </div>
            </figure>
          </li>
        ))}
      </ul>
      {reviews.length > 1 && (
        <div className="tctl">
          <button className="tb" aria-label={id ? "Sebelumnya" : "Previous"} onClick={() => shift(-1)}>
            <ChevronLeft />
          </button>
          <div className="tind">
            {reviews.map((_, i) => (
              <i className={i === index ? "on" : ""} key={i} />
            ))}
          </div>
          <button className="tb" aria-label={id ? "Berikutnya" : "Next"} onClick={() => shift(1)}>
            <ChevronRight />
          </button>
        </div>
      )}
    </div>
  );
}
export function Documentation({ photos, locale }: { photos: Photo[]; locale: string }) {
  const [cat, pick] = useState("");
  return (
    <>
      <div className="chips">
        {["", ...new Set(photos.map((p) => p.category ?? ""))]
          .filter((c, i) => c || i === 0)
          .map((c) => (
            <button key={c} aria-pressed={cat === c} onClick={() => pick(c)}>
              {c || (locale === "id" ? "Semua" : "All")}
              <em>{photos.filter((p) => !c || p.category === c).length}</em>
            </button>
          ))}
      </div>
      <div className="bento" id="bento">
        {photos
          .filter((p) => !cat || cat === p.category)
          .map((p, i) => (
            <button className="gi" data-group="gc" key={i}>
              <img src={p.src} alt={p.caption} loading="lazy" />
              <span className="cap">{p.caption}</span>
            </button>
          ))}
      </div>
      <RailControls id="bento" locale={locale} />
    </>
  );
}
export function Explorer({
  sites,
  cards,
  locale,
  labels,
}: {
  sites: ImpactSiteData[];
  cards: CardData[];
  locale: "id" | "en";
  labels: Record<string, string>;
}) {
  const [region, setRegion] = useState(""),
    [type, setType] = useState(""),
    [selected, select] = useState("");
  const list = sites.filter((s) => !region || s.region === region);
  const visible = list.filter((s) => !type || s.type === type);
  const site = visible.find((s) => s.id === selected) ?? visible[0];
  const card = cards.find((c) => c.slug === site?.campaignSlug);
  const reset = () => {
    setType("");
    setRegion("");
    select("");
  };
  const id = locale === "id";
  return (
    <>
      <div className="xbar">
        <div className="chips">
          {["", ...new Set(sites.map((s) => s.type))].map((k) => (
            <button key={k} aria-pressed={type === k} onClick={() => setType(k)}>
              {k || labels.cAll}
              <em>{list.filter((s) => !k || s.type === k).length}</em>
            </button>
          ))}
        </div>
        <div className="f">
          <label htmlFor="region">{labels.lr}</label>
          <select id="region" value={region} onChange={(e) => setRegion(e.target.value)}>
            <option value="">{labels.oAnyR}</option>
            {Array.from(new Set(sites.map((s) => s.region))).map((r) => (
              <option key={r}>{r}</option>
            ))}
          </select>
        </div>
      </div>
      <div className="rhead">
        <span className="count">
          {visible.length} {id ? "lokasi" : "sites"}
        </span>
        <button className="reset" onClick={reset}>
          {labels.reset}
        </button>
      </div>
      <div className="xgrid">
        <div className="slw">
          <ul className="sl" id="sl">
            {visible.map((s) => (
              <li key={s.id}>
                <button className="sc" aria-pressed={s.id === site?.id} onClick={() => select(s.id)}>
                  <img
                    alt=""
                    src={cards.find((c) => c.slug === s.campaignSlug)?.image || "/terumbu/20261207/gal-reef.jpg"}
                  />
                  <span className="t">
                    <strong>{s.name}</strong>
                    <span className="r">{s.region}</span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
          <RailControls id="sl" locale={locale} />
        </div>
        <div className="xmap">
          <ImpactSiteLeafletMap
            sites={sites}
            visibleSites={visible}
            selectedSiteId={site?.id ?? null}
            onSelect={select}
            locale={locale}
          />
        </div>
        <div className="xside">
          {site ? (
            <article className="dt">
              <div className="ph">
                <img src={card?.image || "/terumbu/20261207/gal-reef.jpg"} alt={site.name} />
                <span className="chip">{card?.category ?? site.type}</span>
              </div>
              <div className="bd">
                <div className="loc">{site.region}</div>
                <h3>{site.name}</h3>
                <p className="ds">{card?.description ?? site.campaignTitle}</p>
                <div className="lt">
                  <small>{id ? "Bukti terverifikasi" : "Verified evidence"}</small>
                  <strong>{site.verifiedEvidenceCount}</strong>
                  <p>{site.latestEvidence?.title}</p>
                </div>
                {card?.campaign && (
                  <div>
                    <div className="pbar">
                      <i style={{ width: card.campaign.progress + "%" }} />
                    </div>
                    <p className="rs">
                      <strong>{card.campaign.progress}%</strong> · {card.amount} / {card.campaign.goal}
                    </p>
                  </div>
                )}
                {site.campaignSlug && (
                  <div className="acts">
                    <a
                      className="btn"
                      href={"/campaigns/" + site.campaignSlug + (card?.campaign?.open ? "#donate" : "#sum")}
                    >
                      {card?.campaign?.open ? labels.dSupport : id ? "Lihat kampanye" : "View campaign"}
                    </a>
                    <a className="btn sec" href={"/campaigns/" + site.campaignSlug + "#evd"}>
                      {id ? "Lihat bukti" : "View evidence"}
                    </a>
                  </div>
                )}
              </div>
            </article>
          ) : (
            <div className="empty show">
              <h3>{labels.emH}</h3>
              <p>{labels.emP}</p>
              <button onClick={reset}>{labels.reset}</button>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
