/**
 * What Meta charges in US dollars for one service message (a chatbot's or a person's reply) on the
 * WhatsApp Business Platform, after the 1,000 free ones a month. From Meta's rate cards effective
 * 1 October 2026 and 1 January 2027; from2027 is set only where the price changes.
 * https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing
 */
export const serviceRates: { market: string; rate: number; from2027?: number }[] = [
  { market: "Argentina", rate: 0.026 },
  { market: "Bangladesh", rate: 0.0037 },
  { market: "Brazil", rate: 0.0068 },
  { market: "Chile", rate: 0.02 },
  { market: "Colombia", rate: 0.0008, from2027: 0.002 },
  { market: "Egypt", rate: 0.0036 },
  { market: "France", rate: 0.03 },
  { market: "Germany", rate: 0.055 },
  { market: "Hong Kong", rate: 0.026 },
  { market: "Hungary", rate: 0.035 },
  { market: "India", rate: 0.0014, from2027: 0.0012 },
  { market: "Indonesia", rate: 0.025, from2027: 0.0199 },
  { market: "Iraq", rate: 0.0079 },
  { market: "Israel", rate: 0.0053 },
  { market: "Italy", rate: 0.03 },
  { market: "Kazakhstan", rate: 0.018 },
  { market: "Kuwait", rate: 0.044 },
  { market: "Malaysia", rate: 0.014 },
  { market: "Mexico", rate: 0.0085 },
  { market: "Morocco", rate: 0.023 },
  { market: "Netherlands", rate: 0.05 },
  { market: "Nepal", rate: 0.0034 },
  { market: "Nigeria", rate: 0.0067 },
  { market: "Oman", rate: 0.0247 },
  { market: "Pakistan", rate: 0.015 },
  { market: "Peru", rate: 0.03 },
  { market: "Poland", rate: 0.0122 },
  { market: "Qatar", rate: 0.012 },
  { market: "Romania", rate: 0.029 },
  { market: "Russia", rate: 0.04 },
  { market: "Saudi Arabia", rate: 0.0107 },
  { market: "Singapore", rate: 0.016 },
  { market: "South Africa", rate: 0.0095 },
  { market: "Spain", rate: 0.02 },
  { market: "Sri Lanka", rate: 0.002 },
  { market: "Türkiye", rate: 0.0009 },
  { market: "Ukraine", rate: 0.0298 },
  { market: "United Arab Emirates", rate: 0.0157 },
  { market: "United Kingdom", rate: 0.022 },
  { market: "United States & Canada", rate: 0.0034 },
  { market: "Rest of Africa", rate: 0.004 },
  { market: "Rest of Asia Pacific", rate: 0.0113 },
  { market: "Rest of Central & Eastern Europe", rate: 0.0212 },
  { market: "Rest of Latin America", rate: 0.0113 },
  { market: "Rest of Middle East", rate: 0.0091 },
  { market: "Rest of Western Europe", rate: 0.0171 },
  { market: "Other", rate: 0.0077 },
];

export const FREE_REPLIES = 1000;

export const monthlyFee = (replies: number, rate: number) => Math.max(0, replies - FREE_REPLIES) * rate;

export const dollars = (amount: number) =>
  `$${amount.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
/** $0.022 and $0.0014, but $0.02 rather than $0.0200. */
export const perReply = (rate: number) => `$${Number(rate.toFixed(4))}`;
