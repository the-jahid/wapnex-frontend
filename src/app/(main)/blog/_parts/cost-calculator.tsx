"use client";

import { useId, useState } from "react";
import { dollars, FREE_REPLIES, monthlyFee, perReply, serviceRates } from "./rates";

export function CostCalculator() {
  const id = useId();
  const [market, setMarket] = useState("United Kingdom");
  const [typed, setTyped] = useState("5000");
  const { rate, from2027 } = serviceRates.find((row) => row.market === market)!;
  const replies = Math.min(Math.max(0, Math.round(Number(typed) || 0)), 10_000_000);
  const charged = Math.max(0, replies - FREE_REPLIES);

  return (
    <div className="post-calc">
      <div className="post-calc-form">
        <label htmlFor={`${id}-market`}>Your customers are in</label>
        <select id={`${id}-market`} value={market} onChange={(event) => setMarket(event.target.value)}>
          {serviceRates.map((row) => <option key={row.market}>{row.market}</option>)}
        </select>
        <label htmlFor={`${id}-replies`}>Chatbot replies a month</label>
        <input
          id={`${id}-replies`}
          type="number"
          inputMode="numeric"
          min={0}
          step={500}
          value={typed}
          onChange={(event) => setTyped(event.target.value)}
        />
      </div>
      <output htmlFor={`${id}-market ${id}-replies`}>
        <span>Meta’s message fee</span>
        <strong>{dollars(monthlyFee(replies, rate))}</strong>
        <span>
          a month: {charged.toLocaleString("en-US")} charged replies × {perReply(rate)}, after {FREE_REPLIES.toLocaleString("en-US")} free ones
        </span>
        {from2027 !== undefined && (
          <span>From 1 January 2027: {dollars(monthlyFee(replies, from2027))} at {perReply(from2027)} each</span>
        )}
        <span className="post-calc-ours">With Wapnex: $0</span>
      </output>
    </div>
  );
}
