import { ClerkFailed, ClerkLoading } from "@clerk/nextjs";
import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { Logo } from "@/components/logo";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
  alternates: { canonical: null },
};

const loading = <p role="status">Loading your account…</p>;

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <main className="auth-page">
      <Logo />
      <Suspense fallback={loading}>
        <ClerkLoading>{loading}</ClerkLoading>
        <ClerkFailed>
          <p role="alert">We couldn’t load the form. Check your connection and refresh the page.</p>
        </ClerkFailed>
        {children}
      </Suspense>
      <Link href="/" className="inline-flex items-center gap-2 font-medium hover:underline">
        <ArrowLeft size={16} aria-hidden="true" /> Back to Wapnex
      </Link>
    </main>
  );
}
