export const LOCALES = ["en", "es"] as const;

export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "en";

/** localStorage key that remembers the visitor's choice. */
export const LOCALE_STORAGE_KEY = "locale";

/** A value written once per locale, e.g. `{ en: "Code", es: "Código" }`. */
export type Localized<T = string> = Record<Locale, T>;

/** Same value in every locale (tech names, proper nouns...). */
export const same = <T,>(value: T): Localized<T> => ({ en: value, es: value });

export const isLocale = (value: unknown): value is Locale =>
  typeof value === "string" && (LOCALES as readonly string[]).includes(value);

/** Native names, so each option is readable by the people who need it. */
export const LOCALE_NAMES: Record<Locale, string> = { en: "English", es: "Español" };
