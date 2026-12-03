/**
 * Lightweight bilingual helpers shared by client components.
 *
 * The app supports two locales (`es`, `en`). Many components historically computed
 * `const isEn = lang === "en" || dict?.header?.features === "Features"` inline.
 * Centralizing it here keeps the detection rule identical everywhere.
 */
export type AppLang = "es" | "en";

export function resolveIsEnglish(lang?: string, dict?: { header?: { features?: string } }): boolean {
  return lang === "en" || dict?.header?.features === "Features";
}

/** Pick the localized variant of a string pair. */
export function t(isEn: boolean, es: string, en: string): string {
  return isEn ? en : es;
}
