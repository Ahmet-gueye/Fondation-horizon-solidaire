/**
 * Langues du site public : français (langue principale), anglais, espagnol et italien.
 *
 * La langue choisie par le visiteur est mémorisée dans le cookie `fhs_lang`
 * (aucune donnée personnelle, aucun suivi). Les adresses des pages restent les mêmes.
 * L'espace d'administration reste en français.
 *
 * Les contenus saisis dans l'administration (fiches d'activités) sont publiés
 * dans la langue où ils ont été rédigés.
 */
export type Locale = "fr" | "en" | "es" | "it";

export const locales: { code: Locale; label: string; short: string }[] = [
  { code: "fr", label: "Français", short: "FR" },
  { code: "en", label: "English", short: "EN" },
  { code: "es", label: "Español", short: "ES" },
  { code: "it", label: "Italiano", short: "IT" },
];

export const defaultLocale: Locale = "fr";
export const LOCALE_COOKIE = "fhs_lang";

export function isLocale(v: unknown): v is Locale {
  return v === "fr" || v === "en" || v === "es" || v === "it";
}

/** Balise de langue pour les dates et les nombres (Intl). */
/** Langue Open Graph (partage sur les réseaux sociaux). */
export const ogLocales: Record<Locale, string> = { fr: "fr_SN", en: "en_GB", es: "es_ES", it: "it_IT" };

export const intlTags: Record<Locale, string> = { fr: "fr-FR", en: "en-GB", es: "es-ES", it: "it-IT" };

/**
 * Fonction de traduction : t("Texte français", "English text", "Texto en español", "Testo in italiano").
 * Les quatre langues sont obligatoires : TypeScript signale tout texte non traduit.
 */
export type T = (fr: string, en: string, es: string, it: string) => string;
export function makeT(locale: Locale): T {
  return (fr, en, es, it) => ({ fr, en, es, it })[locale];
}

/** Texte stocké dans les fichiers de contenu, dans chaque langue du site. */
export type Bi = Record<Locale, string>;
export function pick(locale: Locale, v: Bi | string): string {
  return typeof v === "string" ? v : v[locale];
}
