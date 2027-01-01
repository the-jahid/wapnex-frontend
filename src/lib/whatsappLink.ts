import { callingCodes } from "./callingCodes";
import type { PhoneNumberLib } from "./phoneNumberLib";

/** WhatsApp's click-to-chat link: the full number in digits only, then the text. https://faq.whatsapp.com/5913398998672934 */
export function waLink(digits: string, message = "") {
  const text = message.trim();
  return `https://wa.me/${digits}${text && `?text=${encodeURIComponent(text)}`}`;
}

/** The same chat, straight in WhatsApp Web. */
export function webLink(digits: string, message = "") {
  const text = message.trim();
  return `https://web.whatsapp.com/send?phone=${digits}${text && `&text=${encodeURIComponent(text)}`}`;
}

// Where several countries share a code and libphonenumber can't tell which one a number is from.
const mainCountry: Record<string, string> = { 1: "US", 7: "RU", 44: "GB", 262: "RE", 358: "FI", 599: "CW" };

export type ReadNumber = {
  /** The country the number belongs to: the one it names itself, or else the one picked. */
  country: string;
  /** What goes in the link, or "" while the number isn't complete. */
  digits: string;
  /** Written for people: +44 7700 900123. */
  pretty: string;
  problem?: "short" | "long" | "unusual" | "argentina";
};

const isInternational = (typed: string) => /^\s*(\+|00)/.test(typed);

/** Reads a number the way people type it: local with a leading 0, or with + or 00 and the country code. */
export function readNumber(lib: PhoneNumberLib | null, typed: string, picked: string): ReadNumber {
  const text = typed.trim().replace(/^00/, "+");
  const nothing = { country: picked, digits: "", pretty: "" };
  if (!/\d/.test(text)) return nothing;

  // The library is still loading, or the download failed: join the code and the number by hand.
  if (!lib) {
    const code = callingCodes.find(([iso]) => iso === picked)?.[2] ?? "";
    const own = text.replace(/\D/g, "");
    const digits = text.startsWith("+") ? own : code + own.replace(/^0+/, "");
    return digits.length < 8 ? nothing : { country: picked, digits, pretty: `+${digits}` };
  }

  const home = picked as Parameters<typeof lib.parsePhoneNumberFromString>[1] & string;
  const number = lib.parsePhoneNumberFromString(text, home);
  if (!number?.isPossible()) {
    const length = lib.validatePhoneNumberLength(text, home);
    return { ...nothing, problem: length === "TOO_LONG" ? "long" : "short" };
  }
  const code = number.countryCallingCode as string;
  const pickedCode = callingCodes.find(([iso]) => iso === picked)?.[2];
  const country = number.country
    ?? (code === pickedCode ? picked : mainCountry[code] ?? callingCodes.find((row) => row[2] === code)?.[0] ?? picked);
  const digits = number.number.slice(1);
  return {
    country,
    digits,
    pretty: number.formatInternational(),
    // WhatsApp lists Argentine mobiles as 54 9 and the area code. Without the 9 the chat doesn't open.
    problem: /^54(?!9)/.test(digits) ? "argentina" : number.isValid() ? undefined : "unusual",
  };
}

/** What stays in the box when someone picks another country for a number typed with its own code. */
export function withoutCountryCode(lib: PhoneNumberLib | null, typed: string) {
  if (!isInternational(typed)) return typed;
  return lib?.parsePhoneNumberFromString(typed.trim().replace(/^00/, "+"))?.nationalNumber ?? typed;
}
