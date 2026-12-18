import { BadgeCheck, CheckCheck, Clock3, CodeXml, KeyRound, Phone, Play, Sparkles } from "lucide-react";
import Image from "next/image";
import { StartLink } from "./account-actions";

const benefits = [
  { icon: BadgeCheck, title: "100% free", detail: "No credit card required" },
  { icon: KeyRound, title: "No Meta API", detail: "Connect with a QR code" },
  { icon: CodeXml, title: "Zero coding", detail: "Set up in plain language" },
  { icon: Clock3, title: "24/7 replies", detail: "Even outside business hours" },
];

const samples = {
  en: ["Example of a customer asking Wapnex about opening hours", "Hi! Are you open today? 👋", "Yes! We’re open until 8 PM 😊", "9:41 AM", "Read"],
  "it-IT": ["Esempio di risposta sugli orari", "Ciao! Oggi siete aperti? 👋", "Sì, fino alle 20 😊", "09:41", "Letto"],
  "pt-BR": ["Exemplo de resposta sobre horários", "Oi! Vocês abrem hoje? 👋", "Sim, até as 20h 😊", "09:41", "Lida"],
};

export function AssistantArt({ locale = "en" }: { locale?: keyof typeof samples }) {
  const [label, question, answer, time, read] = samples[locale];
  return (
    <figure className="assistant-art" aria-label={label}>
      <div className="assistant-disc" />
      <svg viewBox="0 0 600 540" className="art-accents" fill="none" aria-hidden="true">
        <path d="M87 214C15 327 41 438 129 445M436 464C564 418 584 282 546 205"
          stroke="#66bd91" strokeWidth="1.6" strokeDasharray="5 8" strokeLinecap="round" />
        <path d="M91 278q3 22 22 24-19 2-22 24-3-22-22-24 19-2 22-24M518 123q3 24 23 26-20 2-23 26-3-24-23-26 20-2 23-26" fill="#ffc759" />
        <path d="M61 278q1 10 11 12-10 1-11 12-1-11-11-12 10-2 11-12M487 428q2 19 19 21-17 2-19 21-2-19-19-21 17-2 19-21" fill="#00a36a" />
        <g stroke="#137450" strokeWidth="4.5" strokeLinecap="round">
          <path d="m478 200 13-15m-3 32 23-4m-21 22 14 3"/>
        </g>
        <circle cx="166" cy="80" r="5" fill="#6de5a3" />
        <circle cx="541" cy="372" r="6" fill="#77dca1" />
        <circle cx="128" cy="367" r="4" fill="#0bb17d" />
      </svg>
      <div className="assistant-shadow" />
      <Image
        className="assistant"
        src="/wapnex-assistant.webp"
        alt=""
        width={1254}
        height={1254}
        unoptimized
        loading="eager"
        fetchPriority="high"
      />
      <div className="whatsapp-seal" aria-hidden="true">
        <svg viewBox="0 0 60 60" fill="none">
          <path d="M11 41a22 22 0 1 1 8 8L7 52Z" stroke="white" strokeWidth="4" strokeLinejoin="round" />
          <Phone x="18" y="18" width={24} height={24} color="white" strokeWidth={1} fill="white" />
        </svg>
      </div>
      <div className="sample-message question">
        <span>{question}</span>
        <small>{time}</small>
      </div>
      <div className="sample-message answer">
        <span>{answer}</span>
        <small>{time} <CheckCheck size={16} color="#248bc5" aria-label={read} /></small>
      </div>
    </figure>
  );
}

export function Hero() {
  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <div className="wrap hero-inner">
          <div className="hero-copy">
            <div className="hero-label"><Sparkles size={16} aria-hidden="true" /> Free WhatsApp AI chatbot</div>
            <h1 id="hero-title">
              Your WhatsApp,<br />
              <span>on <span className="underlined">autopilot.
                <svg viewBox="0 0 365 22" fill="currentColor" preserveAspectRatio="none" aria-hidden="true">
                  <path d="M1 18C49 5 158-5 279 4C310 6 346 11 364 18C278 7 134 6 9 22Q2 22 1 18Z" />
                </svg>
              </span></span>
            </h1>
            <p>Build a free AI chatbot that replies to customers 24/7 on your existing WhatsApp number. Scan a QR code and go live in minutes.</p>
            <div className="hero-actions">
              <StartLink />
              <a href="#use-cases" className="action action-secondary">
                <Play size={16} fill="currentColor" aria-hidden="true" /> Try the demo
              </a>
            </div>
          </div>
          <AssistantArt />
        </div>
      </section>
      <div className="benefits">
        <ul className="wrap grid grid-cols-2 lg:grid-cols-4">
          {benefits.map(({ icon: Icon, title, detail }) => (
            <li key={title}>
              <span className="benefit-icon"><Icon size={25} strokeWidth={1.8} aria-hidden="true" /></span>
              <div><strong>{title}</strong><p>{detail}</p></div>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
