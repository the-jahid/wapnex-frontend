"use client";

import { MotionConfig } from "motion/react";

/** Turns off movement in every Motion animation for visitors who ask for less of it. */
export function MotionPreferences({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
