import { cookies } from "next/headers";
import { defaultLocale, dictionaries, isLocale, LOCALE_COOKIE, type Locale } from "@/content/i18n";

// The visitor's language, from the cookie the globe menu sets. Reading it makes pages render per request.
// The GitHub Pages preview is static, so it has no request to read: it always uses the default language.
export async function getLocale(): Promise<Locale> {
  if (process.env.NEXT_PUBLIC_STATIC_PREVIEW === "1") return defaultLocale;
  const value = (await cookies()).get(LOCALE_COOKIE)?.value;
  return isLocale(value) ? value : defaultLocale;
}

export async function getDictionary() {
  const locale = await getLocale();
  return { locale, dict: dictionaries[locale] };
}
