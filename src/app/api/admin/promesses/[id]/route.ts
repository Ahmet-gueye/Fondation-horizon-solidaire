import { apiUser } from "@/lib/auth/session";
import { VersionConflict } from "@/lib/db/docstore";
import { getPledge, handlePledge } from "@/lib/promesses/repo";
import { isJson, jsonError } from "@/lib/security";
import { cleanText } from "@/lib/validation";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** Marque une intention de don comme reçue (rapprochée d'un don du registre) ou sans suite. */
export async function POST(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const user = await apiUser(request, "dons.enregistrer");
  if (user instanceof Response) return user;
  if (!isJson(request)) return jsonError(415, "Format invalide.");
  const pledge = await getPledge((await params).id);
  if (!pledge) return jsonError(404, "Intention de don introuvable.");
  const body = (await request.json().catch(() => null)) as Record<string, unknown> | null;
  const version = Number(body?.version);
  if (!Number.isInteger(version)) return jsonError(400, "Version manquante. Rechargez la page.");
  const status = body?.status;
  if (status !== "recu" && status !== "sans_suite") return jsonError(422, "Action inconnue.");
  const donReference = cleanText(body?.donReference, 30).toUpperCase() || null;
  if (donReference && !/^FHS-\d{4}-\d{4,6}$/.test(donReference)) return jsonError(422, "Référence du registre invalide (format FHS-2026-0001).", { donReference: "Format attendu : FHS-2026-0001." });
  try {
    const saved = await handlePledge(user, pledge, status, donReference, cleanText(body?.note, 500));
    return Response.json({ ok: true, version: saved.version });
  } catch (err) {
    if (err instanceof VersionConflict) return jsonError(409, "Cette intention a été modifiée entre-temps. Rechargez la page.");
    throw err;
  }
}
