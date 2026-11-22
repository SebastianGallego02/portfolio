"use client";

import { MotionConfig } from "motion/react";
import type { ReactNode } from "react";
import { I18nProvider } from "@/i18n/I18nProvider";

/**
 * App-wide client providers. They live in the root layout so the chosen language
 * survives client-side navigation between the home page and the case studies.
 */
export function Providers({ children }: { children: ReactNode }) {
  return (
    <I18nProvider>
      {/* Honour the OS "reduce motion" setting for every transform animation. */}
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </I18nProvider>
  );
}
