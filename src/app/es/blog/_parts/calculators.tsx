"use client";

import { useId, useState, type ReactNode } from "react";

const number = (typed: string, max = 1_000_000) => Math.min(Math.max(0, Number(typed.replace(",", ".")) || 0), max);
const euros = (value: number, decimals = 0) =>
  value.toLocaleString("es-ES", {
    style: "currency",
    currency: "EUR",
    useGrouping: "always",
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });

type Field = { label: string; start: string; step: number; max?: number };

/** The number inputs of a calculator, and the result worked out from what is typed in them. */
function Calculator({ fields, children }: { fields: Field[]; children: (values: number[]) => ReactNode }) {
  const id = useId();
  const [typed, setTyped] = useState(() => fields.map((field) => field.start));
  return (
    <div className="post-calc">
      <div className="post-calc-form">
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
              onChange={(event) => setTyped(typed.map((value, at) => (at === i ? event.target.value : value)))}
            />
          </div>
        ))}
      </div>
      <output htmlFor={fields.map((_, i) => `${id}-${i}`).join(" ")}>
        {children(typed.map((value, i) => number(value, fields[i].max)))}
      </output>
    </div>
  );
}

/** What missed bookings cost a month, and what a reminder gets back. */
export function NoShowCalculator({ what, count, missed, value, valueLabel, saved }: {
  /** "Reservas" or "Citas". */
  what: string;
  count: string;
  missed: string;
  value: string;
  valueLabel: string;
  saved: string;
}) {
  return (
    <Calculator
      fields={[
        { label: `${what} al mes`, start: count, step: 10 },
        { label: "No se presentan (%)", start: missed, step: 0.1, max: 100 },
        { label: valueLabel, start: value, step: 5 },
        { label: "Ausencias que evita el recordatorio (%)", start: saved, step: 1, max: 100 },
      ]}
    >
      {([total, rate, each, share]) => {
        const lost = (total * rate * each) / 100;
        return (
          <>
            <span>Dejas de ingresar</span>
            <strong>{euros(lost)}</strong>
            <span>al mes, unos {euros(lost * 12)} al año</span>
            <span className="post-calc-ours">El recordatorio recupera {euros((lost * share) / 100)} al mes</span>
          </>
        );
      }}
    </Calculator>
  );
}

/** Prices from biz.booksy.com/es-es/precios, the same as the table in the guide. Without VAT. */
const BOOKSY = { month: 34.99, employee: 8, boostShare: 0.3, boostMax: 50 };

/** What a salon pays Booksy a month, with and without VAT. */
export function BooksyCalculator() {
  return (
    <Calculator
      fields={[
        { label: "Personas en el equipo", start: "3", step: 1, max: 200 },
        { label: "Clientes nuevos al mes por Boost (0 si no lo usas)", start: "0", step: 1 },
        { label: "Precio medio de la primera visita (€)", start: "35", step: 5 },
      ]}
    >
      {([team, clients, ticket]) => {
        const boost = clients * Math.min(ticket * BOOKSY.boostShare, BOOKSY.boostMax);
        const month = BOOKSY.month + Math.max(0, team - 1) * BOOKSY.employee + boost;
        return (
          <>
            <span>Pagas a Booksy</span>
            <strong>{euros(month, 2)}</strong>
            <span>
              al mes + IVA{boost > 0 && `, de los que ${euros(boost, 2)} son de Boost`}. Con el 21 % de IVA son{" "}
              {euros(month * 12 * 1.21)} al año, sin contar las tarifas por cobrar con tarjeta
            </span>
            <span className="post-calc-ours">IA de WhatsApp con Wapnex: 0 €</span>
          </>
        );
      }}
    </Calculator>
  );
}
