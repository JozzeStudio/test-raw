// The site's languages. The globe in the header (components/v8/Header.tsx) sets the cookie; page copy is English.
export const locales = ["en", "nl", "es"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";
export const LOCALE_COOKIE = "rd-lang";

export const localeNames: Record<Locale, string> = { en: "English", nl: "Nederlands", es: "Español" };

export function isLocale(value: string | undefined): value is Locale {
  return !!value && (locales as readonly string[]).includes(value);
}

