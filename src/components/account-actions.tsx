"use client";

import { UserButton, useAuth, useClerk } from "@clerk/nextjs";
import { ArrowRight, UserRound } from "lucide-react";
import Link from "next/link";
import { site } from "@/lib/site";

export function StartLink({ compact = false }: { compact?: boolean }) {
  const { isSignedIn } = useAuth();
  const { openUserProfile } = useClerk();
  const className = compact ? "action action-header" : "action action-primary";

  if (isSignedIn) {
    return (
      <button type="button" className={className} onClick={() => openUserProfile()}>
        <UserRound size={18} aria-hidden="true" /> My account
      </button>
    );
  }

  return (
    <Link href={site.signupUrl} className={className}>
      {compact ? (
        <>
          <span className="max-[561px]:hidden">Get started free</span>
          <span className="min-[561px]:hidden">Sign up</span>
        </>
      ) : "Build a free chatbot"}
      <ArrowRight size={compact ? 17 : 20} aria-hidden="true" />
    </Link>
  );
}

export function AccountActions({ login = "Log in", signup }: { login?: string; signup?: string }) {
  const { isSignedIn } = useAuth();

  if (isSignedIn) return <UserButton />;

  return (
    <>
      <Link href="/login" className="login-link">{login}</Link>
      {signup ? (
        <Link href={site.signupUrl} className="action action-header">
          {signup} <ArrowRight size={17} aria-hidden="true" />
        </Link>
      ) : <StartLink compact />}
    </>
  );
}
