"use client";

import { motion, useReducedMotion } from "motion/react";
import { ArrowLeft, Home } from "lucide-react";
import { useI18n } from "@/i18n/I18nProvider";

interface BackButtonProps {
  onBack: () => void;
}

export function BackButton({ onBack }: BackButtonProps) {
  const reduceMotion = useReducedMotion();
  const { t } = useI18n();

  return (
    <motion.button
      type="button"
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
      onClick={onBack}
      aria-label={t.common.backToMenu}
      className="group fixed left-4 top-20 z-40 flex items-center gap-3 rounded-lg bg-gradient-to-r from-purple-600 to-purple-500 p-3 text-white shadow-2xl shadow-purple-500/30 transition-all hover:from-purple-500 hover:to-purple-400 hover:shadow-purple-400/50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-300 md:left-8 md:px-6 md:py-4"
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      <ArrowLeft className="h-6 w-6 transition-transform group-hover:-translate-x-1" aria-hidden="true" />
      <span className="hidden font-display text-sm leading-tight tracking-wider md:inline">
        {t.common.backToMenu}
      </span>
      <Home className="hidden h-4 w-4 opacity-70 md:block" aria-hidden="true" />

      {/* Glow effect */}
      {!reduceMotion && (
        <motion.span
          aria-hidden="true"
          className="absolute inset-0 rounded-lg bg-purple-400/20 blur-xl"
          animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        />
      )}
    </motion.button>
  );
}
