import { ar } from "@/content/ar";
import { en } from "@/content/en";
import type { Locale, SiteContent } from "@/content/types";

/** All languages the site supports. Arabic is the default. */
export const locales: Locale[] = ["ar", "en"];

export function isLocale(value: string): value is Locale {
  return (locales as string[]).includes(value);
}

/** Returns the full content object for a language. */
export function getContent(locale: Locale): SiteContent {
  return locale === "ar" ? ar : en;
}

/** Text direction for the <html dir> attribute. */
export function dirFor(locale: Locale): "rtl" | "ltr" {
  return locale === "ar" ? "rtl" : "ltr";
}

/** The other language — used by the language-toggle button. */
export function otherLocale(locale: Locale): Locale {
  return locale === "ar" ? "en" : "ar";
}
