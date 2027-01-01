"use client";

import { ExternalLink, SendHorizontal } from "lucide-react";
import Link from "next/link";
import { waLink } from "@/lib/whatsappLink";
import { own } from "./details";
import { escapeMarkup } from "./escape";
import { CopyButton, MessageField, OpenButton, PhoneField, useNumber } from "./fields";

const starters = [
  { name: "Ask a question", text: "Hi! I have a question about " },
  { name: "Get a price", text: "Hi! Could you send me your prices, please?" },
  { name: "Book", text: "Hi! I’d like to book an appointment. Which times are free this week?" },
  { name: "Order", text: "Hi! I’d like to place an order." },
];

export function LinkGenerator() {
  const { number, message } = useNumber(own);
  const ready = Boolean(number.digits);
  const link = waLink(number.digits || "…", message);

  return (
    <div className="tool">
      <div className="tool-form">
        <PhoneField store={own} label="Your WhatsApp number" help="Type it the way you dial it at home. The country code is added for you." />
        <MessageField store={own} label="Message customers start with" starters={starters} />
      </div>
      <div className="tool-out">
        <h2>Your WhatsApp link</h2>
        <output className="tool-link" data-empty={!ready || undefined}>{link}</output>
        <div className="tool-actions">
          <CopyButton text={link} label="Copy link" disabled={!ready} />
          <OpenButton href={ready ? link : undefined} quiet><ExternalLink size={17} aria-hidden="true" /> Test it</OpenButton>
          <CopyButton text={`<a href="${escapeMarkup(link)}">Chat on WhatsApp</a>`} label="Copy as HTML" disabled={!ready} quiet />
        </div>
        <figure className="tool-phone-preview">
          <figcaption>What your customer sees</figcaption>
          <p>Chat with {ready ? number.pretty : "your number"}</p>
          <div><span>{message.trim() || "Message"}</span> <i><SendHorizontal size={16} aria-hidden="true" /></i></div>
        </figure>
        <p className="tool-more">
          Use the same link for a <Link href="/tools/whatsapp-qr-code-generator">QR code to print</Link> or
          a <Link href="/tools/whatsapp-chat-button-generator">button on your website</Link>.
        </p>
      </div>
    </div>
  );
}
