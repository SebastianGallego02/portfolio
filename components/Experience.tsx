"use client";

import { motion } from "motion/react";
import { educationEntries, experienceEntries } from "@/data/experience";
import { useI18n } from "@/i18n/I18nProvider";
import type { TimelineEntry } from "@/types";
import { AccentTitle } from "./AccentTitle";
import { GothicOrnament } from "./GothicOrnament";
import { SectionLayout } from "./SectionLayout";

interface ExperienceProps {
  onBack: () => void;
}

function Timeline({
  heading,
  entries,
  from,
}: {
  heading: string;
  entries: TimelineEntry[];
  from: "left" | "right";
}) {
  const { pick } = useI18n();
  const offset = from === "left" ? -50 : 50;

  return (
    <motion.div
      initial={{ opacity: 0, x: offset }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      className="relative"
    >
      <h3 className="mb-8 text-center font-display text-2xl tracking-[0.05em] text-gray-100 md:text-left">
        {heading}
      </h3>

      {/* Timeline line */}
      <div className="absolute bottom-0 left-8 top-16 w-0.5 bg-purple-500/30" aria-hidden="true" />

      <ol className="relative space-y-8">
        {entries.map((entry, index) => {
          const highlights = entry.highlights ? pick(entry.highlights) : [];
          return (
            <motion.li
              key={entry.title.en}
              initial={{ opacity: 0, x: offset * 0.6 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
              className="relative pl-20"
            >
              <div
                className="absolute left-6 top-6 z-10 h-4 w-4 rounded-full border-2 border-void bg-purple-500"
                aria-hidden="true"
              />
              <div className="relative rounded-lg border border-purple-500/20 bg-gradient-to-br from-purple-950/10 to-transparent p-6 transition-colors hover:border-purple-500/40">
                <GothicOrnament position="top-right" className="opacity-20" />
                <p className="mb-2 text-sm text-purple-400">{pick(entry.dateRange)}</p>
                <h4 className="text-lg text-gray-100">{pick(entry.title)}</h4>
                <p className="mb-3 text-sm text-purple-200/70">{pick(entry.organization)}</p>
                {highlights.length > 0 && (
                  <ul className="space-y-2 text-sm leading-relaxed text-gray-400">
                    {highlights.map((highlight) => (
                      <li key={highlight} className="flex gap-2">
                        <span className="mt-px text-purple-400" aria-hidden="true">
                          ♦
                        </span>
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </motion.li>
          );
        })}
      </ol>
    </motion.div>
  );
}

export function Experience({ onBack }: ExperienceProps) {
  const { t } = useI18n();

  return (
    <SectionLayout id="experience" onBack={onBack} title={<AccentTitle value={t.experience.title} />}>
      <div className="grid gap-12 lg:grid-cols-[3fr_2fr] lg:gap-16">
        <Timeline heading={t.experience.experienceHeading} entries={experienceEntries} from="left" />
        <Timeline heading={t.experience.educationHeading} entries={educationEntries} from="right" />
      </div>
    </SectionLayout>
  );
}
