/**
 * Intentions de don (« promesses ») — module pur, partagé entre le navigateur, le serveur et les tests.
 *
 * Le site N'ENCAISSE RIEN : le visiteur indique le montant, la campagne et le moyen choisis, puis il fait
 * lui-même le virement (ou l'envoi Wave / Orange Money quand un numéro est configuré). L'intention est
 * enregistrée pour l'administration ; le don n'est réellement compté qu'une fois le versement constaté
 * et inscrit dans le registre des dons (`/admin/dons`).
 */

import type { Locale } from "@/i18n";

export const pledgeMethods = { virement: "Virement bancaire", wave: "Wave", orange_money: "Orange Money" } as const;
export type PledgeMethod = keyof typeof pledgeMethods;
export const pledgeMethodsEn: Record<PledgeMethod, string> = { virement: "Bank transfer", wave: "Wave", orange_money: "Orange Money" };
export const pledgeMethodsByLocale: Record<Locale, Record<PledgeMethod, string>> = {
  fr: pledgeMethods,
  en: pledgeMethodsEn,
  es: { virement: "Transferencia bancaria", wave: "Wave", orange_money: "Orange Money" },
  it: { virement: "Bonifico bancario", wave: "Wave", orange_money: "Orange Money" },
};

export const pledgeStatuses = { en_attente: "En attente du versement", recu: "Versement reçu", sans_suite: "Sans suite" } as const;
export type PledgeStatus = keyof typeof pledgeStatuses;

export const MIN_AMOUNT = 500;
export const MAX_AMOUNT = 50_000_000;

export type PledgeInput = {
  amount: number; // FCFA, entier
  method: PledgeMethod;
  allocation: string; // "general", "programme:<slug>" ou "campagne:<slug>" (même format que le registre)
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  message: string;
};

export type PledgeData = PledgeInput & {
  reference: string; // HS-XXXXXX
  status: PledgeStatus;
  createdAt: string;
  /** Référence du don du registre une fois le versement reçu. */
  donReference: string | null;
  handledAt: string | null;
  handledBy: { id: string; name: string } | null;
  note: string;
};
export type Pledge = PledgeData & { id: string; version: number };

const ALLOC_RE = /^(general|programme:[a-z0-9-]{1,60}|campagne:[a-z0-9-]{1,80})$/;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^\+?[0-9 ().-]{7,20}$/;

function text(value: unknown, max: number) {
  if (typeof value !== "string") return "";
  return value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "").trim().slice(0, max);
}

/** Lit un montant saisi (« 10 000 », « 10000 »). */
export function parseAmount(value: unknown): number | null {
  const n = typeof value === "number" ? value : typeof value === "string" ? Number(value.replace(/[\s  .]/g, "")) : NaN;
  return Number.isInteger(n) ? n : null;
}

export function validatePledge(
  body: Record<string, unknown>,
  opts: { allocations: string[]; methods: PledgeMethod[] },
): { ok: true; data: PledgeInput } | { ok: false; errors: Record<string, string> } {
  const errors: Record<string, string> = {};
  const amount = parseAmount(body.amount);
  if (amount === null || amount < MIN_AMOUNT || amount > MAX_AMOUNT) errors.amount = `Indiquez un montant entre ${MIN_AMOUNT.toLocaleString("fr-FR")} et ${MAX_AMOUNT.toLocaleString("fr-FR")} FCFA.`;
  const method = text(body.method, 20) as PledgeMethod;
  if (!opts.methods.includes(method)) errors.method = "Choisissez un moyen de paiement disponible.";
  const allocation = text(body.allocation, 100) || "general";
  if (!ALLOC_RE.test(allocation) || !opts.allocations.includes(allocation)) errors.allocation = "Choisissez une campagne ou un domaine dans la liste.";
  const firstName = text(body.firstName, 80);
  const lastName = text(body.lastName, 80);
  if (firstName.length < 1) errors.firstName = "Indiquez votre prénom.";
  if (lastName.length < 1) errors.lastName = "Indiquez votre nom.";
  const email = text(body.email, 160);
  if (!EMAIL_RE.test(email)) errors.email = "Indiquez une adresse e-mail valide.";
  const phone = text(body.phone, 30);
  if (!PHONE_RE.test(phone)) errors.phone = "Indiquez un numéro de téléphone valide.";
  const message = text(body.message, 1000);
  if (body.consent !== true) errors.consent = "Merci d'accepter l'utilisation de vos données pour le suivi de votre don.";
  if (Object.keys(errors).length) return { ok: false, errors };
  return { ok: true, data: { amount: amount!, method, allocation, firstName, lastName, email, phone, message } };
}

/** Référence courte et lisible, sans caractères ambigus (0/O, 1/I). */
export function pledgeReference(random: () => number = Math.random) {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let out = "";
  for (let i = 0; i < 6; i++) out += alphabet[Math.floor(random() * alphabet.length)];
  return `HS-${out}`;
}

/** Motif à indiquer sur le virement ou l'envoi : référence + nom, sans accents, 40 caractères max. */
export function pledgeMotif(reference: string, lastName: string) {
  const name = lastName.normalize("NFD").replace(/[̀-ͯ]/g, "").toUpperCase().replace(/[^A-Z0-9 -]/g, "").slice(0, 24);
  return `DON ${reference}${name ? ` ${name}` : ""}`.slice(0, 40);
}
