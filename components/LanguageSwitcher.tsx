"use client";

import { LOCALES, LOCALE_NAMES } from "@/i18n/config";
import { useI18n } from "@/i18n/I18nProvider";
import { cn } from "@/lib/utils";

/** Two-option EN | ES toggle. Each button carries the language's native name for screen readers. */
export function LanguageSwitcher({ className }: { className?: string }) {
  const { locale, setLocale, t } = useI18n();

  return (
    <div
      role="group"
      aria-label={t.language.groupLabel}
      className={cn(
        "flex items-center rounded-full border border-purple-500/30 bg-void/60 p-0.5 text-xs",
        className,
      )}
    >
      {LOCALES.map((option) => {
        const active = option === locale;
        return (
          <button
            key={option}
            type="button"
            lang={option}
            onClick={() => setLocale(option)}
            aria-pressed={active}
            aria-label={LOCALE_NAMES[option]}
            className={cn(
              "rounded-full px-2.5 py-1 font-display uppercase tracking-[0.15em] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-purple-300",
              active ? "bg-purple-500/80 text-white" : "text-gray-400 hover:text-purple-300",
            )}
          >
            {option}
          </button>
        );
      })}
    </div>
  );
}
