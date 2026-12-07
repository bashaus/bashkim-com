import { z } from "zod";

export enum Locale {
  CA = "ca", // Catalan (Català)
  EN = "en", // English
  ES = "es", // Spanish (Español)
  PSEUDO = "qps-ploc", // Pseduo-localization
}

export const locales = [
  Locale.CA,
  Locale.EN,
  Locale.ES,
  ...(process.env.NODE_ENV === "development" ? [Locale.PSEUDO] : []),
] as const;

export const localeSchema = z.enum(locales);

export function isLocale(value?: unknown): value is Locale {
  const response = localeSchema.safeParse(value);
  return response.success;
}

export const defaultLocale = Locale.EN;

export type LocaleDetails = {
  locale: Locale;
  localeName: string;
  englishName: string;
};

export const localeDetails: Record<Locale, LocaleDetails> = {
  [Locale.EN]: {
    locale: Locale.EN,
    localeName: "English",
    englishName: "English",
  },
  [Locale.ES]: {
    locale: Locale.ES,
    localeName: "Español",
    englishName: "Spanish",
  },
  [Locale.CA]: {
    locale: Locale.CA,
    localeName: "Català",
    englishName: "Catalan",
  },
  [Locale.PSEUDO]: {
    locale: Locale.PSEUDO,
    localeName: "[Ƥşḗŭḓǿ]",
    englishName: "Pseudolocale",
  },
};
