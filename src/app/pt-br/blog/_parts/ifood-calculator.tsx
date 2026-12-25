"use client";

import { useId, useState } from "react";

const number = (typed: string, max: number) => Math.min(Math.max(0, Number(typed.replace(",", ".")) || 0), max);
const reais = (value: number) => value.toLocaleString("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 });

/**
 * Published table rates for 2026, the same as the table in the delivery guide. The real rate is in
 * each restaurant's contract, so the percentages can be changed.
 */
const plans = {
  basico: { label: "Plano Básico (você entrega)", commission: "12", monthly: 110 },
  entrega: { label: "Plano Entrega (entregador do iFood)", commission: "23", monthly: 150 },
} as const;
const MONTHLY_FEE_FROM = 1800;

/** What a restaurant pays iFood a month, and what it keeps on the orders it moves to WhatsApp. */
export function IfoodCalculator() {
  const id = useId();
  const [plan, setPlan] = useState<keyof typeof plans>("basico");
  const [orders, setOrders] = useState("400");
  const [ticket, setTicket] = useState("60");
  const [commission, setCommission] = useState<string>(plans.basico.commission);
  const [online, setOnline] = useState("80");
  const [moved, setMoved] = useState("20");

  const sales = number(orders, 1_000_000) * number(ticket, 100_000);
  const fees = (sales * number(commission, 100)) / 100 + (sales * number(online, 100) * 3.2) / 10_000;
  const monthly = sales > MONTHLY_FEE_FROM ? plans[plan].monthly : 0;
  const total = fees + monthly;
  const share = number(moved, 100);

  const fields = [
    { key: "orders", label: "Pedidos pelo iFood por mês", value: orders, set: setOrders, step: 50, max: undefined },
    { key: "ticket", label: "Ticket médio (R$)", value: ticket, set: setTicket, step: 5, max: undefined },
    { key: "commission", label: "Comissão do seu contrato (%)", value: commission, set: setCommission, step: 1, max: 100 },
    { key: "online", label: "Pedidos pagos pelo app (%)", value: online, set: setOnline, step: 5, max: 100 },
    { key: "moved", label: "Pedidos que você leva para o WhatsApp (%)", value: moved, set: setMoved, step: 5, max: 100 },
  ];

  return (
    <div className="post-calc">
      <div className="post-calc-form">
        <label htmlFor={`${id}-plan`}>Plano</label>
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
        <span>Você paga ao iFood</span>
        <strong>{reais(total)}</strong>
        <span>
          por mês: comissão, 3,2% sobre os pedidos pagos pelo app
          {monthly ? ` e mensalidade de ${reais(monthly)}` : ""}. São {reais(total * 12)} por ano, sem contar
          promoções e anúncios.
        </span>
        <span className="post-calc-ours">
          Levando {share}% dos pedidos para o WhatsApp, você deixa de pagar {reais((fees * share) / 100)} por mês
        </span>
      </output>
    </div>
  );
}
