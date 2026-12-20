"use client";

import { UserButton, useAuth } from "@clerk/nextjs";
import { ArrowRight, LayoutDashboard } from "lucide-react";
import Link from "next/link";
import { AuthLink } from "./auth-link";

export function StartLink({ compact = false, className = compact ? "action action-header" : "action action-primary" }: {
  compact?: boolean;
  className?: string;
}) {
  const { isSignedIn } = useAuth();

  if (isSignedIn) {
    return (
      <Link href="/dashboard" className={className}>
        <LayoutDashboard size={18} aria-hidden="true" /> Dashboard
      </Link>
    );
  }

  return (
    <AuthLink mode="signup" className={className}>
      {compact ? (
        <>
          <span className="max-[561px]:hidden">Get started free</span>
          <span className="min-[561px]:hidden">Sign up</span>
        </>
      ) : "Build a free chatbot"}
      <ArrowRight size={compact ? 17 : 20} aria-hidden="true" />
    </AuthLink>
  );
}

export function AccountActions({ login = "Log in", signup }: { login?: string; signup?: string }) {
  const { isSignedIn } = useAuth();

  if (isSignedIn) {
    return (
      <>
        <StartLink compact />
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
      ) : <StartLink compact />}
    </>
  );
}
