"use client";

import { MessageCircle, Monitor } from "lucide-react";
import { useSyncExternalStore } from "react";
import { waLink, webLink } from "@/lib/whatsappLink";
import { other } from "./details";
import { MessageField, OpenButton, PhoneField, useNumber } from "./fields";

const starters = [
  { name: "Say hello", text: "Hi! This is " },
  { name: "Call me back", text: "Hi! I missed your call. How can I help?" },
  { name: "Delivery", text: "Hi! I’m on my way with your delivery. Could you share your location, please?" },
  { name: "Ask about an ad", text: "Hi! I saw your ad. Is it still available?" },
];

const KEY = "wapnex-recent-numbers";
const MOST = 8;
const listeners = new Set<() => void>();

// The list exists only once the visitor asks for it, so its being there is also the setting.
const recentNumbers = {
  get() {
    try {
      return localStorage.getItem(KEY);
    } catch {
      return null; // Storage is blocked.
    }
  },
  set(numbers: string[] | null) {
    try {
      if (numbers) localStorage.setItem(KEY, JSON.stringify(numbers.slice(0, MOST)));
      else localStorage.removeItem(KEY);
    } catch {
      return;
    }
    listeners.forEach((notify) => notify());
  },
  subscribe(listener: () => void) {
    listeners.add(listener);
    window.addEventListener("storage", listener);
    return () => {
      listeners.delete(listener);
      window.removeEventListener("storage", listener);
    };
  },
};

function parse(saved: string | null): string[] | null {
  try {
    const numbers: unknown = JSON.parse(saved ?? "null");
    return Array.isArray(numbers) ? numbers.filter((number) => typeof number === "string") : null;
  } catch {
    return null;
  }
}

export function DirectMessage() {
  const { number, message } = useNumber(other);
  const recent = parse(useSyncExternalStore(recentNumbers.subscribe, recentNumbers.get, () => null));
  const ready = Boolean(number.digits);
  const remember = () => {
    if (recent) recentNumbers.set([number.pretty, ...recent.filter((saved) => saved !== number.pretty)]);
  };

  return (
    <form
      className="tool"
      onSubmit={(event) => {
        event.preventDefault();
        if (!ready) return;
        remember();
        window.open(waLink(number.digits, message), "_blank", "noopener");
      }}
    >
      <div className="tool-form">
        <PhoneField store={other} label="Number you want to message" help="Paste it with or without the country code." autoComplete="off" />
        <MessageField store={other} label="Your message" starters={starters} />
      </div>
      <div className="tool-out">
        <h2>Open the chat</h2>
        <p className="tool-to" data-empty={!ready || undefined}>{ready ? number.pretty : "No number yet"}</p>
        <div className="tool-actions tool-open">
          <OpenButton href={ready ? waLink(number.digits, message) : undefined} onClick={remember}>
            <MessageCircle size={18} aria-hidden="true" /> Open in WhatsApp
          </OpenButton>
          <OpenButton href={ready ? webLink(number.digits, message) : undefined} onClick={remember} quiet>
            <Monitor size={18} aria-hidden="true" /> Open WhatsApp Web
          </OpenButton>
        </div>
        <p className="tool-more">The chat opens with your message typed in. Nothing is sent until you press send in WhatsApp.</p>
        <div className="tool-recent">
          <label className="tool-check">
            <input type="checkbox" checked={Boolean(recent)} onChange={(event) => recentNumbers.set(event.target.checked ? [] : null)} />
            Remember the last {MOST} numbers on this device
          </label>
          {recent && recent.length > 0 && (
            <>
              <ul className="tool-chips">
                {recent.map((saved) => (
                  <li key={saved}><button type="button" onClick={() => other.set({ typed: saved })}>{saved}</button></li>
                ))}
              </ul>
              <button type="button" className="tool-clear" onClick={() => recentNumbers.set([])}>Clear the list</button>
            </>
          )}
        </div>
      </div>
    </form>
  );
}
