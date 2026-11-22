"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { DEFAULT_LOCALE, isLocale, LOCALE_STORAGE_KEY, type Locale, type Localized } from "./config";
import { en, type Dictionary } from "./dictionaries/en";
import { es } from "./dictionaries/es";

const DICTIONARIES: Record<Locale, Dictionary> = { en, es };

interface I18nContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  /** UI strings for the active locale. */
  t: Dictionary;
  /** Picks the active locale's version of a localized content value. */
  pick: <T>(value: Localized<T>) => T;
}

const I18nContext = createContext<I18nContextValue | null>(null);

/**
 * Initial locale, in priority order: `?lang=es` in the URL (handy for sharing a
 * Spanish link), the visitor's saved choice, then the browser language.
 */
function detectLocale(): Locale {
  const fromQuery = new URLSearchParams(window.location.search).get("lang");
  if (isLocale(fromQuery)) return fromQuery;

  try {
    const saved = window.localStorage.getItem(LOCALE_STORAGE_KEY);
    if (isLocale(saved)) return saved;
  } catch {
    // Storage can be blocked (private mode, strict settings): fall through.
  }

  const browser = (navigator.languages?.[0] ?? navigator.language ?? "").slice(0, 2);
  return isLocale(browser) ? browser : DEFAULT_LOCALE;
}

export function I18nProvider({ children }: { children: ReactNode }) {
  // The static HTML is rendered in the default locale; the real one is applied after hydration.
  const [locale, setLocaleState] = useState<Locale>(DEFAULT_LOCALE);

  useEffect(() => {
    setLocaleState(detectLocale());
  }, []);

  // Each page sets its own tab title (see useDocumentTitle).
  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
    try {
      window.localStorage.setItem(LOCALE_STORAGE_KEY, next);
    } catch {
      // Not persisted, but the switch still works for this visit.
    }
  }, []);

  const value = useMemo<I18nContextValue>(
    () => ({
      locale,
      setLocale,
      t: DICTIONARIES[locale],
      pick: (localized) => localized[locale],
    }),
    [locale, setLocale],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const context = useContext(I18nContext);
  if (!context) throw new Error("useI18n must be used inside <I18nProvider>");
  return context;
}
