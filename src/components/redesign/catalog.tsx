"use client";
/* eslint-disable @next/next/no-img-element */
import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { Users, Clock, Check, Heart, SlidersHorizontal, X } from "lucide-react";
export type CardData = {
  slug: string;
  title: string;
  description: string;
  region: string;
  category: string;
  image: string;
  href: string;
  amount: string;
  group: string;
  trip?: { duration: string; availability: string; includes: string };
  campaign?: { open: boolean; progress: number; goal: string; impact: string };
};
export function Card({ item, home = false, id }: { item: CardData; home?: boolean; id: boolean }) {
  const { title, description, region, category, image, href, amount, trip, campaign } = item;
  const action =
    trip || !campaign?.open ? (id ? "Lihat detail" : "View details") : id ? "Dukung kampanye" : "Support campaign";
  const price = (
    <div className="price">
      <strong>{amount}</strong> {campaign && (id ? "terkumpul" : "raised")}
    </div>
  );
  return (
    <article className={home || trip ? "card" : "cc"}>
      <div className="ph">
        <img src={image} alt={title} loading="lazy" />
        <span className="chip">{category}</span>
      </div>
      <div className="body">
        <div className="loc">{region}</div>
        <h3>
          <a href={href}>{title}</a>
        </h3>
        <p className="d">{description}</p>
        {trip && (
          <ul className="facts">
            <li>
              <Users className="i" />
              {trip.availability}
            </li>
            <li>
              <Clock className="i" />
              {trip.duration}
            </li>
            {trip.includes && (
              <li className="inc">
                <Check className="i" />
                <span>
                  <b>{id ? "Sudah termasuk" : "Includes"}</b> {trip.includes}
                </span>
              </li>
            )}
          </ul>
        )}
        {campaign && (
          <div className={home ? "cprog" : "prog"}>
            <div
              className={home ? "bar" : "pbar"}
              role="progressbar"
              aria-label={title}
              aria-valuenow={campaign.progress}
            >
              <i style={{ width: campaign.progress + "%" }} />
            </div>
            <div className={home ? "meta" : "prow"}>
              <b>
                {campaign.progress}% {home ? (id ? "dari target " : "of ") + campaign.goal : id ? "terdanai" : "funded"}
              </b>
            </div>
            {!home && (
              <>
                <p className="raised">
                  <strong>{amount}</strong> {id ? "terkumpul dari" : "raised of"} {campaign.goal}
                </p>
                <p className="tgt">{campaign.impact}</p>
              </>
            )}
          </div>
        )}
        {home ? (
          <>
            {price}
            <a className="clink" href={href}>
              {action} ↗
            </a>
          </>
        ) : (
          <div className="foot">
            {trip && price}
            <a className={trip ? "clink" : "btn"} href={href}>
              {!trip && <Heart className="i" />}
              {action} {trip && "↗"}
            </a>
          </div>
        )}
      </div>
    </article>
  );
}
export function Catalog({
  items,
  regions,
  trip,
  id,
  labels,
  initial,
}: {
  items: CardData[];
  regions: string[];
  trip: boolean;
  id: boolean;
  labels: Record<string, string>;
  initial: Record<string, string>;
}) {
  const router = useRouter(),
    [sheet, open] = useState(false),
    [page, setPage] = useState(0),
    [mobile, setMobile] = useState(false);
  const form = useRef<HTMLFormElement>(null),
    timer = useRef<number | undefined>(undefined);
  useEffect(() => {
    const m = matchMedia("(max-width:820px)");
    const sync = () => setMobile(m.matches);
    sync();
    m.addEventListener("change", sync);
    return () => {
      m.removeEventListener("change", sync);
      clearTimeout(timer.current);
    };
  }, []);
  const group = trip ? "kategori" : "category",
    region = trip ? "destination" : "region",
    category = initial[group] || "";
  const choices = Array.from(new Set(items.map((i) => i.group)));
  if (category && !choices.includes(category)) choices.push(category);
  const filtered = items.filter((i) => !category || i.group === category);
  const size = mobile ? (trip ? 4 : 2) : Math.max(filtered.length, 1);
  const anchor = trip ? "expeditions" : "campaigns";
  function update(changes: Record<string, string> = {}, reset = false) {
    clearTimeout(timer.current);
    const params = new URLSearchParams(reset ? {} : initial);
    if (!reset && form.current) {
      const start = form.current.querySelector<HTMLInputElement>("[name=dateFrom]"),
        end = form.current.querySelector<HTMLInputElement>("[name=dateTo]");
      if (end) end.setCustomValidity(start?.value && end.value && end.value <= start.value ? labels.eDate : "");
      if (!form.current.reportValidity()) return;
      new FormData(form.current).forEach((v, k) => params.set(k, String(v)));
      Object.entries(changes).forEach(([k, v]) => params.set(k, v));
      for (const [key, value] of Array.from(params)) if (!value) params.delete(key);
    }
    open(false);
    setPage(0);
    router.replace(location.pathname + (params.size ? "?" + params : "") + "#" + anchor, { scroll: false });
  }
  const sort = (
    <select
      className={trip ? "sel" : ""}
      aria-label={labels.sortL || labels.ls}
      value={initial.sort ?? ""}
      onChange={(e) => {
        e.stopPropagation();
        update({ sort: e.target.value });
      }}
    >
      <option value="">{trip ? labels.sRec : labels.sNew}</option>
      <option value={trip ? "price_asc" : "percent"}>{trip ? labels.sPrice : labels.sPct}</option>
      <option value={trip ? "duration_asc" : "funded"}>{trip ? labels.sDur : labels.sRaised}</option>
      {!trip && <option value="ending">{id ? "Segera berakhir" : "Ending soon"}</option>}
    </select>
  );
  const reset = (
    <button
      type="button"
      className="reset"
      onClick={() => {
        form.current?.reset();
        update({}, true);
      }}
    >
      {labels.reset}
    </button>
  );
  return (
    <>
      {trip && (
        <>
          <div className="mbar">
            <button className="btn sec" onClick={() => open(true)}>
              <SlidersHorizontal />
              {labels.filter}
            </button>
            {sort}
          </div>
          <div className={"sheetbg " + (sheet ? "visible-sheet" : "")} onClick={() => open(false)} />
        </>
      )}
      <form
        ref={form}
        className={trip ? "fpanel " + (sheet ? "visible-sheet" : "") : "tb"}
        onKeyDown={(e) => {
          if (e.key === "Escape") open(false);
        }}
        noValidate
        onSubmit={(e) => {
          e.preventDefault();
          update();
        }}
        onInput={(e) => {
          if (e.target instanceof HTMLInputElement)
            form.current?.querySelector<HTMLInputElement>("[name=dateTo]")?.setCustomValidity("");
        }}
        onChange={(e) => {
          clearTimeout(timer.current);
          if (sheet) return;
          timer.current = window.setTimeout(
            () => update(),
            e.target instanceof HTMLInputElement && e.target.type === "search" ? 500 : 60,
          );
        }}
      >
        {trip && (
          <div className="fhead">
            <h3>{labels.fH}</h3>
            <button type="button" aria-label={labels.closeA} className="sheetx" onClick={() => open(false)}>
              <X />
            </button>
          </div>
        )}
        <div className={trip ? "fgrid" : "tbg"}>
          <div className="f q">
            <label htmlFor="fq">{labels.lq}</label>
            <input id="fq" type="search" name="q" defaultValue={initial.q} placeholder={labels.phq} />
          </div>
          <div className="f dst">
            <label htmlFor="fdst">{trip ? labels.ld : labels.lr}</label>
            <select id="fdst" name={region} defaultValue={initial[region] ?? ""}>
              <option value="">{trip ? labels.oAnyD : labels.oAnyR}</option>
              {Array.from(new Set([...regions, initial[region]]))
                .filter(Boolean)
                .map((r) => (
                  <option key={r}>{r}</option>
                ))}
            </select>
          </div>
          {trip ? (
            ["dateFrom", "dateTo", "participants"].map((key, i) => (
              <div className="f" key={key}>
                <label htmlFor={key}>{[labels.ls, labels.le, labels.lp][i]}</label>
                <input
                  id={key}
                  type={i === 2 ? "number" : "date"}
                  min={i === 2 ? 1 : undefined}
                  max={i === 2 ? 12 : undefined}
                  name={key}
                  defaultValue={initial[key]}
                  placeholder={labels.phpax}
                />
              </div>
            ))
          ) : (
            <div className="f">
              <label>{labels.ls}</label>
              {sort}
            </div>
          )}
        </div>
        {trip && (
          <>
            <p className="fnote">{labels.fnote}</p>
            <div className="fsheet-actions">
              {reset}
              <button className="btn" type="submit">
                {labels.seeAll}
              </button>
            </div>
          </>
        )}
      </form>
      <div className={trip ? "bar" : "sbar"}>
        <div className="chips">
          {["", ...choices].map((g) => (
            <button key={g} aria-pressed={category === g} onClick={() => update({ [group]: g })}>
              {g ? (items.find((i) => i.group === g)?.category ?? g) : labels.cAll}
              <em>{g ? items.filter((i) => i.group === g).length : items.length}</em>
            </button>
          ))}
        </div>
        {trip && (
          <div className="sortbox desk">
            <label>{labels.sortL}</label>
            {sort}
          </div>
        )}
      </div>
      <div className="rhead">
        <span className="count" aria-live="polite">
          {filtered.length} {id ? "hasil" : "results"}
        </span>
        {reset}
      </div>
      <div id="grid" className={trip ? "grid" : "cgrid"}>
        {filtered.slice(mobile ? page * size : 0, mobile ? (page + 1) * size : undefined).map((item) => (
          <Card key={item.slug} item={item} id={id} />
        ))}
      </div>
      {!filtered.length && (
        <div className="empty show">
          <h3>{labels.emH}</h3>
          <p>{labels.emP}</p>
          {reset}
        </div>
      )}
      {filtered.length > size && (
        <nav className="pager">
          {Array.from({ length: Math.ceil(filtered.length / size) }, (_, i) => (
            <button
              key={i}
              aria-current={i === page ? "page" : undefined}
              onClick={() => {
                setPage(i);
                document.getElementById("grid")?.scrollIntoView();
              }}
            >
              {i + 1}
            </button>
          ))}
        </nav>
      )}
    </>
  );
}
