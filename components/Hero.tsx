"use client";

import { motion } from "motion/react";
import { Sparkles } from "lucide-react";
import { useI18n } from "@/i18n/I18nProvider";
import { sectionHref, type SectionId } from "@/lib/sections";
import { TitleOrnament } from "./TitleOrnament";
import { FloatingParticles } from "./FloatingParticles";

const MENU_ITEMS: { section: SectionId; primary?: boolean }[] = [
  { section: "projects", primary: true },
  { section: "about" },
  { section: "skills" },
  { section: "experience" },
  { section: "contact" },
];

export function Hero() {
  const { t } = useI18n();

  return (
    <section
      aria-labelledby="hero-title"
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-black"
    >
      {/* Background with vignette effect */}
      <div className="bg-vignette absolute inset-0" aria-hidden="true" />

      <FloatingParticles />

      <div className="relative z-10 mx-auto max-w-4xl px-4 py-16 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="mb-10 sm:mb-16"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mb-4"
            aria-hidden="true"
          >
            <TitleOrnament position="top" />
          </motion.div>

          <motion.h1
            id="hero-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.7 }}
            className="text-glow mb-4 font-display text-4xl tracking-[0.1em] text-gray-100 md:text-6xl"
          >
            Sebastian Gallego Loaiza
          </motion.h1>
          <p className="text-xl text-gray-100 sm:text-2xl">{t.hero.role}</p>
          <p className="mx-auto mt-3 max-w-xl text-sm text-gray-400 sm:text-base">{t.hero.tagline}</p>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.9 }}
            className="mt-4"
            aria-hidden="true"
          >
            <TitleOrnament position="bottom" />
          </motion.div>
        </motion.div>

        {/* Menu */}
        <nav aria-label={t.hero.menuLabel}>
          <ul className="space-y-4">
            {MENU_ITEMS.map((item, index) => (
              <motion.li
                key={item.section}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 1.4 + index * 0.1 }}
              >
                {item.primary ? (
                  <a
                    href={sectionHref(item.section)}
                    className="group relative inline-flex items-center gap-3 font-display uppercase tracking-[0.2em] text-gray-100 transition-all hover:text-purple-300"
                  >
                    <Sparkles className="h-4 w-4 text-purple-400 opacity-0 transition-opacity group-hover:opacity-100" aria-hidden="true" />
                    <span className="relative">
                      {t.hero.menu[item.section]}
                      <span className="absolute -bottom-1 left-0 h-px w-0 bg-purple-400 transition-all duration-300 group-hover:w-full" aria-hidden="true" />
                    </span>
                    <Sparkles className="h-4 w-4 text-purple-400 opacity-0 transition-opacity group-hover:opacity-100" aria-hidden="true" />
                  </a>
                ) : (
                  <a
                    href={sectionHref(item.section)}
                    className="group relative font-display tracking-[0.15em] text-gray-300 transition-colors hover:text-purple-300"
                  >
                    <span className="relative">
                      {t.hero.menu[item.section]}
                      <span className="absolute -bottom-1 left-0 h-px w-0 bg-purple-400 transition-all duration-300 group-hover:w-full" aria-hidden="true" />
                    </span>
                  </a>
                )}
              </motion.li>
            ))}
          </ul>
        </nav>

        {/* Decorative corner elements */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 2 }}
          className="absolute bottom-8 left-8 flex gap-3"
          aria-hidden="true"
        >
          <div className="h-3 w-3 rounded-full bg-purple-500/60" />
          <div className="h-3 w-3 rounded-full bg-purple-400/60" />
          <div className="h-3 w-3 rounded-full bg-purple-300/60" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 2 }}
          className="absolute bottom-8 right-8"
          aria-hidden="true"
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-purple-400/60">
            <div className="h-6 w-6 rounded-full bg-purple-400/60" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
