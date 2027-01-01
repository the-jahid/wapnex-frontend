"use client";

import { useState } from "react";
import { waLink } from "@/lib/whatsappLink";
import { contrast } from "./color";
import { own } from "./details";
import { escapeMarkup } from "./escape";
import { Choice, ColorField, CopyButton, MessageField, PhoneField, TextField, useNumber } from "./fields";
import { whatsappIcon } from "./whatsapp-icon";

type Look = "icon" | "label" | "inline";
type Side = "right" | "left";
type Size = "small" | "medium" | "large";

const looks = [
  { value: "icon", label: "Round icon" },
  { value: "label", label: "Icon and text" },
  { value: "inline", label: "Button in the page" },
] as const;
const sides = [{ value: "right", label: "Right" }, { value: "left", label: "Left" }] as const;
const sizes = [{ value: "small", label: "Small" }, { value: "medium", label: "Medium" }, { value: "large", label: "Large" }] as const;
const pixels: Record<Size, number> = { small: 48, medium: 58, large: 68 };

const colors = [
  { value: "#25d366", name: "WhatsApp green" },
  { value: "#008069", name: "Dark green" },
  { value: "#111b21", name: "Black" },
  { value: "#1d4ed8", name: "Blue" },
];

const starters = [
  { name: "From the website", text: "Hi! I’m on your website and have a question about " },
  { name: "Get a price", text: "Hi! I saw this on your website. What does it cost?" },
  { name: "Book", text: "Hi! I’d like to book an appointment." },
];

/** One link with its styles inside it: no script, no stylesheet and nothing loaded from elsewhere. */
function buttonCode({ link, look, side, size, color, text }: {
  link: string;
  look: Look;
  side: Side;
  size: Size;
  color: string;
  text: string;
}) {
  const box = pixels[size];
  const label = text.trim() || "Chat on WhatsApp";
  // The bare icon stays white, as people know it. Words need more contrast than WhatsApp green gives.
  const ink = contrast(color, "#ffffff") >= (look === "icon" ? 1.9 : 4) ? "#ffffff" : "#0b1f19";
  const place = look === "inline" ? [] : ["position:fixed", `${side}:20px`, "bottom:20px", "z-index:9999", "box-shadow:0 4px 14px rgba(0,0,0,.25)"];
  const shape = look === "icon"
    ? [`width:${box}px`, `height:${box}px`, "border-radius:50%"]
    : [`min-height:${box - 6}px`, `padding:0 ${Math.round(box * 0.4)}px`, "gap:10px", "border-radius:999px", `font:600 ${Math.round(box * 0.29)}px/1.2 system-ui,sans-serif`];
  const style = [...place, "display:inline-flex", "align-items:center", "justify-content:center", "box-sizing:border-box", ...shape, `background:${color}`, `color:${ink}`, "text-decoration:none"].join(";");
  const icon = Math.round(box * (look === "icon" ? 0.56 : 0.42));
  const name = look === "icon" ? ` aria-label="${escapeMarkup(label)}"` : "";
  const words = look === "icon" ? "" : `\n  ${escapeMarkup(label)}`;

  return `<!-- WhatsApp chat button -->
<a href="${escapeMarkup(link)}" target="_blank" rel="noopener"${name} style="${style}">
  <svg width="${icon}" height="${icon}" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" style="flex:none"><path d="${whatsappIcon}"/></svg>${words}
</a>`;
}

/** A stand-in for the visitor's website. The button in it is the real code, so it looks and works the same. */
function previewPage(code: string, inline: boolean) {
  return `<!doctype html><html lang="en"><meta name="viewport" content="width=device-width"><style>
body{margin:0;padding:26px 24px;font-family:system-ui,sans-serif;background:#fff}
i{display:block;height:11px;margin-bottom:13px;border-radius:6px;background:#e8f0ec}
b{display:block;width:58%;height:22px;margin-bottom:22px;border-radius:7px;background:#d3e2da}
</style><b></b><i></i><i></i><i style="width:72%;margin-bottom:24px"></i>${inline ? `${code}<i style="margin-top:26px"></i><i></i>` : "<i></i><i style=\"width:54%\"></i>"}${inline ? "" : code}</html>`;
}

export function ButtonGenerator() {
  const { number, message } = useNumber(own);
  const [look, setLook] = useState<Look>("icon");
  const [side, setSide] = useState<Side>("right");
  const [size, setSize] = useState<Size>("medium");
  const [color, setColor] = useState(colors[0].value);
  const [text, setText] = useState("Chat on WhatsApp");
  const ready = Boolean(number.digits);
  const code = buttonCode({ link: waLink(number.digits || "YOURNUMBER", message), look, side, size, color, text });

  return (
    <div className="tool">
      <div className="tool-form">
        <PhoneField store={own} label="Your WhatsApp number" help="Type it the way you dial it at home. The country code is added for you." />
        <Choice legend="Style" value={look} options={looks} onChange={setLook} />
        {look !== "icon" && <TextField label="Button text" value={text} onChange={setText} placeholder="Chat on WhatsApp" />}
        <div className="tool-pair">
          <Choice legend="Size" value={size} options={sizes} onChange={setSize} />
          {look !== "inline" && <Choice legend="Corner" value={side} options={sides} onChange={setSide} />}
        </div>
        <ColorField legend="Colour" value={color} colors={colors} onChange={setColor} />
        <MessageField store={own} label="Message customers start with" starters={starters} />
      </div>
      <div className="tool-out">
        <h2>Your chat button</h2>
        <div className="tool-browser">
          <p aria-hidden="true"><i /><i /><i /> your-website.com</p>
          <iframe title="Preview of the button on a website" sandbox="allow-popups allow-popups-to-escape-sandbox" srcDoc={previewPage(ready ? code : code.replace(/href="[^"]*" target="_blank"/, ""), look === "inline")} />
        </div>
        <pre className="tool-code" tabIndex={0} aria-label="HTML code"><code>{code}</code></pre>
        <div className="tool-actions">
          <CopyButton text={code} label="Copy the code" disabled={!ready} />
          {!ready && <p className="tool-hint">Add your number first, so the button opens the right chat.</p>}
        </div>
      </div>
    </div>
  );
}
