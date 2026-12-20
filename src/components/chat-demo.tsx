"use client";

import { CheckCheck, ChevronDown, RotateCcw, Sparkles } from "lucide-react";
import { useState } from "react";
import { useCases } from "@/lib/site";
import { Icon } from "./icon";
import { GlowingEffect } from "./ui/glowing-effect";

type Sample = {
  label: string;
  name: string;
  questions: [string, string, string][];
};

const examples: Record<(typeof useCases)[number]["icon"], Sample> = {
  utensils: {
    label: "Food & dining",
    name: "Sweet Crumbs Bakery",
    questions: [
      ["Delivery", "Do you deliver on Sundays?", "Yes! We deliver every day from 9 AM to 9 PM. Delivery is free within 5 km."],
      ["Eggless cakes", "Can I get an eggless chocolate cake?", "Of course! Our chocolate truffle cake comes in eggless 500 g and 1 kg sizes. Which would you like?"],
      ["Opening hours", "Hi! Are you open today? 👋", "Yes! We’re open until 8 PM 😊"],
    ],
  },
  store: {
    label: "Online stores",
    name: "Cotton & Co.",
    questions: [
      ["Sizing", "Do you have a size guide for the linen shirt?", "Yes! Our medium measures 40 inches around the chest and the large is 42. Would you like the length too?"],
      ["Shipping", "When would my order arrive?", "Standard delivery takes 3–5 working days. We also offer next-day delivery in the city."],
      ["Returns", "What if it doesn’t fit?", "You can exchange unworn items with the tags attached within 14 days of delivery."],
    ],
  },
  clinic: {
    label: "Clinics & salons",
    name: "The Curl Studio",
    questions: [
      ["Hours", "Are you open after work?", "We’re open until 8 PM Tuesday through Saturday. Our last haircut starts at 7 PM."],
      ["Booking", "How do I book a cut?", "Send your preferred day and time here. Our receptionist will check availability and confirm your visit."],
    ],
  },
  building: {
    label: "Real estate",
    name: "Green Lane Homes",
    questions: [
      ["Availability", "Do you have any two-bedroom apartments?", "Yes, we have two near the park. What’s your monthly budget?"],
      ["Viewings", "Can I view a flat on Saturday?", "We offer Saturday tours between 10 AM and 3 PM. Which building would you like to see?"],
    ],
  },
  sparkles: {
    label: "Coaching",
    name: "Stride Coaching",
    questions: [
      ["Courses", "Is there a beginner running program?", "Yes! Our six-week starter plan combines walking with short runs. You’ll need three mornings a week."],
      ["Trial", "Can I try one class?", "Your first Saturday group session is free. Shall I pass your name to the coach?"],
    ],
  },
  graduation: {
    label: "Education",
    name: "Maple Music School",
    questions: [
      ["Admissions", "Can my daughter start piano at age six?", "Yes! Our beginner piano classes are for ages 5–8. Has she played before?"],
      ["Class times", "When are the classes?", "We have beginner groups on Tuesdays at 4 PM and Saturdays at 10 AM."],
    ],
  },
  plane: {
    label: "Travel",
    name: "Bayview Hotel",
    questions: [
      ["Check-in", "What time can we check in?", "Check-in starts at 2 PM. If you arrive early, we can store your luggage at reception."],
      ["Breakfast", "Does the room include breakfast?", "Yes, breakfast is included for two guests and is served from 7 AM to 10 AM."],
    ],
  },
  briefcase: {
    label: "Local services",
    name: "Fresh Start Cleaning",
    questions: [
      ["Estimates", "Can I get a quote for a deep clean?", "Of course! How many bedrooms and bathrooms do you have, and which area are you in?"],
      ["Supplies", "Do I need to provide cleaning supplies?", "Our team brings all the equipment and supplies. Let us know if you prefer a fragrance-free clean."],
    ],
  },
};

export function ChatDemo() {
  const [industry, setIndustry] = useState<keyof typeof examples>("utensils");
  const [topic, setTopic] = useState(0);
  const example = examples[industry];
  const [, question, answer] = example.questions[topic];

  function selectIndustry(icon: keyof typeof examples) {
    setIndustry(icon);
    setTopic(0);
  }

  return (
    <div className="demo-layout">
      <div>
        <p className="eyebrow">Interactive demo</p>
        <h2 id="use-cases-title">WhatsApp chatbot examples for your business</h2>
        <p className="intro">Choose a business, then try a question to preview the conversation.</p>
        <label className="industry-select">
          <span className="sr-only">Choose a business</span>
          <Icon name={industry} className="pointer-events-none absolute left-4 size-5 text-green" />
          <select value={industry} onChange={(event) => selectIndustry(event.target.value as keyof typeof examples)}>
            {useCases.map(({ icon }) => (
              <option key={icon} value={icon}>{examples[icon].label}</option>
            ))}
          </select>
          <ChevronDown size={18} className="pointer-events-none absolute right-4" aria-hidden="true" />
        </label>
        <div className="industry-list" role="group" aria-label="Choose a business">
          {useCases.map(({ icon }) => (
            <button
              key={icon}
              aria-pressed={icon === industry}
              onClick={() => selectIndustry(icon)}
            >
              <Icon name={icon} className="size-[17px]" />
              {examples[icon].label}
            </button>
          ))}
        </div>
      </div>
      <div className="demo-frame">
        <GlowingEffect spread={40} proximity={64} inactiveZone={0.01} borderWidth={3} disabled={false} />
        <div className="demo-chat">
          <div className="chat-head">
            <span className="grid size-10 shrink-0 place-items-center rounded-full bg-white/15">
              <Icon name={industry} className="size-5" />
            </span>
            <div>
              <strong>{example.name}</strong>
              <p className="flex items-center gap-1 text-xs text-emerald-100">
                <Sparkles size={12} aria-hidden="true" /> AI assistant
              </p>
            </div>
            <button
              className="ml-auto rounded-full p-2 hover:bg-white/15"
              aria-label="Reset demo"
              onClick={() => selectIndustry("utensils")}
            >
              <RotateCcw size={18} aria-hidden="true" />
            </button>
          </div>
          <div className="chat-body" aria-live="polite" aria-atomic="true">
            <span className="chat-caption">Example conversation</span>
            <p className="chat-request">{question}<CheckCheck aria-hidden="true" size={16} /></p>
            <p className="chat-reply" key={answer}>{answer}</p>
          </div>
          <div className="quick-replies" role="group" aria-label="Try a question">
            {example.questions.map(([label], index) => (
              <button key={label} aria-pressed={index === topic} onClick={() => setTopic(index)}>
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
