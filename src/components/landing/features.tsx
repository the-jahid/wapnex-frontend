import { Check, ImageIcon, Mic, Pause, QrCode, ShoppingCart, Smartphone, X } from "lucide-react";
import type { ReactNode } from "react";
import { Icon, type IconName } from "@/components/icon";
import { BentoGrid, BentoGridItem } from "@/components/ui/bento-grid";
import { GlowingEffect } from "@/components/ui/glowing-effect";
import { features } from "@/lib/site";

/** Small pictures for the double-width cards. Decorative: the text says the same. */
const art: Partial<Record<IconName, ReactNode>> = {
  key: (
    <>
      <div className="bento-pills">
        {["API key", "Business verification", "Template approval"].map((label) => (
          <span key={label} className="bento-skip"><X size={14} /> {label}</span>
        ))}
      </div>
      <span className="bento-tile"><QrCode size={46} strokeWidth={1.6} /></span>
    </>
  ),
  orders: (
    <div className="bento-row">
      <span className="bento-avatar"><ShoppingCart size={18} /></span>
      <div>New order #1042<small>2 × chocolate cake</small></div>
      <span className="bento-status"><Check size={14} /> Confirmed</span>
    </div>
  ),
  voice: (
    <div className="bento-pills">
      <span className="bento-bubble"><Mic size={15} /> 0:12</span>
      <span className="bento-bubble">Yes, we deliver today!</span>
      <span className="bento-bubble"><ImageIcon size={15} /> Photo</span>
      <span className="bento-bubble">We have that in blue too.</span>
    </div>
  ),
  phone: (
    <div className="bento-row">
      <span className="bento-avatar"><Smartphone size={20} /></span>
      <div>Your existing number<small>Wapnex · Linked device</small></div>
      <span className="bento-status"><Check size={14} /> Connected</span>
    </div>
  ),
  languages: (
    <div className="bento-pills">
      {[["en", "Hello!"], ["hi", "नमस्ते!"], ["es", "¡Hola!"], ["ar", "مرحبا!"], ["pt", "Olá!"], ["fr", "Bonjour !"]].map(
        ([lang, word]) => <span key={lang} lang={lang} className="bento-bubble">{word}</span>,
      )}
    </div>
  ),
  hand: (
    <div className="bento-row">
      <span className="bento-avatar">You</span>
      <div>I’ll take this one 👋<small>Replying yourself</small></div>
      <span className="bento-status paused"><Pause size={13} /> Bot paused</span>
    </div>
  ),
};

export type Feature = { icon: IconName; title: string; text: string };

/** Pages in another language pass their own features, without the pictures: those have English words in them. */
export function Features({ items }: { items?: readonly Feature[] }) {
  const pictures: typeof art = items ? {} : art;
  return (
    <BentoGrid className="bento grid-cols-1 gap-4 sm:grid-cols-2 md:auto-rows-auto md:grid-cols-2 lg:grid-cols-4">
      {(items ?? features).map((feature) => (
        <BentoGridItem
          key={feature.title}
          className={pictures[feature.icon] ? "bento-card sm:col-span-2" : "bento-card"}
          header={pictures[feature.icon] && <div className="bento-art" aria-hidden="true">{pictures[feature.icon]}</div>}
          icon={!pictures[feature.icon] && <span className="bento-icon"><Icon name={feature.icon} className="size-6" /></span>}
          title={<h3>{feature.title}</h3>}
          description={<p>{feature.text}</p>}
        >
          <GlowingEffect className="m-0" spread={40} proximity={64} inactiveZone={0.01} borderWidth={2} disabled={false} />
        </BentoGridItem>
      ))}
    </BentoGrid>
  );
}
