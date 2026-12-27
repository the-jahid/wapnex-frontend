"use client";

import { useId, useState } from "react";

const number = (typed: string, max: number) => Math.min(Math.max(0, Number(typed.replace(",", ".")) || 0), max);
const pesos = (value: number) => value.toLocaleString("es-MX", { style: "currency", currency: "MXN", maximumFractionDigits: 0 });

const IVA = 0.16;
/**
 * The rates each app publishes for Mexico, the same as the table in the restaurant guide. Rappi
 * publishes none, so its box starts empty. The real rate is in each contract and can be typed in.
 */
const plans = {
  lite: { label: "Uber Eats Lite", commission: "25" },
  plus: { label: "Uber Eats Plus", commission: "27" },
  premium: { label: "Uber Eats Premium", commission: "29" },
  didi: { label: "DiDi Food", commission: "30" },
  rappi: { label: "Rappi", commission: "" },
} as const;

/** What a delivery app keeps a month, and what the restaurant keeps on the orders it moves to WhatsApp. */
export function DeliveryCalculator() {
  const id = useId();
  const [plan, setPlan] = useState<keyof typeof plans>("plus");
  const [orders, setOrders] = useState("300");
  const [ticket, setTicket] = useState("250");
  const [commission, setCommission] = useState<string>(plans.plus.commission);
  const [moved, setMoved] = useState("20");

  const sales = number(orders, 1_000_000) * number(ticket, 100_000);
  const fee = (sales * number(commission, 100)) / 100;
  const total = fee * (1 + IVA);
  const share = number(moved, 100);

  const fields = [
    { key: "orders", label: "Pedidos por la app al mes", value: orders, set: setOrders, step: 50, max: undefined },
    { key: "ticket", label: "Ticket promedio ($)", value: ticket, set: setTicket, step: 10, max: undefined },
    { key: "commission", label: "Comisión de tu contrato (%)", value: commission, set: setCommission, step: 1, max: 100 },
    { key: "moved", label: "Pedidos que pasas a WhatsApp (%)", value: moved, set: setMoved, step: 5, max: 100 },
  ];

  return (
    <div className="post-calc">
      <div className="post-calc-form">
        <label htmlFor={`${id}-plan`}>App y plan</label>
        <select
          id={`${id}-plan`}
          value={plan}
          onChange={(event) => {
            const chosen = event.target.value as keyof typeof plans;
            setPlan(chosen);
            setCommission(plans[chosen].commission);
          }}
        >
          {Object.entries(plans).map(([key, { label }]) => <option key={key} value={key}>{label}</option>)}
        </select>
        {fields.map((field) => (
          <div key={field.key} className="post-calc-field">
            <label htmlFor={`${id}-${field.key}`}>{field.label}</label>
            <input
              id={`${id}-${field.key}`}
              type="number"
              inputMode="decimal"
              min={0}
              max={field.max}
              step={field.step}
              value={field.value}
              onChange={(event) => field.set(event.target.value)}
            />
          </div>
        ))}
      </div>
      <output htmlFor={[`${id}-plan`, ...fields.map((field) => `${id}-${field.key}`)].join(" ")}>
        {commission.trim() ? (
          <>
            <span>Te descuentan</span>
            <strong>{pesos(total)}</strong>
            <span>
              al mes: {pesos(fee)} de comisión y {pesos(total - fee)} de IVA. Son {pesos(total * 12)} al año, sin contar
              promociones ni anuncios.
            </span>
            <span className="post-calc-ours">
              Si pasas {share}% de los pedidos a WhatsApp, te quedan {pesos((total * share) / 100)} más al mes, antes de pagar la entrega
            </span>
          </>
        ) : (
          <span>{plans[plan].label} no publica su comisión. Escribe la de tu contrato y aquí verás cuánto te descuentan.</span>
        )}
      </output>
    </div>
  );
}
