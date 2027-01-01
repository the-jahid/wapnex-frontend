"use client";

import { Check, Copy } from "lucide-react";
import { useId, useState, type ReactNode } from "react";
import { callingCodes } from "@/lib/callingCodes";
import { usePhoneNumberLib } from "@/lib/phoneNumberLib";
import { readNumber, withoutCountryCode, type ReadNumber } from "@/lib/whatsappLink";
import { useDetails, type own } from "./details";

/** The details in a store, with the number read from what was typed. */
export function useNumber(store: typeof own) {
  const details = useDetails(store);
  const lib = usePhoneNumberLib();
  return { ...details, number: readNumber(lib, details.typed, details.country) };
}

function hint({ problem, pretty, country }: ReadNumber, name: string) {
  const place = callingCodes.find(([iso]) => iso === country)?.[1];
  if (problem === "short") return "That isn’t a full number yet.";
  if (problem === "long") return `That’s too long for a number in ${place}.`;
  if (problem === "argentina") return `${pretty}. For a mobile in Argentina, type a 9 before the area code.`;
  if (problem === "unusual") return `${pretty}. Numbers in ${place} don’t usually look like this, so check it.`;
  return pretty || name;
}

export function PhoneField({ store, label, help, autoComplete = "tel" }: {
  store: typeof own;
  label: string;
  help: string;
  autoComplete?: "tel" | "off";
}) {
  const id = useId();
  const lib = usePhoneNumberLib();
  const { typed, number } = useNumber(store);
  const ready = Boolean(number.digits) && !number.problem;

  return (
    <div className="tool-field">
      <label htmlFor={id}>{label}</label>
      <div className="tool-phone">
        <select
          aria-label="Country"
          value={number.country}
          onChange={(event) => store.set({ country: event.target.value, typed: withoutCountryCode(lib, typed) })}
        >
          {callingCodes.map(([iso, name, code]) => <option key={iso} value={iso}>{name} (+{code})</option>)}
        </select>
        <input
          id={id}
          type="tel"
          autoComplete={autoComplete}
          placeholder="Phone number"
          aria-describedby={`${id}-hint`}
          value={typed}
          onChange={(event) => store.set({ typed: event.target.value })}
        />
      </div>
      <p id={`${id}-hint`} className="tool-hint" data-state={ready ? "ready" : number.problem && "check"} aria-live="polite">
        {ready && <Check size={15} aria-hidden="true" />} {hint(number, help)}
      </p>
    </div>
  );
}

/** The text that is already typed when the chat opens, with a few to start from. */
export function MessageField({ store, label, starters }: {
  store: typeof own;
  label: string;
  starters: readonly { name: string; text: string }[];
}) {
  const id = useId();
  const { message } = useDetails(store);
  return (
    <div className="tool-field">
      <label htmlFor={id}>{label} <small>(optional)</small></label>
      <textarea
        id={id}
        rows={3}
        placeholder="Hi, I’d like to know more about…"
        value={message}
        onChange={(event) => store.set({ message: event.target.value })}
      />
      <div className="tool-chips" role="group" aria-label="Messages to start from">
        {starters.map(({ name, text }) => (
          <button key={name} type="button" aria-pressed={message === text} onClick={() => store.set({ message: message === text ? "" : text })}>
            {name}
          </button>
        ))}
      </div>
    </div>
  );
}

export function TextField({ label, value, onChange, placeholder, optional = false, hint: help, type = "text" }: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  optional?: boolean;
  hint?: string;
  type?: "text" | "url";
}) {
  const id = useId();
  return (
    <div className="tool-field">
      <label htmlFor={id}>{label} {optional && <small>(optional)</small>}</label>
      <input
        id={id}
        type={type}
        value={value}
        placeholder={placeholder}
        aria-describedby={help && `${id}-hint`}
        onChange={(event) => onChange(event.target.value)}
      />
      {help && <p id={`${id}-hint`} className="tool-hint">{help}</p>}
    </div>
  );
}

/** A short list of options, all in view. */
export function Choice<T extends string>({ legend, value, options, onChange }: {
  legend: string;
  value: T;
  options: readonly { value: T; label: ReactNode }[];
  onChange: (value: T) => void;
}) {
  const name = useId();
  return (
    <fieldset className="tool-field">
      <legend>{legend}</legend>
      <div className="tool-choice">
        {options.map((option) => (
          <label key={option.value}>
            <input type="radio" name={name} checked={value === option.value} onChange={() => onChange(option.value)} />
            <span>{option.label}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

/** A few colours that work, and a picker for the visitor's own. */
export function ColorField({ legend, value, colors, onChange, warning }: {
  legend: string;
  value: string;
  colors: readonly { value: string; name: string }[];
  onChange: (value: string) => void;
  warning?: string;
}) {
  const name = useId();
  return (
    <fieldset className="tool-field">
      <legend>{legend}</legend>
      <div className="tool-colors">
        {colors.map((color) => (
          <label key={color.value} title={color.name}>
            <input type="radio" name={name} checked={value === color.value} onChange={() => onChange(color.value)} />
            <span style={{ background: color.value }}><span className="sr-only">{color.name}</span></span>
          </label>
        ))}
        <label className="tool-own-color">
          Your colour
          <input type="color" value={value} onChange={(event) => onChange(event.target.value)} />
        </label>
      </div>
      {warning && <p className="tool-hint" data-state="check" role="status">{warning}</p>}
    </fieldset>
  );
}

async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // No clipboard access, as in some in-app browsers: copy a selection the old way.
    const box = document.createElement("textarea");
    box.value = text;
    box.style.position = "fixed";
    box.style.opacity = "0";
    document.body.append(box);
    box.select();
    const done = document.execCommand("copy");
    box.remove();
    return done;
  }
}

export function CopyButton({ text, label = "Copy", disabled = false, quiet = false }: {
  text: string;
  label?: string;
  disabled?: boolean;
  quiet?: boolean;
}) {
  const [tried, setTried] = useState<{ text: string; done: boolean }>();
  const result = tried?.text === text && !disabled ? tried : undefined;
  return (
    <button
      type="button"
      className="tool-button"
      data-quiet={quiet || undefined}
      disabled={disabled}
      aria-live="polite"
      onClick={() => void copyText(text).then((done) => setTried({ text, done }))}
      onBlur={() => setTried(undefined)}
    >
      {result?.done ? <Check size={17} aria-hidden="true" /> : <Copy size={17} aria-hidden="true" />}{" "}
      {result ? (result.done ? "Copied" : "Select it to copy") : label}
    </button>
  );
}

/** A link dressed as a button. Without an address yet, it is a button that can't be pressed. */
export function OpenButton({ href, children, quiet = false, onClick }: {
  href?: string;
  children: ReactNode;
  quiet?: boolean;
  onClick?: () => void;
}) {
  if (!href) return <button type="button" className="tool-button" data-quiet={quiet || undefined} disabled>{children}</button>;
  return (
    <a className="tool-button" data-quiet={quiet || undefined} href={href} target="_blank" rel="noopener" onClick={onClick}>
      {children}
    </a>
  );
}
