/**
 * Registre des dons reçus sur le compte bancaire — module pur (sans accès à la base),
 * partagé entre le serveur, le navigateur et les tests (`npm test`).
 *
 * Principe : chaque virement constaté sur le relevé bancaire est enregistré comme un don,
 * avec sa pièce justificative. Un don vérifié n'est plus modifiable ; il peut seulement être
 * annulé avec un motif (il reste alors visible, barré). Chaque étape est tracée.
 */

/** XOF (FCFA) pour les virements depuis le Sénégal, USD pour les virements internationaux. */
export const donCurrencies = ["XOF", "USD", "EUR", "CAD", "GBP"] as const;

/**
 * Plafond de saisie d'un don, dans la devise du virement : 10 milliards inclus (ex. 10 000 000 000 USD).
 * Ce plafond ne concerne que le registre du site. Les limites réelles de réception et les contrôles de
 * conformité (origine des fonds) sont ceux de la banque.
 */
export const MAX_DON_AMOUNT = 10_000_000_000;

/**
 * Plafond de la contre-valeur créditée en FCFA : 10 000 milliards, de quoi couvrir 10 milliards de dollars
 * convertis (environ 5 600 à 6 500 milliards de FCFA selon le cours). Reste très en dessous de la limite
 * des entiers exacts en JavaScript (Number.MAX_SAFE_INTEGER, environ 9 × 10^15), totaux compris.
 */
export const MAX_DON_AMOUNT_XOF = 10_000_000_000_000;
export type DonCurrency = (typeof donCurrencies)[number];

export const donorKinds = { particulier: "Particulier", organisation: "Organisation / entreprise", anonyme: "Anonyme" } as const;
export type DonorKind = keyof typeof donorKinds;

export const donStatuses = { enregistre: "Enregistré, à vérifier", verifie: "Vérifié sur le relevé", annule: "Annulé" } as const;
export type DonStatus = keyof typeof donStatuses;

/** Affectation : "general" (besoins prioritaires), "programme:<slug>" ou "campagne:<slug>". */
export type DonInput = {
  receivedOn: string; // AAAA-MM-JJ : date de crédit sur le relevé
  amount: number; // montant entier, dans la devise du virement
  currency: DonCurrency;
  amountXof: number | null; // montant crédité en FCFA si la devise est étrangère
  donorKind: DonorKind;
  donorName: string;
  donorContact: string;
  bankReference: string; // motif / libellé tel qu'il apparaît sur le relevé
  allocation: string;
  note: string;
  proofId: string | null;
};

export type DonEvent = { at: string; by: string; action: string; details?: string };

export type DonData = DonInput & {
  reference: string; // FHS-AAAA-0001
  status: DonStatus;
  createdAt: string;
  createdBy: { id: string; name: string };
  verifiedAt: string | null;
  verifiedBy: { id: string; name: string } | null;
  cancelledAt: string | null;
  cancelReason: string | null;
  history: DonEvent[];
};

export type Don = DonData & { id: string; version: number };

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const ALLOC_RE = /^(general|programme:[a-z0-9-]{1,60}|campagne:[a-z0-9-]{1,80})$/;

function text(value: unknown, max: number) {
  if (typeof value !== "string") return "";
  return value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "").trim().slice(0, max);
}

function int(value: unknown): number | null {
  const n = typeof value === "number" ? value : typeof value === "string" ? Number(value.replace(/[\s  ]/g, "")) : NaN;
  // Entier exact uniquement : refuse les nombres trop grands pour être stockés sans arrondi.
  return Number.isSafeInteger(n) ? n : null;
}

