import { StorageNotConfigured } from "@/lib/db/docstore";
import { pledgeMotif, validatePledge } from "@/lib/promesses/model";
import { availableMethods, createPledge, publicAllocationOptions } from "@/lib/promesses/repo";
import { clientIp, isJson, isSameOrigin, jsonError, logEvent, looksLikeSpam, rateLimit } from "@/lib/security";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Enregistre une intention de don. AUCUN paiement n'est effectué ni simulé ici : la réponse donne
 * seulement la référence et le motif à indiquer sur le virement ou l'envoi mobile.
 */
export async function POST(request: Request) {
  if (!isSameOrigin(request) || !isJson(request)) return jsonError(403, "Requête refusée.");
  if (!rateLimit(`don:${clientIp(request)}`, 5, 10 * 60 * 1000)) {
    return jsonError(429, "Vous avez envoyé plusieurs demandes en peu de temps. Merci de réessayer un peu plus tard.");
  }
  const body = (await request.json().catch(() => null)) as Record<string, unknown> | null;
  if (!body) return jsonError(400, "Données invalides.");
  if (looksLikeSpam(body)) return jsonError(400, "Données invalides.");

  const allocations = (await publicAllocationOptions()).map((o) => o.value);
  const result = validatePledge(body, { allocations, methods: availableMethods() });
  if (!result.ok) return jsonError(422, "Merci de vérifier les champs signalés.", result.errors);

  try {
    const pledge = await createPledge(result.data);
    logEvent("don.intention", { methode: pledge.method });
    return Response.json({ ok: true, reference: pledge.reference, motif: pledgeMotif(pledge.reference, pledge.lastName) });
  } catch (err) {
    if (!(err instanceof StorageNotConfigured)) logEvent("don.intention.erreur", { message: (err as Error).message });
    return jsonError(503, "Votre intention de don n'a pas pu être enregistrée pour le moment. Vous pouvez tout de même faire votre virement en indiquant votre nom dans le motif.");
  }
}
