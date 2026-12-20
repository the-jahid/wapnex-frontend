import { ClerkProvider } from "@clerk/nextjs";
import { Analytics } from "@vercel/analytics/next";
import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Manrope } from "next/font/google";
import { preconnect } from "react-dom";
import { AccountBlockedScreen } from "@/components/nav/AccountBlockedScreen";
import { MaintenanceScreen } from "@/components/nav/MaintenanceScreen";
import { SignedOutGate } from "@/components/nav/SignedOutGate";
import { TechnicalIssueNotice } from "@/components/nav/TechnicalIssueNotice";
import { InlineScript } from "@/components/theme/InlineScript";
import { ThemeProvider } from "@/components/theme/ThemeProvider";
import { themeInitScript } from "@/components/theme/theme-constants";
import { AutoTranslate } from "@/components/translate/AutoTranslate";
import { site } from "@/lib/site";
import "./dashboard.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  preload: false,
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `Dashboard | ${site.name}`, template: `%s | ${site.name}` },
  description: "Manage your WhatsApp AI chat agents, conversations, orders and follow-ups.",
  applicationName: site.name,
  robots: {
    index: false,
    follow: false,
    googleBot: { index: false, follow: false },
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f7f9fa" },
    { media: "(prefers-color-scheme: dark)", color: "#000000" },
  ],
};

function apiOrigin(): string | null {
  try {
    return new URL(process.env.NEXT_PUBLIC_BASE_SERVER_URL ?? "").origin;
  } catch {
    return null;
  }
}

// A root layout of its own: the dashboard has its own stylesheet and themes,
// which must not reach the marketing pages (or theirs the dashboard).
export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  // Every dashboard page loads its lists from the API, which is another
  // origin, so the browser can open that connection (DNS, TCP, TLS) while the
  // page is still booting rather than when the first list is requested. The
  // API is fetched without credentials, so the warmed connection is the
  // anonymous kind those requests (and their CORS preflights) use.
  const origin = apiOrigin();
  if (origin) preconnect(origin, { crossOrigin: "anonymous" });
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${manrope.variable} h-full antialiased`}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        {/* Runs during HTML parsing so `data-theme` is set before first paint. */}
        <InlineScript html={themeInitScript} />
      </head>
      <body className="min-h-full flex flex-col">
        <ThemeProvider>
          <ClerkProvider
            signInUrl="/login"
            signUpUrl="/signup"
            signInFallbackRedirectUrl="/dashboard"
            signUpFallbackRedirectUrl="/dashboard/chat"
            afterSignOutUrl="/"
          >
            <SignedOutGate>{children}</SignedOutGate>
            <TechnicalIssueNotice />
            <MaintenanceScreen />
            <AccountBlockedScreen />
          </ClerkProvider>
        </ThemeProvider>
        <AutoTranslate />
        <Analytics />
      </body>
    </html>
  );
}
