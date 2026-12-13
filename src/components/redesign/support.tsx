"use client";
import { useState } from "react";
import { Heart } from "lucide-react";
import { terumbuWhatsApp } from "@/lib/whatsapp";
import { calculateDonationImpact, isCoralImpactUnit } from "@/lib/impact-calculations";
import { convertDisplayAmount } from "@/lib/currency-display";
import { money } from "./money";
import type { DisplayCurrency, SupportedLocale } from "@/lib/user-preferences";
type Props = {
  locale: SupportedLocale;
  currency: DisplayCurrency;
  source: string;
  title: string;
  labels: Record<string, string>;
};
export function Book({
  locale,
  currency,
  source,
  title,
  labels: l,
  price,
  dates,
  departure,
  party,
}: {
  price: number;
  dates: { id: string; label: string; seats: number }[];
  departure?: string;
  party?: string;
} & Props) {
  const [choice, pick] = useState(dates.find((d) => d.id === departure)?.id ?? dates[0]?.id ?? "");
  const date = dates.find((d) => d.id === choice);
  const max = Math.min(12, date?.seats ?? 12);
  const [participants, change] = useState(Number(party) || 1);
  const count = Math.min(max, Math.max(1, Math.floor(participants)));
  const amount = money(price * count, source, currency);
  const today = new Date().toLocaleDateString("sv-SE", { timeZone: "Asia/Jakarta" });
  const href =
    !date && choice && choice < today
      ? undefined
      : terumbuWhatsApp("expedition", locale, [
          title,
          date?.label ?? choice,
          count + " " + (locale === "id" ? "peserta" : "travelers"),
          amount,
        ]);
  return (
    <>
      <h2 className="bkt">{l.bkT}</h2>
      <div id="bkF">
        <div className="f">
          <label htmlFor="bDate">{l.bDate}</label>
          {dates.length ? (
            <select id="bDate" value={choice} onChange={(e) => pick(e.target.value)}>
              {dates.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.label} · {d.seats} {locale === "id" ? "kursi" : "seats"}
                </option>
              ))}
            </select>
          ) : (
            <input id="bDate" min={today} type="date" value={choice} onChange={(e) => pick(e.target.value)} />
          )}
        </div>
        <div className="f">
          <label htmlFor="bPax">{l.bPaxL}</label>
          <div className="step">
            <button aria-label={l.minus} disabled={count <= 1} onClick={() => change(count - 1)}>
              −
            </button>
            <input
              id="bPax"
              type="number"
              min="1"
              max={max}
              value={count}
              onChange={(e) => change(Number(e.target.value))}
            />
            <button aria-label={l.plus} disabled={count >= max} onClick={() => change(count + 1)}>
              +
            </button>
          </div>
        </div>
        <p className="est">
          <span>{l.est}</span>
          <strong>{amount}</strong>
        </p>
        <a className="btn block lime" href={href}>
          {l.bGo} ↗
        </a>
        <p className="bnote">{l.bNote}</p>
      </div>
    </>
  );
}
export function Donate({
  locale,
  currency,
  source,
  title,
  labels: l,
  campaign,
  values,
}: Props & { campaign: Parameters<typeof calculateDonationImpact>[0]["campaign"]; values: number[] }) {
  const [selected, pick] = useState(values[1] ?? values[0]),
    [custom, edit] = useState("");
  const display = convertDisplayAmount(1, source, currency) === null ? (source as DisplayCurrency) : currency;
  const amount = selected || (convertDisplayAmount(Number(custom), display, source as DisplayCurrency) ?? 0);
  const valid = Number.isFinite(amount) && amount > 0 && (!custom || Number(custom) >= 1);
  const impact = calculateDonationImpact({ amount, currency: source, campaign });
  const context = [title, money(amount, source, display)];
  const id = locale === "id";
  return (
    <>
      <h2 className="dh">{l.dnT}</h2>
      <div className="amts" role="group" aria-label={l.amtA}>
        {values.map((v) => (
          <button
            key={v}
            aria-pressed={selected === v}
            onClick={() => {
              edit("");
              pick(v);
            }}
          >
            {money(v, source, currency)}
          </button>
        ))}
      </div>
      <label className="cust">
        <span>
          {l.other} ({display})
        </span>
        <input
          type="number"
          min="1"
          placeholder={l.phAmt}
          value={custom}
          onChange={(e) => {
            edit(e.target.value);
            pick(0);
          }}
        />
      </label>
      {valid && impact.impactUnitCount > 0 && (
        <p className="est">
          {l.estPre} {Number(impact.impactUnitCount.toFixed(2))} {impact.impactUnit}
        </p>
      )}
      <a
        className="btn block"
        aria-disabled={!valid}
        href={valid ? terumbuWhatsApp("donation", locale, context) : undefined}
      >
        <Heart className="i" />
        {l.donate}
      </a>
      {valid && isCoralImpactUnit(campaign.impactUnit) && (
        <a className="link" href={terumbuWhatsApp("adoption", locale, context)}>
          {id ? "Adopsi karang" : "Adopt coral"} ↗
        </a>
      )}
      <p className="dnote">
        {id
          ? "Konfirmasi nominal bersama tim melalui WhatsApp."
          : "Confirm your contribution with our team on WhatsApp."}
      </p>
    </>
  );
}
