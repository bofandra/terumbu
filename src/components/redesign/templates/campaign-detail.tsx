import type { PageText } from "../content";
import "./campaign-detail.css";

export default function Template({
  copy,
  slots,
  canDonate,
}: {
  canDonate: boolean;
  copy: PageText;
  slots: Record<"amount" | "aside" | "cta" | "evd" | "faq" | "hero" | "imp" | "rel" | "sum" | "trn", React.ReactNode>;
}) {
  const { t, text } = copy;
  return (
    <div className="ocean ocean-campaign-detail pg-campaign-detail">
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
        <symbol id="i-doc" viewBox="0 0 24 24">
          <path d="M7 3h8l4 4v14H7V3ZM15 3v4h4M10 12h6M10 16h6"></path>
        </symbol>
        <symbol id="i-coral" viewBox="0 0 24 24">
          <path d="M12 21V4M12 14c-3 0-5-2-5-5V5M12 11c3 0 5-2 5-5V4M12 17c-2.5 0-4-1.2-4.5-3"></path>
        </symbol>
        <symbol id="i-cam" viewBox="0 0 24 24">
          <rect x="3" y="7" width="18" height="13" rx="3"></rect>
          <circle cx="12" cy="13.5" r="3.5"></circle>
          <path d="m8 7 1.5-3h5L16 7"></path>
        </symbol>
        <symbol id="i-plus" viewBox="0 0 24 24">
          <path d="M12 5v14M5 12h14"></path>
        </symbol>
      </svg>
      {slots.hero}
      <div className="wrap kd">
        {slots.aside}
        <div className="kmain">
          <nav className="subnav" id="subnav" aria-label={t("secA")}>
            <div className="in">
              <a href="#sum" aria-current="true">
                {text("nSum")}
              </a>
              <a href="#imp">{text("nImp")}</a>
              <a href="#evd">{text("nEvd")}</a>
              <a href="#trn">{text("nTrn")}</a>
            </div>
          </nav>
          <section className="ksec" id="sum" aria-labelledby="sumH">
            {slots.sum}
          </section>
          <section className="ksec" id="imp" aria-labelledby="impH">
            {slots.imp}
          </section>
          <section className="ksec" id="evd" aria-labelledby="evH">
            {slots.evd}
          </section>
          <section className="ksec" id="trn" aria-labelledby="trH">
            {slots.trn}
          </section>
          <section className="ksec" id="rel" aria-labelledby="rlH">
            {slots.rel}
          </section>
        </div>
      </div>
      {slots.cta}
      {slots.faq}
      <div className="kbar" id="kbar">
        <div className="sp">
          <small>{text("barFrom")}</small>
          <strong>{slots.amount}</strong>
        </div>
        <a className="btn" href={canDonate ? "#donate" : "#trn"}>
          <svg className="i">
            <use href="#i-heart"></use>
          </svg>
          <span>{text(canDonate ? "donate" : "nTrn")}</span>
        </a>
      </div>
    </div>
  );
}
