"use client";

import { useEffect, useSyncExternalStore } from "react";

// libphonenumber is ~115 KB, and only forms that take a number need it. It is
// fetched when such a form appears (usePhoneNumberLib), so the pages around it
// don't download it, and it is in by the time anyone has typed a number.
export type PhoneNumberLib = typeof import("libphonenumber-js/min");

let phoneNumberLib: PhoneNumberLib | null = null;
let phoneNumberLibLoad: Promise<PhoneNumberLib | null> | null = null;
const phoneNumberLibListeners = new Set<() => void>();

// Resolves to null if the download fails (offline, a stale deploy); callers
// then take the number as typed, as they do with one the library can't parse.
export function loadPhoneNumberLib(): Promise<PhoneNumberLib | null> {
  phoneNumberLibLoad ??= import("libphonenumber-js/min").then(
    (lib) => {
      phoneNumberLib = lib;
      phoneNumberLibListeners.forEach((notify) => notify());
      return lib;
    },
    () => {
      phoneNumberLibLoad = null; // The next form to appear tries again.
      return null;
    }
  );
  return phoneNumberLibLoad;
}

function subscribePhoneNumberLib(onLoad: () => void) {
  phoneNumberLibListeners.add(onLoad);
  return () => {
    phoneNumberLibListeners.delete(onLoad);
  };
}

/**
 * Starts fetching libphonenumber (once `load` is true), and re-renders with it
 * once it is in.
 */
export function usePhoneNumberLib(load = true): PhoneNumberLib | null {
  useEffect(() => {
    if (load) void loadPhoneNumberLib();
  }, [load]);
  return useSyncExternalStore(subscribePhoneNumberLib, () => phoneNumberLib, () => null);
}
