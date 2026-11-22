"use client";

import { motion } from "motion/react";
import { skillCategories } from "@/data/skills";
import { useI18n } from "@/i18n/I18nProvider";
import { AccentTitle } from "./AccentTitle";
import { GothicOrnament } from "./GothicOrnament";
import { SectionLayout } from "./SectionLayout";

interface SkillsProps {
  onBack: () => void;
}

export function Skills({ onBack }: SkillsProps) {
  const { t, pick } = useI18n();

  return (
    <SectionLayout
      id="skills"
      onBack={onBack}
      gradient
      title={<AccentTitle value={t.skills.title} />}
      subtitle={t.skills.subtitle}
    >
      <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {skillCategories.map(({ name, icon: Icon, items }, index) => {
          const categoryName = pick(name);
          return (
            <motion.li
              key={categoryName}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 + index * 0.08, ease: "easeOut" }}
              className="group relative rounded-lg border border-purple-500/20 bg-gradient-to-br from-purple-950/20 to-transparent p-6 transition-colors hover:border-purple-500/40"
            >
              <GothicOrnament position="top-right" size="small" className="opacity-20" />
              <h3 className="mb-4 flex items-center gap-3 pr-14 font-display tracking-[0.05em] text-gray-100">
                <Icon
                  className="h-6 w-6 text-purple-400 transition-transform group-hover:scale-110"
                  aria-hidden="true"
                />
                {categoryName}
              </h3>
              <ul className="flex flex-wrap gap-2">
                {pick(items).map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-purple-500/20 bg-purple-500/10 px-3 py-1 text-sm text-purple-200/90"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </motion.li>
          );
        })}
      </ul>
    </SectionLayout>
  );
}
