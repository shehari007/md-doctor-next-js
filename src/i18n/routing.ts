import { defineRouting } from "next-intl/routing";

export const locales = ["en", "tr", "ar", "ur"] as const;
export type AppLocale = (typeof locales)[number];

/** Languages that render right-to-left. */
export const rtlLocales: readonly AppLocale[] = ["ar", "ur"];

export function getDirection(locale: string): "rtl" | "ltr" {
  return rtlLocales.includes(locale as AppLocale) ? "rtl" : "ltr";
}

export const localeMeta: Record<
  AppLocale,
  { label: string; english: string; flag: string; dir: "rtl" | "ltr" }
> = {
  en: { label: "English", english: "English", flag: "🇬🇧", dir: "ltr" },
  tr: { label: "Türkçe", english: "Turkish", flag: "🇹🇷", dir: "ltr" },
  ar: { label: "العربية", english: "Arabic", flag: "🇸🇦", dir: "rtl" },
  ur: { label: "اردو", english: "Urdu", flag: "🇵🇰", dir: "rtl" },
};

export const routing = defineRouting({
  locales,
  defaultLocale: "en",
  localePrefix: "always",
});
