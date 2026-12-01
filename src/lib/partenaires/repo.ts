import "server-only";
import { randomUUID } from "node:crypto";
import { audit } from "@/lib/audit";
import type { User } from "@/lib/auth/users";
import { getStore } from "@/lib/db/docstore";
import { isPublicPartner, type Partner, type PartnerData, type PartnerInput } from "./model";

const C = "partenaires";
const who = (u: User) => ({ id: u.id, name: u.name });

export async function listPartners(): Promise<Partner[]> {
  return (await getStore().list<PartnerData>(C)).sort((a, b) => a.name.localeCompare(b.name, "fr"));
}

/** Partenaires publics ; liste vide si la base n'est pas configurée. */
export async function listPublicPartners(): Promise<Partner[]> {
  try {
    return (await listPartners()).filter(isPublicPartner);
  } catch {
    return [];
  }
}

export async function getPartner(id: string) {
  if (!/^[0-9a-f-]{36}$/.test(id)) return null;
  return getStore().get<PartnerData>(C, id);
}

export async function createPartner(user: User, input: PartnerInput) {
  const at = new Date().toISOString();
  const saved = await getStore().insert<PartnerData>(C, randomUUID(), { ...input, createdAt: at, updatedAt: at, updatedBy: who(user) });
  await audit(user, "partenaire.creation", { id: saved.id, label: input.name });
  return saved;
}

export async function updatePartner(user: User, partner: Partner, input: PartnerInput, version: number) {
  const { id, version: _v, ...data } = partner;
  void _v;
  const saved = await getStore().update<PartnerData>(C, id, { ...data, ...input, updatedAt: new Date().toISOString(), updatedBy: who(user) }, version);
  await audit(user, "partenaire.modification", { id, label: input.name });
  return saved;
}

export async function deletePartner(user: User, partner: Partner) {
  await getStore().remove(C, partner.id);
  await audit(user, "partenaire.suppression", { id: partner.id, label: partner.name });
}
