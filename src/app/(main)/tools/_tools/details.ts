"use client";

import { useEffect, useSyncExternalStore } from "react";
import { callingCodes } from "@/lib/callingCodes";

export type Details = { country: string; typed: string; message: string };

const start: Details = { country: "US", typed: "", message: "" };

/** What someone typed, kept while they move between tools. It lives in the page's memory and nowhere else. */
function detailsStore() {
  let value = start;
  let picked = false;
  const listeners = new Set<() => void>();
  const change = (part: Partial<Details>) => {
    value = { ...value, ...part };
    listeners.forEach((notify) => notify());
  };
  return {
    get: () => value,
    set(part: Partial<Details>) {
      if (part.country) picked = true;
      change(part);
    },
    suggest(country: string) {
      if (!picked) change({ country });
    },
    subscribe(listener: () => void) {
      listeners.add(listener);
      return () => void listeners.delete(listener);
    },
  };
}

/** The visitor's own number, shared by the link, button and QR code tools. */
export const own = detailsStore();
/** A number the visitor wants to write to, in the direct message tool. */
export const other = detailsStore();

let visitorCountry: Promise<string | undefined> | undefined;

function findCountry() {
  visitorCountry ??= fetch("/api/geo")
    .then((response) => response.json() as Promise<{ country: string | null }>)
    .then(({ country }) => country, () => null)
    .then((country) => {
      const code = country ?? new Intl.Locale(navigator.language).region;
      return callingCodes.find(([iso]) => iso === code)?.[0];
    });
  return visitorCountry;
}

export function useDetails(store: typeof own) {
  useEffect(() => {
    void findCountry().then((country) => {
      if (country) store.suggest(country);
    });
  }, [store]);
  return useSyncExternalStore(store.subscribe, store.get, () => start);
}
