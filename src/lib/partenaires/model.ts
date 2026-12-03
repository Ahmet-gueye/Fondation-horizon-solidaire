/**
 * Partenaires — module pur (navigateur, serveur, tests).
 * Un partenaire n'est publié qu'avec l'accord écrit de l'organisation (`consent`) : jamais de faux partenaire.
 */

import type { Locale } from "@/i18n";

export const partnerCategories = {
  financier: "Partenaires financiers",
  sponsor: "Entreprises sponsors",
  association: "Associations partenaires",
  institutionnel: "Partenaires institutionnels",
} as const;
export type PartnerCategory = keyof typeof partnerCategories;
export const partnerCategoriesEn: Record<PartnerCategory, string> = {
  financier: "Financial partners",
  sponsor: "Sponsoring companies",
  association: "Partner associations",
  institutionnel: "Institutional partners",
};
export const partnerCategoriesByLocale: Record<Locale, Record<PartnerCategory, string>> = {
  fr: partnerCategories,
  en: partnerCategoriesEn,
  es: { financier: "Socios financieros", sponsor: "Empresas patrocinadoras", association: "Asociaciones colaboradoras", institutionnel: "Socios institucionales" },
  it: { financier: "Partner finanziari", sponsor: "Imprese sponsor", association: "Associazioni partner", institutionnel: "Partner istituzionali" },
};

export type PartnerInput = {
  name: string;
  category: PartnerCategory;
  url: string;
  description: string;
  /** L'organisation a donné son accord écrit pour figurer sur le site. */
  consent: boolean;
  /** Affiché sur le site public. */
  visible: boolean;
};
export type PartnerData = PartnerInput & { createdAt: string; updatedAt: string; updatedBy: { id: string; name: string } };
export type Partner = PartnerData & { id: string; version: number };

function text(value: unknown, max: number) {
  if (typeof value !== "string") return "";
  return value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "").trim().slice(0, max);
}

export function validatePartner(body: Record<string, unknown>): { ok: true; data: PartnerInput } | { ok: false; errors: Record<string, string> } {
  const errors: Record<string, string> = {};
  const name = text(body.name, 120);
  if (name.length < 2) errors.name = "Indiquez le nom du partenaire.";
  const category = text(body.category, 20) as PartnerCategory;
  if (!(category in partnerCategories)) errors.category = "Choisissez une catégorie.";
  let url = text(body.url, 300);
  if (url && !/^https?:\/\//i.test(url)) url = `https://${url}`;
  if (url) {
    try {
      const u = new URL(url);
      if (u.protocol !== "https:" && u.protocol !== "http:") throw new Error();
    } catch {
      errors.url = "Adresse du site invalide.";
    }
  }
  const description = text(body.description, 400);
  const consent = body.consent === true;
  const visible = body.visible === true;
  if (visible && !consent) errors.consent = "Un partenaire ne peut être affiché qu'avec son accord écrit.";
  if (Object.keys(errors).length) return { ok: false, errors };
  return { ok: true, data: { name, category, url, description, consent, visible } };
}

/** Seuls les partenaires visibles ET ayant donné leur accord sont publics. */
export function isPublicPartner(p: Pick<PartnerInput, "visible" | "consent">) {
  return p.visible && p.consent;
}
