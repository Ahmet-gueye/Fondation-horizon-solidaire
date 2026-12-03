import "server-only";
import { randomUUID } from "node:crypto";
import { audit } from "@/lib/audit";
import type { User } from "@/lib/auth/users";
import { getStore } from "@/lib/db/docstore";
import { listPublicFiches } from "@/lib/fiches/repo";
import { mobileMoney } from "@/config/donations";
import { getSolidarityDomains } from "@/content/programmes";
import type { Locale } from "@/i18n";
import { pledgeReference, type Pledge, type PledgeData, type PledgeInput, type PledgeMethod, type PledgeStatus } from "./model";

const C = "promesses";

/** Moyens réellement utilisables : le virement, et Wave / Orange Money seulement si un numéro est configuré. */
export function availableMethods(): PledgeMethod[] {
  const out: PledgeMethod[] = ["virement"];
  if (mobileMoney.wave.number) out.push("wave");
  if (mobileMoney.orange_money.number) out.push("orange_money");
  return out;
}

/** Choix proposés au public : besoins prioritaires, campagnes publiées, domaines d'Horizon Solidaire. */
export async function publicAllocationOptions(locale: Locale = "fr") {
  const options: { value: string; label: string; group: "general" | "campagne" | "domaine" }[] = [
    { value: "general", label: { fr: "Là où le besoin est le plus grand (Horizon Solidaire)", en: "Where it is most needed (Horizon Solidaire)", es: "Donde más se necesita (Horizon Solidaire)", it: "Dove c'è più bisogno (Horizon Solidaire)" }[locale], group: "general" },
  ];
  try {
    for (const f of await listPublicFiches()) if (f.type === "campagne" && f.slug) options.push({ value: `campagne:${f.slug}`, label: f.title, group: "campagne" });
  } catch {
    /* base indisponible : on garde les domaines */
  }
  for (const p of getSolidarityDomains(locale)) options.push({ value: `programme:${p.slug}`, label: p.title, group: "domaine" });
  return options;
}

export async function createPledge(input: PledgeInput): Promise<Pledge> {
  const store = getStore();
  const existing = new Set((await store.list<PledgeData>(C)).map((p) => p.reference));
  let reference = pledgeReference();
  for (let i = 0; i < 10 && existing.has(reference); i++) reference = pledgeReference();
  const data: PledgeData = { ...input, reference, status: "en_attente", createdAt: new Date().toISOString(), donReference: null, handledAt: null, handledBy: null, note: "" };
  return store.insert<PledgeData>(C, randomUUID(), data);
}

export async function listPledges(): Promise<Pledge[]> {
  return (await getStore().list<PledgeData>(C)).sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export async function getPledge(id: string) {
  if (!/^[0-9a-f-]{36}$/.test(id)) return null;
  return getStore().get<PledgeData>(C, id);
}

/** Rapprochement avec le registre (versement reçu) ou classement sans suite. */
export async function handlePledge(user: User, pledge: Pledge, status: Exclude<PledgeStatus, "en_attente">, donReference: string | null, note: string) {
  const { id, version, ...data } = pledge;
  const next: PledgeData = { ...data, status, donReference: status === "recu" ? donReference : null, note, handledAt: new Date().toISOString(), handledBy: { id: user.id, name: user.name } };
  const saved = await getStore().update<PledgeData>(C, id, next, version);
  await audit(user, "promesse.traitement", { id, label: pledge.reference }, status === "recu" ? `Versement reçu${donReference ? ` (don ${donReference})` : ""}` : "Classée sans suite");
  return saved;
}
