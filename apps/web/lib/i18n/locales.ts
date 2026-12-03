// The staff and QR language pickers use this list. Register each dictionary in context.tsx.
export const LOCALES = ["tr", "en", "es", "fr", "it", "pt"] as const;
export type Locale = (typeof LOCALES)[number];

export const LOCALE_TAGS: Record<Locale, string> = {
  tr: "tr-TR",
  en: "en-GB",
  es: "es-ES",
  fr: "fr-FR",
  it: "it-IT",
  pt: "pt-BR",
};

export const LOCALE_LABELS: Record<Locale, string> = {
  tr: "Türkçe",
  en: "English",
  es: "Español",
  fr: "Français",
  it: "Italiano",
  pt: "Português (Brasil)",
};

// English is the source language and the fallback for any missing message.
export const DEFAULT_LOCALE: Locale = "en";

// The language a new device starts in, before anyone picks one.
export const PREFERRED_LOCALE: Locale = "tr";

export function isLocale(value: string | null | undefined): value is Locale {
  return !!value && (LOCALES as readonly string[]).includes(value);
}
