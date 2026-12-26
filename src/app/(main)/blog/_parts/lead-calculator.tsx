"use client";

import { useId, useState } from "react";

const count = (typed: string, max: number) => Math.min(Math.max(0, Number(typed) || 0), max);
const amount = (value: number) => value.toLocaleString("en-US", { maximumFractionDigits: value < 10 ? 2 : 0 });

/** What missed chats add to the ad cost of a customer, in whatever currency its numbers are in. */
export function LeadCalculator() {
  const id = useId();
  const [spend, setSpend] = useState("500");
  const [chats, setChats] = useState("100");
  const [missed, setMissed] = useState("30");
  const [buy, setBuy] = useState("10");
  const spent = count(spend, 100_000_000);
  const missedShare = count(missed, 100) / 100;
  const buyers = (count(chats, 10_000_000) * count(buy, 100)) / 100;
  const perCustomer = (customers: number) => (customers > 0 ? amount(spent / customers) : "–");

  const fields = [
    { key: "spend", label: "Ad spend a month", value: spend, set: setSpend, step: 50, max: undefined },
    { key: "chats", label: "Chats your ads bring", value: chats, set: setChats, step: 10, max: undefined },
    { key: "missed", label: "Chats answered too late or never (%)", value: missed, set: setMissed, step: 5, max: 100 },
    { key: "buy", label: "Answered chats that buy (%)", value: buy, set: setBuy, step: 1, max: 100 },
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
        <span>Ad money spent on chats you missed</span>
        <strong>{amount(spent * missedShare)}</strong>
        <span>a month. Each customer costs you {perCustomer(buyers * (1 - missedShare))} in ads</span>
        <span className="post-calc-ours">Answer every chat: {perCustomer(buyers)} per customer</span>
      </output>
    </div>
  );
}
