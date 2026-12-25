"use client";

import { UserButton, useAuth } from "@clerk/nextjs";
import { ArrowRight, LayoutDashboard } from "lucide-react";
import Link from "next/link";
import { AuthLink } from "./auth-link";

/** The words on the sign-up buttons, for pages in another language. */
export type StartLabels = { full: string; compact: string; short: string; dashboard: string };

const english: StartLabels = { full: "Build a free chatbot", compact: "Get started free", short: "Sign up", dashboard: "Dashboard" };

export function StartLink({ compact = false, className = compact ? "action action-header" : "action action-primary", labels = english }: {
  compact?: boolean;
  className?: string;
  labels?: StartLabels;
}) {
  const { isSignedIn } = useAuth();

  if (isSignedIn) {
    return (
      <Link href="/dashboard" className={className}>
        <LayoutDashboard size={18} aria-hidden="true" /> {labels.dashboard}
      </Link>
    );
  }

  return (
    <AuthLink mode="signup" className={className}>
      {compact ? (
        <>
          <span className="max-[561px]:hidden">{labels.compact}</span>
          <span className="min-[561px]:hidden">{labels.short}</span>
        </>
      ) : labels.full}
      <ArrowRight size={compact ? 17 : 20} aria-hidden="true" />
    </AuthLink>
  );
}

export function AccountActions({ login = "Log in", signup, labels }: { login?: string; signup?: string; labels?: StartLabels }) {
  const { isSignedIn } = useAuth();

  if (isSignedIn) {
    return (
      <>
        <StartLink compact labels={labels} />
        <UserButton />
      </>
    );
  }

  return (
    <>
      <AuthLink mode="login" className="login-link">{login}</AuthLink>
      {signup ? (
        <AuthLink mode="signup" className="action action-header">
          {signup} <ArrowRight size={17} aria-hidden="true" />
        </AuthLink>
      ) : <StartLink compact labels={labels} />}
    </>
  );
}