/** Validation serveur (seule à faire foi). `today` est injecté pour les tests. */
export function validateDonInput(body: unknown, today = new Date().toISOString().slice(0, 10)):
  | { ok: true; data: DonInput }
  | { ok: false; errors: Record<string, string> } {
  const b = (body && typeof body === "object" ? body : {}) as Record<string, unknown>;
  const errors: Record<string, string> = {};

  const receivedOn = text(b.receivedOn, 10);
  if (!DATE_RE.test(receivedOn) || Number.isNaN(Date.parse(receivedOn))) errors.receivedOn = "Indiquez la date du virement.";
  else if (receivedOn > today) errors.receivedOn = "La date ne peut pas être dans le futur.";
  else if (receivedOn < "2000-01-01") errors.receivedOn = "Date invalide.";

  const amount = int(b.amount);
  if (amount === null || amount <= 0) errors.amount = "Indiquez un montant entier supérieur à 0.";
  else if (amount > MAX_DON_AMOUNT) errors.amount = "Montant trop élevé : 10 000 000 000 maximum. Vérifiez la saisie.";

  const currency = donCurrencies.includes(b.currency as DonCurrency) ? (b.currency as DonCurrency) : null;
  if (!currency) errors.currency = "Choisissez la devise.";

  let amountXof: number | null = null;
  if (currency && currency !== "XOF") {
    const raw = b.amountXof;
    if (raw !== null && raw !== undefined && raw !== "") {
      amountXof = int(raw);
      if (amountXof === null || amountXof <= 0) errors.amountXof = "Montant en FCFA invalide.";
      else if (amountXof > MAX_DON_AMOUNT_XOF) errors.amountXof = "Montant en FCFA trop élevé : vérifiez la saisie.";
    }
  }

  const donorKind = (Object.keys(donorKinds) as DonorKind[]).includes(b.donorKind as DonorKind) ? (b.donorKind as DonorKind) : null;
  if (!donorKind) errors.donorKind = "Choisissez le type de donateur.";
  const donorName = donorKind === "anonyme" ? "" : text(b.donorName, 120);
  if (donorKind && donorKind !== "anonyme" && donorName.length < 2) errors.donorName = "Indiquez le nom figurant sur le virement.";
  const donorContact = donorKind === "anonyme" ? "" : text(b.donorContact, 160);

  const bankReference = text(b.bankReference, 140);
  if (bankReference.length < 2) errors.bankReference = "Recopiez le libellé ou la référence du virement (relevé bancaire).";

  const allocation = text(b.allocation, 90) || "general";
  if (!ALLOC_RE.test(allocation)) errors.allocation = "Affectation invalide.";

  const note = text(b.note, 1000);
  const proofId = typeof b.proofId === "string" && /^[a-z0-9-]{10,40}$/.test(b.proofId) ? b.proofId : null;

  if (Object.keys(errors).length || !currency || !donorKind || amount === null) return { ok: false, errors };
  return {
    ok: true,
    data: { receivedOn, amount, currency, amountXof: currency === "XOF" ? amount : amountXof, donorKind, donorName, donorContact, bankReference, allocation, note, proofId },
  };
}

/** Liste lisible des champs modifiés, pour l'historique. */
export function describeChanges(before: DonInput, after: DonInput) {
  const labels: Record<keyof DonInput, string> = {
    receivedOn: "date",
    amount: "montant",
    currency: "devise",
    amountXof: "montant en FCFA",
    donorKind: "type de donateur",
    donorName: "donateur",
    donorContact: "contact",
    bankReference: "libellé du virement",
    allocation: "affectation",
    note: "note",
    proofId: "justificatif",
  };
  return (Object.keys(labels) as (keyof DonInput)[])
    .filter((k) => (before[k] ?? null) !== (after[k] ?? null))
    .map((k) => (k === "amount" || k === "receivedOn" || k === "currency" ? `${labels[k]} : ${before[k]} → ${after[k]}` : labels[k]))
    .join(", ");
}

/** Numéro de reçu suivant pour une année donnée (FHS-2026-0001). */
export function nextReference(existing: string[], year: number) {
  const prefix = `FHS-${year}-`;
  const max = existing.filter((r) => r.startsWith(prefix)).reduce((m, r) => Math.max(m, Number(r.slice(prefix.length)) || 0), 0);
  return `${prefix}${String(max + 1).padStart(4, "0")}`;
}

