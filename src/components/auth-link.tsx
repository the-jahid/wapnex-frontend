"use client";

import { useClerk } from "@clerk/nextjs";
import Link from "next/link";
import type { MouseEvent, ReactNode } from "react";
import { site } from "@/lib/site";

// The full auth pages show the logo above the form; the modal has to carry its own.
const appearance = { options: { logoPlacement: "inside" } } as const;

/**
 * Opens the log in or sign up form in a modal over the current page. It stays a
 * real link to the full auth page, so it still works in a new tab, before Clerk
 * has loaded, and when sign-up lives on another site.
 */
export function AuthLink({ mode, className, children }: {
  mode: "login" | "signup";
  className?: string;
  children: ReactNode;
}) {
  const clerk = useClerk();
  const href = mode === "login" ? "/login" : site.signupUrl;

  function open(event: MouseEvent<HTMLAnchorElement>) {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (!clerk.loaded || !href.startsWith("/")) return;
    event.preventDefault();
    if (mode === "login") clerk.openSignIn({ appearance });
    else clerk.openSignUp({ appearance });
  }

  return <Link href={href} className={className} onClick={open}>{children}</Link>;
}
