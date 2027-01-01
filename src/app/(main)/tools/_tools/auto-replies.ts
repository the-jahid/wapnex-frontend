/** What each kind of business needs to know before it can answer. Fits after "Send us" and "Tell us". */
export const businesses = [
  { value: "shop", label: "Shop or online store", ask: "the product, size and colour you’re looking for" },
  { value: "food", label: "Restaurant, café or bakery", ask: "your order and address, or your table size and time" },
  { value: "beauty", label: "Salon, barber or spa", ask: "the service and the day you’d like" },
  { value: "clinic", label: "Clinic or dentist", ask: "the appointment you need and the days that suit you" },
  { value: "property", label: "Real estate", ask: "the area, your budget and how many bedrooms you need" },
  { value: "trades", label: "Plumber, electrician or other trade", ask: "what needs doing, your area and a photo if you have one" },
  { value: "school", label: "School, tutor or course", ask: "the course and the student’s age or level" },
  { value: "travel", label: "Hotel or travel", ask: "your dates and how many people are coming" },
  { value: "other", label: "Another business", ask: "what you need, with any details that help" },
] as const;

export const replyTimes = ["within a few minutes", "within an hour", "within a few hours", "by the end of the day", "within one working day"] as const;

export type Business = (typeof businesses)[number]["value"];
export type ReplyTime = (typeof replyTimes)[number];

/** `asks`: uses the kind of business. `waits`: says when you'll reply. `paste`: where it goes in the WhatsApp Business app. */
export const replyKinds = [
  { value: "greeting", label: "Greeting", asks: true, waits: true, paste: "Tools > Greeting message" },
  { value: "away", label: "Closed for the day", asks: true, waits: false, paste: "Tools > Away message" },
  { value: "busy", label: "Busy right now", asks: true, waits: true, paste: "Tools > Away message" },
  { value: "holiday", label: "On holiday", asks: true, waits: false, paste: "Tools > Away message" },
  { value: "price", label: "Price question", asks: true, waits: true, paste: "Tools > Quick replies" },
  { value: "booking", label: "Booking request", asks: false, waits: true, paste: "Tools > Quick replies" },
  { value: "order", label: "Order received", asks: false, waits: true, paste: "Tools > Quick replies" },
] as const;

export type ReplyKind = (typeof replyKinds)[number]["value"];

export type ReplyDetails = {
  kind: ReplyKind;
  business: Business;
  name: string;
  hours: string;
  holiday: string;
  back: string;
  soon: ReplyTime;
  link: string;
  emoji: boolean;
};

/** Three ways to say it. Anything the visitor hasn't filled in stays in [brackets]. */
export function writeReplies(details: ReplyDetails): { tone: string; text: string }[] {
  const { kind, soon, emoji } = details;
  const fill = (value: string, blank: string) => value.trim() || `[${blank}]`;
  const ask = businesses.find(({ value }) => value === details.business)!.ask;
  const name = fill(details.name, "Business name");
  const hours = fill(details.hours, "9 AM to 6 PM, Monday to Saturday");
  const holiday = fill(details.holiday, "the holidays");
  const back = fill(details.back, "day and date");
  const icon = (symbol: string) => (emoji ? ` ${symbol}` : "");

  const words: Record<ReplyKind, [friendly: string, formal: string, short: string]> = {
    greeting: [
      `Hi!${icon("👋")} Thanks for messaging ${name}. Tell us ${ask}, and we’ll reply ${soon}.`,
      `Hello, and thank you for contacting ${name}. Please send us ${ask}. We will reply ${soon}.`,
      `Hi, this is ${name}. What can we help you with? We reply ${soon}.`,
    ],
    away: [
      `Hi!${icon("🌙")} Thanks for messaging ${name}. We’re closed right now and open ${hours}. Tell us ${ask}, and we’ll answer as soon as we’re back.`,
      `Thank you for contacting ${name}. We are currently closed. Our opening hours are ${hours}. Please send us ${ask}, and we will reply when we reopen.`,
      `We’re closed now. Open ${hours}. Leave your message and we’ll reply when we’re back.`,
    ],
    busy: [
      `Hi!${icon("🙏")} We’ve got your message. We’re with customers at ${name} right now and will reply ${soon}. To save time, send us ${ask}.`,
      `Thank you for your message. Everyone at ${name} is helping other customers at the moment. We will reply ${soon}. In the meantime, please send us ${ask}.`,
      `Got your message, thanks. We’re with customers and will reply ${soon}.`,
    ],
    holiday: [
      `Hi!${icon("🎉")} ${name} is closed for ${holiday}, and we’re back on ${back}. Tell us ${ask}, and we’ll get back to you then.`,
      `Thank you for contacting ${name}. We are closed for ${holiday} and will reopen on ${back}. Please send us ${ask}, and we will reply when we return.`,
      `We’re closed for ${holiday} and back on ${back}. Leave your message and we’ll reply then.`,
    ],
    price: [
      `Thanks for asking!${icon("😊")} The price depends on a few details. Send us ${ask}, and we’ll reply with the exact price ${soon}.`,
      `Thank you for your interest in ${name}. To give you an exact price, please send us ${ask}. We will reply ${soon}.`,
      `Happy to help with a price. Send us ${ask}, and we’ll reply ${soon}.`,
    ],
    booking: [
      `Thanks for your booking request!${icon("📅")} We’re checking the time and will confirm ${soon}. Your booking isn’t final until you hear from us.`,
      `Thank you for your booking request with ${name}. We are checking availability and will confirm ${soon}. Your booking is final once we have confirmed it.`,
      `Booking request received. We’ll confirm the time ${soon}.`,
    ],
    order: [
      `Thank you for your order!${icon("🛍️")} We’re checking it now. You’ll hear from us ${soon} with the total and the delivery time.`,
      `Thank you for your order with ${name}. We are checking the details and will write to you ${soon} with the total and the delivery time.`,
      `Order received, thank you. We’ll confirm the total ${soon}.`,
    ],
  };

  const link = details.link.trim();
  return ["Friendly", "Formal", "Short"].map((tone, i) => ({
    tone,
    text: words[kind][i] + (link && `\n\n${kind === "price" ? "Our price list" : "More about us"}: ${link}`),
  }));
}
