/* eslint-disable @next/next/no-img-element */
import type { PageText } from "../content";
import "./expeditions.css";

export default function Template({
  copy,
  slots,
}: {
  copy: PageText;
  slots: Record<"catalog" | "gallery", React.ReactNode>;
}) {
  const { t, text } = copy;
  return (
    <div className="ocean ocean-expeditions pg-list">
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
      </svg>
      <section className="hero" aria-labelledby="h1">
        <img
          className="hbg"
          src={t("media_heroalt")}
          alt={t("heroalt")}
          width="1280"
          height="960"
          fetchPriority="high"
        />
        <div className="wrap">
          <h1 id="h1">{text("h1")}</h1>
          <p className="sub">{text("sub")}</p>
          <div className="hact">
            <a className="btn lime" href="#expeditions">
              <span>{text("seeAll")}</span>
              <svg className="i">
                <use href="#i-down"></use>
              </svg>
            </a>
            <a
              className="btn ghost"
              href="https://wa.me/6281284505927?text=Halo%20Terumbu!%0ASaya%20ingin%20membuat%20trip%20sesuai%20keinginan%20saya."
              rel="noopener"
            >
              <span>{text("custom")}</span>
            </a>
          </div>
        </div>
      </section>
      <section className="section" id="expeditions" aria-labelledby="cath">
        <div className="wrap">
          <div className="head">
            <h2 id="cath">{text("catH")}</h2>
            <p>{text("catP")}</p>
          </div>
          {slots.catalog}
          <div className="custom" id="custom">
            <img src="/terumbu/20261207/cta-bg.jpg" alt="" aria-hidden="true" loading="lazy" />
            <div>
              <h3>{text("cuH")}</h3>
              <p>{text("cuP")}</p>
            </div>
            <a
              className="btn lime"
              href="https://wa.me/6281284505927?text=Halo%20Terumbu!%0ASaya%20ingin%20membuat%20trip%20sesuai%20keinginan%20saya."
              rel="noopener"
            >
              <span>{text("custom")}</span>
              <svg className="i">
                <use href="#i-arrow"></use>
              </svg>
            </a>
          </div>
        </div>
      </section>
      <section className="section soft" id="approach" aria-labelledby="ph">
        <div className="wrap pgrid">
          <div>
            <h2 id="ph">
              <span>{text("pH1")}</span> <em>{text("pH2")}</em>
            </h2>
            <p className="lead">{text("pP")}</p>
            <div className="pphoto">
              <img src={t("media_pAlt")} alt={t("pAlt")} loading="lazy" />
            </div>
          </div>
          <div className="pl" id="pl" tabIndex={0} aria-label={t("plA")}>
            <article>
              <div className="ic">
                <svg className="i">
                  <use href="#i-guide"></use>
                </svg>
              </div>
              <h3>{text("p1h")}</h3>
              <p>{text("p1p")}</p>
            </article>
            <article>
              <div className="ic">
                <svg className="i">
                  <use href="#i-wave"></use>
                </svg>
              </div>
              <h3>{text("p2h")}</h3>
              <p>{text("p2p")}</p>
            </article>
            <article>
              <div className="ic">
                <svg className="i">
                  <use href="#i-shield"></use>
                </svg>
              </div>
              <h3>{text("p3h")}</h3>
              <p>{text("p3p")}</p>
            </article>
            <article>
              <div className="ic">
                <svg className="i">
                  <use href="#i-book"></use>
                </svg>
              </div>
              <h3>{text("p4h")}</h3>
              <p>{text("p4p")}</p>
            </article>
          </div>
          <div className="plctl">
            <div className="sctl cen" data-for="pl" hidden>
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
      </section>
      <section className="section" aria-labelledby="bkh">
        <div className="wrap">
          <div className="head">
            <h2 id="bkh">{text("bkH")}</h2>
            <p>{text("bkP")}</p>
          </div>
          <ol className="steps" id="steps" tabIndex={0} aria-label={t("stA")}>
            <li>
              <span className="n">1</span>
              <h3>{text("b1h")}</h3>
              <p>{text("b1p")}</p>
            </li>
            <li>
              <span className="n">2</span>
              <h3>{text("b2h")}</h3>
              <p>{text("b2p")}</p>
            </li>
            <li>
              <span className="n">3</span>
              <h3>{text("b3h")}</h3>
              <p>{text("b3p")}</p>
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
      <section className="section soft" aria-labelledby="glh">
        <div className="wrap">
          <div className="head">
            <h2 id="glh">{text("glH")}</h2>
            <p>{text("glP")}</p>
          </div>
          {slots.gallery}
        </div>
      </section>
      <section className="cta-band" id="contact" aria-labelledby="cth">
        <img src="/terumbu/20261207/cta-bg.jpg" alt="" aria-hidden="true" loading="lazy" />
        <div className="wrap big-cta">
          <h2 id="cth">{text("ctH")}</h2>
          <p>{text("ctP")}</p>
          <a
            className="btn lime"
            href="https://wa.me/6281284505927?text=Hai%20Terumbu%2C%20kami%20tertarik%20merencanakan%20ekspedisi%20konservasi."
            rel="noopener"
          >
            <span>{text("ctCta")}</span>
            <svg className="i">
              <use href="#i-arrow"></use>
            </svg>
          </a>
        </div>
      </section>
      <section className="section" id="faq" aria-labelledby="fqh">
        <div className="wrap faqg" id="faqg">
          <div className="lead">
            <h2 id="fqh">{text("fqH")}</h2>
            <p>{text("fqP")}</p>
            <a
              className="btn sec"
              href="https://wa.me/6281284505927?text=Halo%20Terumbu!%0ASaya%20punya%20pertanyaan%20tentang%20ekspedisi."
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
            <details className="more">
              <summary>
                <span>{text("fq7q")}</span>
              </summary>
              <p>{text("fq7a")}</p>
            </details>
            <details className="more">
              <summary>
                <span>{text("fq8q")}</span>
              </summary>
              <p>{text("fq8a")}</p>
            </details>
            <details className="more">
              <summary>
                <span>{text("fq9q")}</span>
              </summary>
              <p>{text("fq9a")}</p>
            </details>
            <details className="more">
              <summary>
                <span>{text("fq10q")}</span>
              </summary>
              <p>{text("fq10a")}</p>
            </details>
            <details className="more">
              <summary>
                <span>{text("fq11q")}</span>
              </summary>
              <p>{text("fq11a")}</p>
            </details>
            <details className="more">
              <summary>
                <span>{text("fq12q")}</span>
              </summary>
              <p>{text("fq12a")}</p>
            </details>
            <details className="more">
              <summary>
                <span>{text("fq13q")}</span>
              </summary>
              <p>{text("fq13a")}</p>
            </details>
            <details className="more">
              <summary>
                <span>{text("fq14q")}</span>
              </summary>
              <p>{text("fq14a")}</p>
            </details>
            <details className="more">
              <summary>
                <span>{text("fq15q")}</span>
              </summary>
              <p>{text("fq15a")}</p>
            </details>
            <button type="button" className="btn sec faqmore" id="faqmore">
              <span>{text("fqMore")}</span>
            </button>
          </div>
        </div>
      </section>
      <div className="sticky" id="sticky">
        <a
          className="btn block"
          href="https://wa.me/6281284505927?text=Hai%20Terumbu%2C%20kami%20tertarik%20merencanakan%20ekspedisi%20konservasi."
          rel="noopener"
        >
          <svg className="i">
            <use href="#i-chat"></use>
          </svg>
          <span>{text("ctCta")}</span>
        </a>
      </div>
    </div>
  );
}
