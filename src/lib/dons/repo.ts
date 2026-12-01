import "server-only";
import { randomUUID } from "node:crypto";
import sharp from "sharp";
import { audit } from "@/lib/audit";
import type { User } from "@/lib/auth/users";
import { AlreadyExists, getStore } from "@/lib/db/docstore";
import { getFileStore } from "@/lib/db/files";
import { listFiches } from "@/lib/fiches/repo";
import { getPublicProgrammes } from "@/content/programmes";
import { describeChanges, nextReference, type Don, type DonData, type DonInput } from "./model";

const C = "dons";
const P = "dons-justificatifs";
export const MAX_PROOF_BYTES = 4 * 1024 * 1024;

export class DonError extends Error {
  constructor(message: string, public status = 400) {
    super(message);
  }
}

export type ProofData = { kind: "pdf" | "image"; key: string; bytes: number; uploadedBy: string; uploadedAt: string };

const who = (u: User) => ({ id: u.id, name: u.name });
const now = () => new Date().toISOString();

export async function listDons(): Promise<Don[]> {
  const rows = await getStore().list<DonData>(C);
  return rows.sort((a, b) => b.receivedOn.localeCompare(a.receivedOn) || b.reference.localeCompare(a.reference));
}

export async function getDon(id: string) {
  if (!/^fhs-\d{4}-\d{4,6}$/.test(id)) return null;
  return getStore().get<DonData>(C, id);
}

/**
 * Affectations possibles. Un don ne finance que des actions solidaires, jamais l'activité commerciale :
 * actions solidaires en général, domaine « Actions solidaires », ou une campagne (fiche de type campagne).
 */
export async function allocationOptions() {
  const options: { value: string; label: string }[] = [{ value: "general", label: "Horizon Solidaire : besoins prioritaires (non affecté)" }];
  for (const p of getPublicProgrammes()) if (p.kind === "solidaire") options.push({ value: `programme:${p.slug}`, label: `Domaine : ${p.title}` });
  try {
    for (const f of await listFiches()) if (f.type === "campagne" && f.slug) options.push({ value: `campagne:${f.slug}`, label: `Campagne : ${f.title}` });
  } catch {
    /* base indisponible : on garde les programmes */
  }
  return options;
}

export async function allocationLabeler() {
  const map = new Map((await allocationOptions()).map((o) => [o.value, o.label.replace(/^(Domaine|Campagne) : /, "")]));
  return (a: string) => map.get(a) ?? a;
}

async function checkProof(proofId: string | null) {
  if (proofId && !(await getStore().get<ProofData>(P, proofId))) throw new DonError("Le justificatif importé est introuvable. Importez-le à nouveau.", 422);
}

export async function createDon(user: User, input: DonInput) {
  await checkProof(input.proofId);
  const store = getStore();
  const year = Number(input.receivedOn.slice(0, 4));
  for (let attempt = 0; attempt < 5; attempt++) {
    const existing = (await store.list<DonData>(C)).map((d) => d.reference);
    const reference = nextReference(existing, year);
    const at = now();
    const data: DonData = {
      ...input,
      reference,
      status: "enregistre",
      createdAt: at,
      createdBy: who(user),
      verifiedAt: null,
      verifiedBy: null,
      cancelledAt: null,
      cancelReason: null,
      history: [{ at, by: user.name, action: "Enregistrement" }],
    };
    try {
      const saved = await store.insert<DonData>(C, reference.toLowerCase(), data);
      await audit(user, "don.enregistrement", { id: saved.id, label: `${reference} (${input.amount} ${input.currency})` });
      return saved;
    } catch (err) {
      if (!(err instanceof AlreadyExists)) throw err;
    }
  }
  throw new DonError("Numérotation momentanément indisponible. Réessayez.", 409);
}

function strip(d: Don): DonData {
  const { id: _id, version: _v, ...data } = d;
  return data;
}

