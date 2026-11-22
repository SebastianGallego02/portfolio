"use client";

import { motion } from "motion/react";
import { Cloud, Code2, Languages, Workflow } from "lucide-react";
import { useI18n } from "@/i18n/I18nProvider";
import { AccentTitle } from "./AccentTitle";
import { GothicOrnament } from "./GothicOrnament";
import { ImageWithFallback } from "./ImageWithFallback";
import { SectionLayout } from "./SectionLayout";

interface AboutProps {
  onBack: () => void;
}

/** Icons for the three feature cards, in the same order as `t.about.features`. */
const FEATURE_ICONS = [Code2, Workflow, Cloud];

export function About({ onBack }: AboutProps) {
  const { t } = useI18n();

  return (
    <SectionLayout id="about" onBack={onBack} gradient title={<AccentTitle value={t.about.title} />}>
      <div className="mb-16 grid items-center gap-12 md:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative"
        >
          <div className="relative overflow-hidden rounded-lg border border-purple-500/20 shadow-2xl shadow-purple-500/10">
            <GothicOrnament position="top-left" />
            <GothicOrnament position="bottom-right" />
            <ImageWithFallback src="/images/yo.jpg" alt={t.about.photoAlt} className="h-auto w-full rounded-lg" />
            <div className="absolute inset-0 bg-gradient-to-t from-void via-transparent to-transparent" />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="space-y-6 leading-relaxed text-gray-300"
        >
          {t.about.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}

          <div className="rounded-lg border border-purple-500/20 bg-purple-500/5 p-5">
            <h3 className="mb-3 flex items-center gap-2 text-gray-100">
              <Languages className="h-5 w-5 text-purple-400" aria-hidden="true" />
              {t.about.languagesTitle}
            </h3>
            <dl className="space-y-1 text-sm">
              {t.about.languages.map(({ name, level }) => (
                <div key={name}>
                  <dt className="inline text-purple-400">{name}: </dt>
                  <dd className="inline text-gray-300">{level}</dd>
                </div>
              ))}
            </dl>
          </div>
        </motion.div>
      </div>

      <ul className="grid gap-8 md:grid-cols-3">
        {t.about.features.map(({ title, description }, index) => {
          const Icon = FEATURE_ICONS[index] ?? Code2;
          return (
            <motion.li
              key={title}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
              className="group relative rounded-lg border border-purple-500/20 bg-gradient-to-br from-purple-950/20 to-transparent p-6 transition-colors hover:border-purple-500/40"
            >
              <GothicOrnament position="top-right" className="mt-4 opacity-20" />
              <div className="mb-4 text-purple-400 transition-transform group-hover:scale-110">
                <Icon className="h-6 w-6" aria-hidden="true" />
              </div>
              <h3 className="mb-2 text-gray-100">{title}</h3>
              <p className="text-gray-400">{description}</p>
            </motion.li>
          );
        })}
      </ul>
    </SectionLayout>
  );
}
