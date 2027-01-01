"use client";

import { Download } from "lucide-react";
import Link from "next/link";
import { useId, useState } from "react";
import { waLink } from "@/lib/whatsappLink";
import { contrast } from "./color";
import { own } from "./details";
import { Choice, ColorField, MessageField, PhoneField, TextField, useNumber } from "./fields";
import { qrSvg, type QrMiddle } from "./qr-svg";

const colors = [
  { value: "#111b21", name: "Black" },
  { value: "#075e54", name: "Dark green" },
  { value: "#1e3a8a", name: "Navy" },
  { value: "#7f1d1d", name: "Dark red" },
];
const middles = [
  { value: "none", label: "Nothing" },
  { value: "whatsapp", label: "WhatsApp icon" },
  { value: "logo", label: "Your logo" },
] as const;
const layouts = [{ value: "code", label: "Just the code" }, { value: "sign", label: "Sign to print" }] as const;

const starters = [
  { name: "In the shop", text: "Hi! I’m in your shop and have a question about " },
  { name: "See the menu", text: "Hi! Could you send me the menu, please?" },
  { name: "Book", text: "Hi! I’d like to book an appointment." },
  { name: "From a flyer", text: "Hi! I saw your flyer and would like to know more." },
];

const svgAddress = (svg: string) => `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;

async function loadImage(address: string) {
  const image = new Image();
  image.src = address;
  await image.decode();
  return image;
}

function draw(image: HTMLImageElement, width: number, height: number, at = { x: 0, y: 0, width, height }) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  canvas.getContext("2d")!.drawImage(image, at.x, at.y, at.width, at.height);
  return canvas;
}

/** The chosen file as a small square PNG. It is read here in the browser and sent nowhere. */
async function readLogo(file: File) {
  const address = URL.createObjectURL(file);
  try {
    const image = await loadImage(address);
    const size = 320;
    // An SVG without a size of its own reports 0.
    const [w, h] = [image.naturalWidth || size, image.naturalHeight || size];
    const scale = size / Math.max(w, h);
    return draw(image, size, size, { x: (size - w * scale) / 2, y: (size - h * scale) / 2, width: w * scale, height: h * scale }).toDataURL("image/png");
  } finally {
    URL.revokeObjectURL(address);
  }
}

function save(blob: Blob, name: string) {
  const address = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = address;
  link.download = name;
  link.click();
  setTimeout(() => URL.revokeObjectURL(address), 10_000);
}

export function QrGenerator() {
  const id = useId();
  const { number, message } = useNumber(own);
  const [layout, setLayout] = useState<"code" | "sign">("code");
  const [middle, setMiddle] = useState<QrMiddle>("whatsapp");
  const [logo, setLogo] = useState<string>();
  const [color, setColor] = useState(colors[0].value);
  const [headline, setHeadline] = useState("Chat with us on WhatsApp");
  const [name, setName] = useState("");
  const [problem, setProblem] = useState("");
  const ready = Boolean(number.digits);

  const link = waLink(number.digits, message);
  // A QR code holds about 1,200 letters at the strongest setting. Long before that it gets hard to scan.
  const tooLong = link.length > 1000;
  const picture = tooLong ? undefined : qrSvg({
    link: ready ? link : "https://wapnex.com/tools/whatsapp-qr-code-generator",
    color,
    middle,
    logo,
    sign: layout === "sign" ? { headline, name } : undefined,
  });
  // Half a millimetre a square prints cleanly on a home or office printer.
  const smallest = picture && Math.max(2, Math.ceil(picture.squares * 0.5) / 10);

  async function download(format: "png" | "svg") {
    if (!picture) return;
    setProblem("");
    const file = `whatsapp-qr-${number.digits}`;
    if (format === "svg") return save(new Blob([picture.svg], { type: "image/svg+xml" }), `${file}.svg`);
    try {
      const canvas = draw(await loadImage(svgAddress(picture.svg)), picture.width, picture.height);
      canvas.toBlob((blob) => (blob ? save(blob, `${file}.png`) : setProblem("The PNG didn’t work in this browser. Download the SVG instead.")), "image/png");
    } catch {
      setProblem("The PNG didn’t work in this browser. Download the SVG instead.");
    }
  }

  return (
    <div className="tool">
      <div className="tool-form">
        <PhoneField store={own} label="Your WhatsApp number" help="Type it the way you dial it at home. The country code is added for you." />
        <MessageField store={own} label="Message customers start with" starters={starters} />
        <Choice legend="What to make" value={layout} options={layouts} onChange={setLayout} />
        {layout === "sign" && (
          <div className="tool-pair">
            <TextField label="Headline" value={headline} onChange={setHeadline} />
            <TextField label="Business name" optional value={name} onChange={setName} />
          </div>
        )}
        <Choice legend="In the middle" value={middle} options={middles} onChange={setMiddle} />
        {middle === "logo" && (
          <div className="tool-field">
            <label htmlFor={`${id}-logo`}>Logo image</label>
            <input
              id={`${id}-logo`}
              type="file"
              accept="image/*"
              onChange={(event) => {
                const file = event.target.files?.[0];
                if (!file) return;
                setProblem("");
                readLogo(file).then(setLogo, () => setProblem("That file couldn’t be read as an image. Try a PNG or JPG."));
              }}
            />
            <p className="tool-hint">It stays in your browser. Nothing is uploaded.</p>
          </div>
        )}
        <ColorField
          legend="Colour"
          value={color}
          colors={colors}
          onChange={setColor}
          warning={contrast(color, "#ffffff") < 4 ? "This colour may be too light for some phones to scan. Pick a darker one." : undefined}
        />
      </div>
      <div className="tool-out">
        <h2>Your WhatsApp QR code</h2>
        {picture ? (
          <div className="tool-qr" data-sign={layout === "sign" || undefined} data-empty={!ready || undefined}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={svgAddress(picture.svg)} width={picture.width} height={picture.height} alt={ready ? `QR code that opens a WhatsApp chat with ${number.pretty}` : "Sample QR code"} />
            {!ready && <p>Sample. Add your number to make yours.</p>}
          </div>
        ) : <p className="tool-hint" data-state="check" role="status">That message is too long for a QR code. Shorten it to make the code.</p>}
        <div className="tool-actions">
          <button type="button" className="tool-button" disabled={!ready || !picture} onClick={() => void download("png")}><Download size={17} aria-hidden="true" /> Download PNG</button>
          <button type="button" className="tool-button" data-quiet disabled={!ready || !picture} onClick={() => void download("svg")}><Download size={17} aria-hidden="true" /> Download SVG</button>
        </div>
        {problem && <p className="tool-hint" data-state="check" role="alert">{problem}</p>}
        {ready && picture && (
          <p className="tool-more">
            Print the code at least {smallest} cm wide, and scan it once before you print more.{" "}
            {message.length > 120 && "A shorter message makes a simpler code that scans faster. "}
            Need it for a screen? <Link href="/tools/whatsapp-link-generator">Copy the link</Link> instead.
          </p>
        )}
      </div>
    </div>
  );
}
