"use client";

import { useId, useState, type ReactNode } from "react";

const number = (typed: string, max = 1_000_000_000) => Math.min(Math.max(0, Number(typed) || 0), max);
const naira = (value: number) => `₦${Math.round(value).toLocaleString("en-NG")}`;

type Field = { label: string; start: string; step: number; max?: number };

/** A choice that fills one of the number inputs, and the inputs themselves. The result comes from what is typed. */
function Calculator({ choice, fields, children }: {
  choice: { label: string; fills: number; options: { label: string; value: string }[]; start: number };
  fields: Field[];
  children: (values: number[]) => ReactNode;
}) {
  const id = useId();
  const [chosen, setChosen] = useState(choice.start);
  const [typed, setTyped] = useState(() => fields.map((field) => field.start));
  const fill = (at: number, value: string) => setTyped(typed.map((old, i) => (i === at ? value : old)));
  return (
    <div className="post-calc">
      <div className="post-calc-form">
        <label htmlFor={`${id}-choice`}>{choice.label}</label>
        <select
          id={`${id}-choice`}
          value={chosen}
          onChange={(event) => {
            const at = Number(event.target.value);
            setChosen(at);
            fill(choice.fills, choice.options[at].value);
          }}
        >
          {choice.options.map(({ label }, i) => <option key={label} value={i}>{label}</option>)}
        </select>
        {fields.map((field, i) => (
          <div key={field.label} className="post-calc-field">
            <label htmlFor={`${id}-${i}`}>{field.label}</label>
            <input
              id={`${id}-${i}`}
              type="number"
              inputMode="decimal"
              min={0}
              max={field.max}
              step={field.step}
              value={typed[i]}
              onChange={(event) => fill(i, event.target.value)}
            />
          </div>
        ))}
      </div>
      <output htmlFor={[`${id}-choice`, ...fields.map((_, i) => `${id}-${i}`)].join(" ")}>
        {children(typed.map((value, i) => number(value, fields[i].max)))}
      </output>
    </div>
  );
}

/** The tiers on Chowdeck's help page, the same as the table in the guide. */
export function ChowdeckCalculator() {
  return (
    <Calculator
      choice={{
        label: "Your Chowdeck tier",
        fills: 2,
        start: 1,
        options: [
          { label: "Basic (15%)", value: "15" },
          { label: "Premium (20%)", value: "20" },
          { label: "Agba (30%)", value: "30" },
        ],
      }}
      fields={[
        { label: "App orders a month", start: "300", step: 10 },
        { label: "Average order (₦)", start: "5000", step: 500 },
        { label: "Your commission (%)", start: "20", step: 1, max: 100 },
        { label: "Orders you move to WhatsApp (%)", start: "20", step: 5, max: 100 },
      ]}
    >
      {([orders, order, rate, moved]) => {
        const commission = (orders * order * rate) / 100;
        return (
          <>
            <span>Commission you pay</span>
            <strong>{naira(commission)}</strong>
            <span>a month, or {naira(commission * 12)} a year. You keep {naira(order * (1 - rate / 100))} on each order</span>
            <span className="post-calc-ours">
              Move {moved}% to WhatsApp: keep {naira((commission * moved) / 100)} more a month, before delivery
            </span>
          </>
        );
      }}
    </Calculator>
  );
}

/** What a new tenant pays in the first year. */
export function PackageCalculator() {
  return (
    <Calculator
      choice={{
        label: "Agency fee",
        fills: 1,
        start: 0,
        options: [
          { label: "Most allowed today (10%)", value: "10" },
          { label: "If the new Lagos bill is signed (5%)", value: "5" },
        ],
      }}
      fields={[
        { label: "Rent for one year (₦)", start: "2000000", step: 50_000 },
        { label: "Agency fee (%)", start: "10", step: 1, max: 100 },
        { label: "Agreement or legal fee (%)", start: "10", step: 1, max: 100 },
        { label: "Caution, if the landlord asks (₦)", start: "0", step: 10_000 },
        { label: "Service charge (₦)", start: "0", step: 10_000 },
      ]}
    >
      {([rent, agency, agreement, caution, service]) => {
        const fees = (rent * (agency + agreement)) / 100;
        return (
          <>
            <span>Total package</span>
            <strong>{naira(rent + fees + caution + service)}</strong>
            <span>
              Agency {naira((rent * agency) / 100)}, agreement {naira((rent * agreement) / 100)}, caution {naira(caution)}, service
              charge {naira(service)}
            </span>
            <span className="post-calc-ours">From the second year: {naira(rent + service)}, if the rent stays the same</span>
          </>
        );
      }}
    </Calculator>
  );
}
