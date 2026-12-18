import { clerkMiddleware } from "@clerk/nextjs/server";

export default clerkMiddleware({ signInUrl: "/login", signUpUrl: "/signup" });

export const config = {
  matcher: [
    // Serve the public blog and its share images without a Clerk session handshake.
    "/((?!(?:(?:it|pt-br)/)?blog(?:/|$)|_next|apple-icon|opengraph-image|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|xml|txt|webmanifest)).*)",
    "/(api|trpc)(.*)",
    "/__clerk/(.*)",
  ],
};
