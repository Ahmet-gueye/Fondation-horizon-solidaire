import { apiUser } from "@/lib/auth/session";
import { validateDonInput } from "@/lib/dons/model";
import { createDon } from "@/lib/dons/repo";
import { isJson, jsonError } from "@/lib/security";
import { donFail } from "./errors";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** Enregistrement d'un virement reçu. */
export async function POST(request: Request) {
  const user = await apiUser(request, "dons.enregistrer");
  if (user instanceof Response) return user;
  if (!isJson(request)) return jsonError(415, "Format invalide.");
  const result = validateDonInput(await request.json().catch(() => null));
  if (!result.ok) return jsonError(422, "Merci de vérifier les champs signalés.", result.errors);
  try {
    const don = await createDon(user, result.data);
    return Response.json({ ok: true, id: don.id, reference: don.reference });
  } catch (err) {
    return donFail(err, "enregistrement");
  }
}
