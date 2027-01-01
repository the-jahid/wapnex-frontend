import { encode } from "uqr";
import { escapeMarkup } from "./escape";
import { whatsappIcon } from "./whatsapp-icon";

export type QrMiddle = "none" | "whatsapp" | "logo";

// Readers need four empty squares around the code: https://www.qrcode.com/en/howto/code.html
const MARGIN = 4;

/** Cuts a headline into at most two lines of about the same length. */
function lines(text: string) {
  const words = text.trim().split(/\s+/);
  if (text.trim().length <= 20 || words.length < 2) return [words.join(" ")];
  const splits = words.slice(1).map((_, i) => [words.slice(0, i + 1).join(" "), words.slice(i + 1).join(" ")]);
  return splits.reduce((best, split) => (Math.max(...split.map((s) => s.length)) < Math.max(...best.map((s) => s.length)) ? split : best));
}

/** A type size at which the longest line fits the width. Bold letters are about 0.6 of it wide. */
const fit = (texts: string[], size: number, width: number) =>
  Math.min(size, width / (0.6 * Math.max(1, ...texts.map((text) => [...text].length))));

export function qrSvg({ link, color, middle, logo, sign }: {
  link: string;
  color: string;
  middle: QrMiddle;
  /** An image as a data address, for `middle: "logo"`. */
  logo?: string;
  /** With words, the code comes on an A-size sign to print. */
  sign?: { headline: string; name: string };
}) {
  const filled = middle === "whatsapp" || (middle === "logo" && logo);
  // H survives losing 30% of the code. The badge in the middle covers about 6%.
  const { data, size } = encode(link, { ecc: filled ? "H" : "M", border: 0 });
  const side = size + MARGIN * 2;
  const squares = data
    .flatMap((row, y) => row.map((dark, x) => (dark ? `M${x + MARGIN} ${y + MARGIN}h1v1h-1z` : "")))
    .join("");

  const badge = size * 0.25;
  const start = (side - badge) / 2;
  const inner = badge * 0.8;
  const innerStart = (side - inner) / 2;
  const center = !filled ? "" : `<rect x="${start}" y="${start}" width="${badge}" height="${badge}" rx="${badge * 0.22}" fill="#fff"/>${
    middle === "whatsapp"
      ? `<path transform="translate(${innerStart} ${innerStart}) scale(${inner / 24})" d="${whatsappIcon}" fill="${color}"/>`
      : `<image x="${innerStart}" y="${innerStart}" width="${inner}" height="${inner}" href="${logo}"/>`
  }`;
  const code = `<rect width="${side}" height="${side}" fill="#fff"/><path d="${squares}" fill="${color}" shape-rendering="crispEdges"/>${center}`;

  if (!sign) {
    return { svg: `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="1200" viewBox="0 0 ${side} ${side}">${code}</svg>`, width: 1200, height: 1200, squares: side };
  }

  // A5 at 300 dots an inch. A4 and A6 have the same shape.
  const [width, height] = [1748, 2480];
  const box = 1240;
  const headline = lines(sign.headline);
  const big = fit(headline, 190, 1500);
  const name = sign.name.trim();
  const firstLine = 400 - ((headline.length - 1) * big * 1.15) / 2;
  const words = (text: string, y: number, font: number, weight: number) =>
    `<text x="${width / 2}" y="${y}" font-family="Arial, Helvetica, sans-serif" font-size="${font}" font-weight="${weight}" fill="#fff" text-anchor="middle">${escapeMarkup(text)}</text>`;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}"><rect width="${width}" height="${height}" fill="${color}"/>${
    headline.map((line, i) => words(line, firstLine + i * big * 1.15, big, 700)).join("")
  }<rect x="${(width - box - 80) / 2}" y="650" width="${box + 80}" height="${box + 80}" rx="70" fill="#fff"/><svg x="${(width - box) / 2}" y="690" width="${box}" height="${box}" viewBox="0 0 ${side} ${side}">${code}</svg>${
    words("Point your phone’s camera at the code", 2140, 66, 400)
  }${name && words(name, 2310, fit([name], 110, 1500), 700)}</svg>`;
  return { svg, width, height, squares: side };
}
