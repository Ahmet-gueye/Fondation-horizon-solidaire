import "server-only";
import { publishedBudget, type Fiche } from "@/lib/fiches/model";
import { listFiches } from "@/lib/fiches/repo";
import { computeTotals, inPeriod, type Don } from "./model";
import { listDons } from "./repo";

export type CampaignLine = {
  slug: string;
  title: string;
  /** Objectif et dépenses : seulement s'ils ont été validés par un administrateur sur la fiche. */
  goal: number | null;
  spent: number | null;
  /** Dons VÉRIFIÉS du registre affectés à cette campagne (FCFA). */
  received: number;
  count: number;
  published: boolean;
};

/** Montants par campagne : registre des dons (vérifiés) + objectifs et dépenses validés sur les fiches. */
export function campaignLines(dons: Don[], fiches: Fiche[]): CampaignLine[] {
  const verified = dons.filter((d) => d.status === "verifie");
  return fiches
    .filter((f) => f.type === "campagne" && f.slug)
    .map((f) => {
      const mine = verified.filter((d) => d.allocation === `campagne:${f.slug}`);
      const b = publishedBudget(f.budget);
      return {
        slug: f.slug,
        title: f.title,
        goal: b?.planned ?? null,
        spent: b?.spent ?? null,
        received: mine.reduce((s, d) => s + (d.amountXof ?? 0), 0),
        count: mine.length,
        published: f.publishedAt !== null,
      };
    });
}

export async function financialReport(from = "", to = "") {
  const all = (await listDons()).filter((d) => inPeriod(d, from, to));
  let fiches: Fiche[] = [];
  try {
    fiches = await listFiches();
  } catch {
    fiches = [];
  }
  return {
    dons: all,
    totals: computeTotals(all),
    verifiedTotals: computeTotals(all.filter((d) => d.status === "verifie")),
    campaigns: campaignLines(all, fiches),
  };
}
