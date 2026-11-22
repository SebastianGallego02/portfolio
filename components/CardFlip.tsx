"use client";

import { AnimatePresence, motion } from "motion/react";
import type { ReactNode } from "react";

interface CardFlipProps {
  /** Changing the key plays the exit animation of the old view, then the enter animation of the new one. */
  viewKey: string;
  children: ReactNode;
}

const EASE = [0.25, 0.46, 0.45, 0.94] as const;

export function CardFlip({ viewKey, children }: CardFlipProps) {
  return (
    <div className="relative min-h-screen w-full bg-black">
      <AnimatePresence
        mode="wait"
        initial={false}
        // The old view is gone and the new one is about to mount: start it at the top.
        onExitComplete={() => window.scrollTo({ top: 0, left: 0, behavior: "instant" })}
      >
        <motion.div
          key={viewKey}
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -50 }}
          transition={{ duration: 0.7, ease: EASE }}
          className="min-h-screen w-full"
        >
          {children}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