/** Les dons annulés ne comptent jamais dans les totaux. */
export function countable(d: Pick<DonData, "status">) {
  return d.status !== "annule";
}

export type DonTotals = {
  count: number;
  verifiedCount: number;
  byCurrency: Record<string, number>;
  xof: number; // total en FCFA (dons XOF + contre-valeur créditée des devises)
  xofMissing: number; // dons en devise sans contre-valeur en FCFA renseignée
  byMonth: { month: string; count: number; xof: number }[];
  byAllocation: { allocation: string; count: number; xof: number }[];
};

export function computeTotals(dons: Pick<DonData, "status" | "amount" | "currency" | "amountXof" | "receivedOn" | "allocation">[]): DonTotals {
  const t: DonTotals = { count: 0, verifiedCount: 0, byCurrency: {}, xof: 0, xofMissing: 0, byMonth: [], byAllocation: [] };
  const months = new Map<string, { count: number; xof: number }>();
  const allocs = new Map<string, { count: number; xof: number }>();
  for (const d of dons) {
    if (!countable(d)) continue;
    t.count++;
    if (d.status === "verifie") t.verifiedCount++;
    t.byCurrency[d.currency] = (t.byCurrency[d.currency] ?? 0) + d.amount;
    const xof = d.amountXof ?? 0;
    if (d.amountXof === null) t.xofMissing++;
    t.xof += xof;
    for (const [map, key] of [[months, d.receivedOn.slice(0, 7)], [allocs, d.allocation]] as const) {
      const cur = map.get(key) ?? { count: 0, xof: 0 };
      cur.count++;
      cur.xof += xof;
      map.set(key, cur);
    }
  }
  t.byMonth = [...months].map(([month, v]) => ({ month, ...v })).sort((a, b) => b.month.localeCompare(a.month));
  t.byAllocation = [...allocs].map(([allocation, v]) => ({ allocation, ...v })).sort((a, b) => b.xof - a.xof);
  return t;
}

function csvCell(value: string | number | null) {
  if (value === null) return "";
  let s = String(value);
  // Empêche l'interprétation comme formule dans un tableur.
  if (/^[=+\-@\t\r]/.test(s)) s = `'${s}`;
  return /[";\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

/** Export CSV (séparateur « ; », compatible Excel en français). */
export function donsToCsv(dons: Don[], allocationLabel: (a: string) => string) {
  const head = ["Référence", "Date du virement", "Montant", "Devise", "Montant crédité (FCFA)", "Type de donateur", "Donateur", "Contact", "Libellé du virement", "Affectation", "Statut", "Vérifié par", "Vérifié le", "Motif d'annulation", "Justificatif joint", "Enregistré par", "Enregistré le", "Note"];
  const rows = dons.map((d) => [
    d.reference,
    d.receivedOn,
    d.amount,
    d.currency,
    d.amountXof,
    donorKinds[d.donorKind],
    d.donorKind === "anonyme" ? "Anonyme" : d.donorName,
    d.donorContact,
    d.bankReference,
    allocationLabel(d.allocation),
    donStatuses[d.status],
    d.verifiedBy?.name ?? "",
    d.verifiedAt?.slice(0, 10) ?? "",
    d.cancelReason ?? "",
    d.proofId ? "oui" : "non",
    d.createdBy.name,
    d.createdAt.slice(0, 10),
    d.note,
  ]);
  return "﻿" + [head, ...rows].map((r) => r.map(csvCell).join(";")).join("\r\n") + "\r\n";
}

/** Filtre sur une période (dates incluses, format AAAA-MM-JJ, bornes facultatives). */
export function inPeriod(d: Pick<DonData, "receivedOn">, from?: string | null, to?: string | null) {
  if (from && DATE_RE.test(from) && d.receivedOn < from) return false;
  if (to && DATE_RE.test(to) && d.receivedOn > to) return false;
  return true;
}
