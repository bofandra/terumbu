/* eslint-disable @next/next/no-img-element */
import type { PageText } from "../content";
import "./campaigns.css";

export default function Template({
  copy,
  slots,
  allOpen,
}: {
  allOpen: boolean;
  copy: PageText;
  slots: Record<"catalog", React.ReactNode>;
}) {
  const { t, text, href } = copy;
  return (
    <div className="ocean ocean-campaigns pg-campaigns">
      <svg width="0" height="0" style={{ position: "absolute" } as React.CSSProperties} aria-hidden="true">
        <symbol id="i-arrow" viewBox="0 0 24 24">
          <path d="M5 12h14M13 6l6 6-6 6"></path>
        </symbol>
        <symbol id="i-down" viewBox="0 0 24 24">
          <path d="M12 5v14M6 13l6 6 6-6"></path>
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
        <symbol id="i-filter" viewBox="0 0 24 24">
          <path d="M4 6h16M7 12h10M10 18h4"></path>
        </symbol>
        <symbol id="i-search" viewBox="0 0 24 24">
          <circle cx="11" cy="11" r="7"></circle>
          <path d="m20 20-4-4"></path>
        </symbol>
        <symbol id="i-users" viewBox="0 0 24 24">
          <circle cx="9" cy="8" r="3.5"></circle>
          <path d="M2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6M16 4.8a3.5 3.5 0 0 1 0 6.4M18 14.4c2.2.7 3.5 2.6 3.5 5.6"></path>
        </symbol>
        <symbol id="i-clock" viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="9"></circle>
          <path d="M12 7v5l3 2"></path>
        </symbol>
        <symbol id="i-check" viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="9"></circle>
          <path d="m8 12.5 2.8 2.8L16 9.5"></path>
        </symbol>
        <symbol id="i-cal" viewBox="0 0 24 24">
          <rect x="3.5" y="5" width="17" height="15" rx="3"></rect>
          <path d="M8 3v4M16 3v4M3.5 10h17"></path>
        </symbol>
        <symbol id="i-guide" viewBox="0 0 24 24">
          <circle cx="12" cy="8" r="3"></circle>
          <path d="M5 20c.7-3.2 3.1-5 7-5s6.3 1.8 7 5"></path>
          <path d="M19 5.5 21 7l-2 1.5"></path>
        </symbol>
        <symbol id="i-wave" viewBox="0 0 24 24">
          <path d="M3 15c2.2-3 4.4-3 6.7 0s4.5 3 6.7 0 4.4-3 6.6 0"></path>
          <path d="M5 19c2-2.5 4-2.5 6 0s4 2.5 6 0 4-2.5 6 0"></path>
          <path d="M17 4v4M15 6h4"></path>
        </symbol>
        <symbol id="i-shield" viewBox="0 0 24 24">
          <path d="m12 3 7 3v5c0 4.5-2.8 7.8-7 10-4.2-2.2-7-5.5-7-10V6l7-3Z"></path>
          <path d="m8.5 12 2.2 2.2 4.8-5"></path>
        </symbol>
        <symbol id="i-book" viewBox="0 0 24 24">
          <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5v-15Z"></path>
          <path d="M4 20.5A2.5 2.5 0 0 1 6.5 18H20"></path>
          <path d="M8 8h8M8 12h5"></path>
        </symbol>
        <symbol id="i-chat" viewBox="0 0 24 24">
          <path d="M4 5h16v11H9l-5 4V5z"></path>
        </symbol>
        <symbol id="i-pin" viewBox="0 0 24 24">
          <path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11Z"></path>
          <circle cx="12" cy="10" r="2.3"></circle>
        </symbol>
        <symbol id="i-target" viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="9"></circle>
          <circle cx="12" cy="12" r="5"></circle>
          <circle cx="12" cy="12" r="1.2"></circle>
        </symbol>
        <symbol id="i-heart" viewBox="0 0 24 24">
          <path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.4a4.3 4.3 0 0 1 7.5 2.4C19.5 15.4 12 20 12 20Z"></path>
        </symbol>
        <symbol id="i-build" viewBox="0 0 24 24">
          <rect x="4" y="3" width="10" height="18" rx="1.5"></rect>
          <path d="M14 9h5a1 1 0 0 1 1 1v11h-6M8 7h2M8 11h2M8 15h2"></path>
        </symbol>
        <symbol id="i-map" viewBox="0 0 24 24">
          <path d="m3 6 6-2 6 2 6-2v14l-6 2-6-2-6 2V6Z"></path>
          <path d="M9 4v14M15 6v14"></path>
        </symbol>
        <symbol id="i-boat" viewBox="0 0 24 24">
          <path d="M3 16h18l-2.5 4h-13L3 16ZM12 3v10M12 4c3 1.5 5 5 5 9h-5"></path>
        </symbol>
      </svg>
      <section className="hero chero" aria-labelledby="h1">
        <img
          className="hbg"
          src={t("media_heroalt")}
          alt={t("heroalt")}
          width="1100"
          height="825"
          fetchPriority="high"
        />
        <div className="wrap">
          <h1 id="h1">{text("h1")}</h1>
          <p className="sub">{text("sub")}</p>
          <div className="hact">
            <a className="btn lime" href="#campaigns">
              <span>{text("seeAll")}</span>
              <svg className="i">
                <use href="#i-down"></use>
              </svg>
            </a>
          </div>
        </div>
      </section>
      <section className="section" id="campaigns" aria-labelledby="cath">
        <div className="wrap">
          <div className="head">
            <h2 id="cath">
              {allOpen ? text("catH") : copy.locale === "id" ? "Kampanye konservasi" : "Conservation campaigns"}
            </h2>
            <p>{text("catP")}</p>
          </div>
          {slots.catalog}
        </div>
      </section>
      <section className="section soft" id="how" aria-labelledby="hwh">
        <div className="wrap">
          <div className="head">
            <h2 id="hwh">{text("hwH")}</h2>
            <p>{text("hwP")}</p>
          </div>
          <ol className="steps" id="steps">
            <li>
              <div className="n">1</div>
              <h3>{text("s1h")}</h3>
              <p>{text("s1p")}</p>
            </li>
            <li>
              <div className="n">2</div>
              <h3>{text("s2h")}</h3>
              <p>{text("s2p")}</p>
            </li>
            <li>
              <div className="n">3</div>
              <h3>{text("s3h")}</h3>
              <p>{text("s3p")}</p>
            </li>
          </ol>
          <div className="sctl cen" data-for="steps" hidden>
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
      <section className="section" aria-labelledby="wyh">
        <div className="wrap">
          <div className="head">
            <h2 id="wyh">{text("wyH")}</h2>
            <p>{text("wyP")}</p>
          </div>
          <div className="ways" id="ways">
            <a className="way" href={href("/expeditions")}>
              <div className="ph">
                <img src={t("media_w1alt")} alt={t("w1alt")} loading="lazy" />
              </div>
              <div className="tx">
                <h3>{text("w1h")}</h3>
                <p>{text("w1p")}</p>
                <span className="go">
                  <span>{text("w1g")}</span>
                  <svg className="i">
                    <use href="#i-arrow"></use>
                  </svg>
                </span>
              </div>
            </a>
            <a
              className="way"
              href="https://wa.me/6281284505927?text=Halo%20Terumbu!%0ASaya%20ingin%20membahas%20dukungan%20kampanye%20untuk%20perusahaan%20kami."
              rel="noopener"
            >
              <div className="ph">
                <img src={t("media_w2alt")} alt={t("w2alt")} loading="lazy" />
              </div>
              <div className="tx">
                <h3>{text("w2h")}</h3>
                <p>{text("w2p")}</p>
                <span className="go">
                  <span>{text("w2g")}</span>
                  <svg className="i">
                    <use href="#i-arrow"></use>
                  </svg>
                </span>
              </div>
            </a>
            <a className="way" href={href("/impact-map")}>
              <div className="ph">
                <img src={t("media_w3alt")} alt={t("w3alt")} loading="lazy" />
              </div>
              <div className="tx">
                <h3>{text("w3h")}</h3>
                <p>{text("w3p")}</p>
                <span className="go">
                  <span>{text("w3g")}</span>
                  <svg className="i">
                    <use href="#i-arrow"></use>
                  </svg>
                </span>
              </div>
            </a>
          </div>
          <div className="sctl cen" data-for="ways" hidden>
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
      <section className="cta-band" id="contact" aria-labelledby="cth">
        <img src="/terumbu/20261207/cta-bg.jpg" alt="" aria-hidden="true" loading="lazy" />
        <div className="wrap">
          <div className="big-cta">
            <h2 id="cth">{text("ctH")}</h2>
            <p>{text("ctP")}</p>
            <a
              className="btn lime"
              href="https://wa.me/6281284505927?text=Hai%20Terumbu%2C%20saya%20ingin%20mendukung%20kampanye%20konservasi."
              rel="noopener"
            >
              <svg className="i">
                <use href="#i-chat"></use>
              </svg>
              <span>{text("ctCta")}</span>
            </a>
          </div>
        </div>
      </section>
      <section className="section" id="faq" aria-labelledby="fqH">
        <div className="wrap faqg" id="faqg">
          <div className="lead">
            <h2 id="fqH">{text("fqH")}</h2>
            <p>{text("fqP")}</p>
            <a
              className="btn sec"
              href="https://wa.me/6281284505927?text=Halo%20Terumbu!%0ASaya%20punya%20pertanyaan%20tentang%20kampanye."
              rel="noopener"
            >
              <svg className="i">
                <use href="#i-chat"></use>
              </svg>
              <span>{text("fqCta")}</span>
            </a>
          </div>
          <div>
            <details>
              <summary>
                <span>{text("fq1q")}</span>
              </summary>
              <p>{text("fq1a")}</p>
            </details>
            <details>
              <summary>
                <span>{text("fq2q")}</span>
              </summary>
              <p>{text("fq2a")}</p>
            </details>
            <details>
              <summary>
                <span>{text("fq3q")}</span>
              </summary>
              <p>{text("fq3a")}</p>
            </details>
            <details>
              <summary>
                <span>{text("fq4q")}</span>
              </summary>
              <p>{text("fq4a")}</p>
            </details>
            <details>
              <summary>
                <span>{text("fq5q")}</span>
              </summary>
              <p>{text("fq5a")}</p>
            </details>
            <details className="more">
              <summary>
                <span>{text("fq6q")}</span>
              </summary>
              <p>{text("fq6a")}</p>
            </details>
            <button type="button" className="btn sec faqmore" id="faqmore">
              {text("fqMore")}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