/** Modification : seulement tant que le don n'est pas vérifié ni annulé. Chaque changement est tracé. */
export async function updateDon(user: User, don: Don, input: DonInput, expectedVersion: number) {
  if (don.status !== "enregistre") throw new DonError("Ce don est vérifié ou annulé : il ne peut plus être modifié.", 409);
  await checkProof(input.proofId);
  const before = strip(don);
  const changes = describeChanges(before, input);
  if (!changes) return don;
  const data: DonData = { ...before, ...input, reference: don.reference, history: [...don.history, { at: now(), by: user.name, action: "Modification", details: changes }] };
  const saved = await getStore().update<DonData>(C, don.id, data, expectedVersion);
  await audit(user, "don.modification", { id: don.id, label: don.reference }, changes);
  return saved;
}

/** Vérification : le virement a été constaté sur le relevé bancaire. Réservé aux administrateurs. */
export async function verifyDon(user: User, don: Don, expectedVersion: number) {
  if (don.status !== "enregistre") throw new DonError("Ce don n'est pas en attente de vérification.", 409);
  const at = now();
  const sameAuthor = don.createdBy.id === user.id;
  const data: DonData = {
    ...strip(don),
    status: "verifie",
    verifiedAt: at,
    verifiedBy: who(user),
    history: [...don.history, { at, by: user.name, action: "Vérification sur le relevé", ...(sameAuthor ? { details: "vérifié par la personne qui l'a enregistré" } : {}) }],
  };
  const saved = await getStore().update<DonData>(C, don.id, data, expectedVersion);
  await audit(user, "don.verification", { id: don.id, label: don.reference });
  return saved;
}

/** Annulation (erreur de saisie, virement rejeté ou remboursé). Le don reste dans le registre. */
export async function cancelDon(user: User, don: Don, reason: string, expectedVersion: number) {
  if (don.status === "annule") throw new DonError("Ce don est déjà annulé.", 409);
  if (reason.length < 5) throw new DonError("Indiquez le motif de l'annulation.", 422);
  const at = now();
  const data: DonData = {
    ...strip(don),
    status: "annule",
    cancelledAt: at,
    cancelReason: reason,
    history: [...don.history, { at, by: user.name, action: "Annulation", details: reason }],
  };
  const saved = await getStore().update<DonData>(C, don.id, data, expectedVersion);
  await audit(user, "don.annulation", { id: don.id, label: don.reference }, reason);
  return saved;
}

/** Justificatif (avis de crédit, relevé, capture) : PDF, ou image JPEG/PNG/WebP convertie. Jamais public. */
export async function saveProof(buffer: Buffer, user: User) {
  if (buffer.length > MAX_PROOF_BYTES) throw new DonError("Fichier trop lourd (4 Mo maximum).", 413);
  const id = randomUUID();
  let kind: ProofData["kind"];
  let key: string;
  let body: Buffer;
  if (buffer.subarray(0, 5).toString("latin1") === "%PDF-") {
    kind = "pdf";
    key = `preuve/${id}.pdf`;
    body = buffer;
  } else {
    let format: string | undefined;
    try {
      format = (await sharp(buffer, { limitInputPixels: 60_000_000 }).metadata()).format;
    } catch {
      format = undefined;
    }
    if (!format || !["jpeg", "png", "webp"].includes(format)) throw new DonError("Format non accepté : PDF, JPEG, PNG ou WebP.", 422);
    kind = "image";
    key = `preuve/${id}.webp`;
    body = await sharp(buffer, { limitInputPixels: 60_000_000 }).rotate().resize({ width: 2000, height: 2000, fit: "inside", withoutEnlargement: true }).webp({ quality: 85 }).toBuffer();
  }
  await getFileStore().put(key, body, kind === "pdf" ? "application/pdf" : "image/webp");
  await getStore().insert<ProofData>(P, id, { kind, key, bytes: body.length, uploadedBy: user.id, uploadedAt: now() });
  return { id, kind };
}

export async function getProof(id: string) {
  if (!/^[a-z0-9-]{10,40}$/.test(id)) return null;
  return getStore().get<ProofData>(P, id);
}
