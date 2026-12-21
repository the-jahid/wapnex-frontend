"use client";

import { useId, useState } from "react";

const count = (typed: string, max: number) => Math.min(Math.max(0, Number(typed) || 0), max);
const amount = (value: number) => Math.round(value).toLocaleString("en-US");

/** What a restaurant pays delivery apps in commission, in whatever currency its numbers are in. */
export function CommissionCalculator() {
  const id = useId();
  const [orders, setOrders] = useState("600");
  const [orderValue, setOrderValue] = useState("400");
  const [rate, setRate] = useState("25");
  const [moved, setMoved] = useState("20");
  const monthly = (count(orders, 1_000_000) * count(orderValue, 10_000_000) * count(rate, 100)) / 100;
  const share = count(moved, 100);

  const fields = [
    { key: "orders", label: "Delivery app orders a month", value: orders, set: setOrders, step: 50, max: undefined },
    { key: "value", label: "Average order value", value: orderValue, set: setOrderValue, step: 50, max: undefined },
    { key: "rate", label: "Commission (%)", value: rate, set: setRate, step: 1, max: 100 },
    { key: "moved", label: "Orders you move to WhatsApp (%)", value: moved, set: setMoved, step: 5, max: 100 },
  ];

  return (
    <div className="post-calc">
      <div className="post-calc-form">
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
      <output htmlFor={fields.map((field) => `${id}-${field.key}`).join(" ")}>
        <span>Commission you pay the apps</span>
        <strong>{amount(monthly)}</strong>
        <span>a month, or {amount(monthly * 12)} a year, before tax and the discounts you fund</span>
        <span className="post-calc-ours">Move {share}% of orders to WhatsApp: keep {amount((monthly * share) / 100)} a month</span>
      </output>
    </div>
  );
}
