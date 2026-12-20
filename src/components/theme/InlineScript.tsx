"use client";

// An inline <script> that runs while the server-rendered HTML is parsed, before
// first paint. React warns in development whenever it renders a <script> in the
// browser (where it would never run), so on the client it is rendered as inert
// text/plain; suppressHydrationWarning accepts the type mismatch. A client
// component so the `typeof window` check runs in the browser too. Pattern from
// node_modules/next/dist/docs/01-app/02-guides/preventing-flash-before-hydration.md.
export function InlineScript({ html }: { html: string }) {
  return (
    <script
      type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
