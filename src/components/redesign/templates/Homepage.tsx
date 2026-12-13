/* eslint-disable @next/next/no-img-element */
import type { PageText } from "../content";
import "./Homepage.css";

export default function Template({
  copy,
  slots,
}: {
  copy: PageText;
  slots: Record<"campaigns" | "documentation" | "gallery" | "regions" | "reviews" | "stats" | "trips", React.ReactNode>;
}) {
  const { t, text, href } = copy;
  return (
    <div className="ocean ocean-Homepage pg-home">
      <svg width="0" height="0" style={{ position: "absolute" } as React.CSSProperties} aria-hidden="true">
        <symbol id="i-arrow" viewBox="0 0 24 24">
          <path d="M5 12h14M13 6l6 6-6 6"></path>
        </symbol>
        <symbol id="i-chev" viewBox="0 0 24 24">
          <path d="m6 9 6 6 6-6"></path>
        </symbol>
        <symbol id="i-left" viewBox="0 0 24 24">
          <path d="m15 6-6 6 6 6"></path>
        </symbol>
        <symbol id="i-right" viewBox="0 0 24 24">
          <path d="m9 6 6 6-6 6"></path>
        </symbol>
        <symbol id="i-menu" viewBox="0 0 24 24">
          <path d="M4 7h16M4 12h16M4 17h16"></path>
        </symbol>
        <symbol id="i-x" viewBox="0 0 24 24">
          <path d="M6 6l12 12M18 6 6 18"></path>
        </symbol>
        <symbol id="i-pin" viewBox="0 0 24 24">
          <path d="M12 21s-7-5.6-7-11a7 7 0 1 1 14 0c0 5.4-7 11-7 11z"></path>
          <circle cx="12" cy="10" r="2.5"></circle>
        </symbol>
        <symbol id="i-users" viewBox="0 0 24 24">
          <circle cx="9" cy="8" r="3.5"></circle>
          <path d="M2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6M16 4.8a3.5 3.5 0 0 1 0 6.4M18 14.4c2.2.7 3.5 2.6 3.5 5.6"></path>
        </symbol>
        <symbol id="i-heart" viewBox="0 0 24 24">
          <path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.4a4.3 4.3 0 0 1 7.5 2.4C19.5 15.4 12 20 12 20z"></path>
        </symbol>
        <symbol id="i-clock" viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="9"></circle>
          <path d="M12 7v5l3 2"></path>
        </symbol>
        <symbol id="i-check" viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="9"></circle>
          <path d="m8 12.5 2.8 2.8L16 9.5"></path>
        </symbol>
        <symbol id="i-expand" viewBox="0 0 24 24">
          <path d="M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7"></path>
        </symbol>
        <symbol id="i-wave" viewBox="0 0 24 24">
          <path d="M2 9c2.5 0 2.5-2 5-2s2.5 2 5 2 2.5-2 5-2 2.5 2 5 2M2 15c2.5 0 2.5-2 5-2s2.5 2 5 2 2.5-2 5-2 2.5 2 5 2"></path>
        </symbol>
      </svg>
      <section className="hero" aria-labelledby="h1">
        <img
          className="hbg"
          src={t("media_heroalt")}
          alt={t("heroalt")}
          width="1080"
          height="1080"
          fetchPriority="high"
        />
        <div className="wrap hgrid">
          <div>
            <h1 id="h1">
              <span>{text("h1a")}</span> <em>{text("h1b")}</em>
            </h1>
            <p className="sub">{text("sub")}</p>
            <form className="search compact" id="search" aria-label="Cari ekspedisi" action={href("/expeditions")}>
              <div className="sg">
                <div className="f dst">
                  <label htmlFor="dst">{text("lblDst")}</label>
                  <select id="dst" autoComplete="off" name="destination">
                    {slots.regions}
                  </select>
                </div>
                <div className="f dep">
                  <label htmlFor="dep">{text("lblDep")}</label>
                  <input id="dep" type="date" name="dateFrom" />
                </div>
                <div className="f ret">
                  <label htmlFor="ret">{text("lblRet")}</label>
                  <input id="ret" type="date" name="dateTo" />
                </div>
                <div className="f pax">
                  <label htmlFor="pax">{text("lblPax")}</label>
                  <input
                    id="pax"
                    type="number"
                    min="1"
                    max="12"
                    inputMode="numeric"
                    placeholder={t("phPax")}
                    name="participants"
                  />
                </div>
                <div className="f act">
                  <label htmlFor="act">{text("lblAct")}</label>
                  <select id="act" autoComplete="off" name="kategori">
                    <option value="">{text("optAnyAct")}</option>
                    <option value="karang">{text("optCoral")}</option>
                    <option value="mangrove">{text("optMangrove")}</option>
                    <option value="satwa">{text("optWild")}</option>
                  </select>
                </div>
                <button className="btn lime go" type="submit">
                  <span>{text("search")}</span>
                  <svg className="i">
                    <use href="#i-arrow"></use>
                  </svg>
                </button>
              </div>
              <button type="button" className="more-btn" id="more" aria-expanded="false">
                <span>{text("more")}</span>
                <svg className="i">
                  <use href="#i-chev"></use>
                </svg>
              </button>
              <p className="msg" id="msg" role="status" aria-live="polite"></p>
            </form>
            <p className="alt">
              <span>{text("notsure")}</span> <a href={href("/expeditions")}>{text("seeAll0")}</a>
            </p>
          </div>
        </div>
      </section>
      {slots.stats}
      <section className="section" aria-labelledby="exh">
        <div className="wrap">
          <div className="head">
            <h2 id="exh">
              <span>{text("exH1")}</span> <em>{text("exH2")}</em>
            </h2>
            <div className="hr">
              <p>{text("exP")}</p>
              <div className="hctl">
                <a className="btn" href={href("/expeditions")}>
                  <span>{text("seeAllEx")}</span>
                  <svg className="i">
                    <use href="#i-arrow"></use>
                  </svg>
                </a>
                <div className="sctl" data-for="exslider" hidden>
                  <button type="button" data-dir="-1" aria-label={t("prevA")}>
                    <svg className="i">
                      <use href="#i-left"></use>
                    </svg>
                  </button>
                  <button type="button" data-dir="1" aria-label={t("nextA")}>
                    <svg className="i">
                      <use href="#i-right"></use>
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>
          <div className="slider" id="exslider" role="region" aria-label={t("exA")} tabIndex={0}>
            {slots.trips}
          </div>
        </div>
      </section>
      <section className="section soft" aria-labelledby="cph">
        <div className="wrap">
          <div className="head">
            <h2 id="cph">
              <span>{text("cH1")}</span> <em>{text("cH2")}</em>
            </h2>
            <div className="hr">
              <p>{text("cP")}</p>
              <div className="hctl">
                <a className="btn" href={href("/campaigns")}>
                  <span>{text("seeAllC")}</span>
                  <svg className="i">
                    <use href="#i-arrow"></use>
                  </svg>
                </a>
                <div className="sctl" data-for="campslider" hidden>
                  <button type="button" data-dir="-1" aria-label={t("prevA")}>
                    <svg className="i">
                      <use href="#i-left"></use>
                    </svg>
                  </button>
                  <button type="button" data-dir="1" aria-label={t("nextA")}>
                    <svg className="i">
                      <use href="#i-right"></use>
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>
          <div className="slider" id="campslider" role="region" aria-label={t("cA")} tabIndex={0}>
            {slots.campaigns}
          </div>
        </div>
      </section>
      {slots.documentation}
      <section className="section dark" aria-labelledby="hwh">
        <div className="wrap">
          <div className="head">
            <h2 id="hwh">{text("hwH")}</h2>
          </div>
          <ol className="steps" id="steps" tabIndex={0} aria-label="Langkah">
            <li>
              <div className="sp">
                <img src={t("media_st1a")} alt={t("st1a")} loading="lazy" width="700" height="525" />
                <span className="n">1</span>
              </div>
              <div className="tx">
                <h3>{text("st1h")}</h3>
                <p>{text("st1p")}</p>
              </div>
            </li>
            <li>
              <div className="sp">
                <img src={t("media_st2a")} alt={t("st2a")} loading="lazy" width="700" height="525" />
                <span className="n">2</span>
              </div>
              <div className="tx">
                <h3>{text("st2h")}</h3>
                <p>{text("st2p")}</p>
              </div>
            </li>
            <li>
              <div className="sp">
                <img src={t("media_st3a")} alt={t("st3a")} loading="lazy" width="700" height="525" />
                <span className="n">3</span>
              </div>
              <div className="tx">
                <h3>{text("st3h")}</h3>
                <p>{text("st3p")}</p>
              </div>
            </li>
            <li>
              <div className="sp">
                <img src={t("media_st4a")} alt={t("st4a")} loading="lazy" width="700" height="525" />
                <span className="n">4</span>
              </div>
              <div className="tx">
                <h3>{text("st4h")}</h3>
                <p>{text("st4p")}</p>
              </div>
            </li>
          </ol>
          <div className="sctl cen sonly" data-for="steps" hidden>
            <button type="button" data-dir="-1" aria-label={t("prevA")}>
              <svg className="i">
                <use href="#i-left"></use>
              </svg>
            </button>
            <button type="button" data-dir="1" aria-label={t("nextA")}>
              <svg className="i">
                <use href="#i-right"></use>
              </svg>
            </button>
          </div>
        </div>
      </section>
      <section className="section" aria-labelledby="sbh">
        <div className="wrap sgrid">
          <div>
            <h2 id="sbh">
              <span>{text("sbH1")}</span> <em>{text("sbH2")}</em>
            </h2>
            <p className="lead">{text("sbP")}</p>
            <a className="btn" href={href("/expeditions")}>
              <span>{text("sbCta")}</span>
              <svg className="i">
                <use href="#i-arrow"></use>
              </svg>
            </a>
          </div>
          <div className="collage">
            <button type="button" className="gi" data-group="sb">
              <img src={t("media_sb1")} alt={t("sb1")} loading="lazy" />
              <span className="cap">{text("sb1")}</span>
            </button>
            <button type="button" className="gi" data-group="sb">
              <img src={t("media_sb2")} alt={t("sb2")} loading="lazy" />
              <span className="cap">{text("sb2")}</span>
            </button>
            <button type="button" className="gi" data-group="sb">
              <img src={t("media_sb3")} alt={t("sb3")} loading="lazy" />
              <span className="cap">{text("sb3")}</span>
            </button>
            <button type="button" className="gi" data-group="sb">
              <img
                src={t("media_sb4")}
                alt={t("sb4")}
                loading="lazy"
                style={{ objectPosition: "50% 40%" } as React.CSSProperties}
              />
              <span className="cap">{text("sb4")}</span>
            </button>
          </div>
        </div>
      </section>
      {slots.reviews}
      <section className="section soft" aria-labelledby="gkh">
        <div className="wrap">
          <div className="head">
            <h2 id="gkh">{text("gkH")}</h2>
            <div className="hr">
              <p>{text("gkP")}</p>
            </div>
          </div>
          {slots.gallery}
        </div>
      </section>
      <section className="cta-band" aria-labelledby="cth">
        <img src="/terumbu/20261207/cta-bg.jpg" alt="" aria-hidden="true" loading="lazy" />
        <div className="wrap big-cta">
          <h2 id="cth">
            <span>{text("ctH1")}</span> <em>{text("ctH2")}</em>
          </h2>
          <p>{text("ctP")}</p>
          <a
            className="btn lime"
            href="https://wa.me/6281284505927?text=Halo%20Terumbu!%0ASaya%20ingin%20membahas%20kolaborasi%20konservasi."
            rel="noopener"
          >
            <span>{text("ctCta")}</span>
            <svg className="i">
              <use href="#i-arrow"></use>
            </svg>
          </a>
        </div>
      </section>
      <div className="sticky" id="sticky">
        <a className="btn block" href="#search" id="stickyBtn">
          <span>{text("search")}</span>
          <svg className="i">
            <use href="#i-arrow"></use>
          </svg>
        </a>
      </div>
    </div>
  );
}
