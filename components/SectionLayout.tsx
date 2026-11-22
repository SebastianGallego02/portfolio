"use client";

import { motion } from "motion/react";
import { useEffect, useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import type { SectionId } from "@/lib/sections";
import { BackButton } from "./BackButton";
import { FloatingParticles } from "./FloatingParticles";
import { GothicOrnament } from "./GothicOrnament";

interface SectionLayoutProps {
  id: SectionId;
  /** Heading content; wrap the accent word in <span className="text-purple-400">. */
  title: ReactNode;
  subtitle?: ReactNode;
  onBack: () => void;
  /** Tailwind max-width class for the content column. */
  width?: "max-w-5xl" | "max-w-6xl" | "max-w-7xl";
  /** Soft vertical gradient instead of a flat background. */
  gradient?: boolean;
  children: ReactNode;
}

/** Shared frame for every section: background, particles, ornaments, back button and heading. */
export function SectionLayout({
  id,
  title,
  subtitle,
  onBack,
  width = "max-w-6xl",
  gradient = false,
  children,
}: SectionLayoutProps) {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const headingId = `${id}-title`;

  // Move focus to the new heading so keyboard and screen-reader users land on the section.
  useEffect(() => {
    headingRef.current?.focus({ preventScroll: true });
  }, []);

  return (
    <section
      aria-labelledby={headingId}
      className={cn(
        "relative min-h-screen overflow-x-hidden px-4 pb-20 pt-40",
        gradient ? "bg-gradient-to-b from-void via-[#0f0f1a] to-void" : "bg-void",
      )}
    >
      <FloatingParticles />
      <BackButton onBack={onBack} />

      <GothicOrnament position="bottom-left" size="xlarge" className="opacity-90" />
      <GothicOrnament position="bottom-right" size="xlarge" className="opacity-90" />

      <div className={cn("relative z-10 mx-auto", width)}>
        <motion.header
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <h2
            id={headingId}
            ref={headingRef}
            tabIndex={-1}
            className="mb-4 font-display text-4xl text-gray-100 focus:outline-none md:text-5xl"
          >
            {title}
          </h2>
          <div className="mx-auto h-1 w-20 bg-purple-500" aria-hidden="true" />
          {subtitle && <p className="mx-auto mt-6 max-w-2xl text-gray-400">{subtitle}</p>}
        </motion.header>

        {children}
      </div>
    </section>
  );
}
