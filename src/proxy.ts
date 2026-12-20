import { clerkMiddleware } from "@clerk/nextjs/server";
import { NextResponse, type NextRequest } from "next/server";
import { COUNTRY_COOKIE, countryFrom } from "@/lib/visitorCountry";

// The dashboard's AutoTranslate can start at once when the edge supplies a country.
function dashboardCountryResponse(request: NextRequest) {
  if (!/^\/dashboard(\/|$)/.test(request.nextUrl.pathname)) return;
  const country = countryFrom(request.headers);
  if (!country || request.cookies.get(COUNTRY_COOKIE)?.value === country) return;
  const response = NextResponse.next();
  // No expiry: it lasts for the browser session, so travellers get re-checked.
  response.cookies.set(COUNTRY_COOKIE, country, {
    path: "/",
    sameSite: "lax",
    secure: request.nextUrl.protocol === "https:",
  });
  return response;
}

export default clerkMiddleware(
  (_auth, request) => dashboardCountryResponse(request),
  { signInUrl: "/login", signUpUrl: "/signup" },
);

export const config = {
  matcher: [
    "/((?!_next|apple-icon|opengraph-image|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|xml|txt|webmanifest)).*)",
    "/(api|trpc)(.*)",
    "/__clerk/(.*)",
  ],
};
