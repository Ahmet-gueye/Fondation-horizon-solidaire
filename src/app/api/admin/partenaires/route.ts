import { apiUser } from "@/lib/auth/session";
import { validatePartner } from "@/lib/partenaires/model";
import { createPartner } from "@/lib/partenaires/repo";
import { isJson, jsonError } from "@/lib/security";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const user = await apiUser(request, "partenaires.gerer");
  if (user instanceof Response) return user;
  if (!isJson(request)) return jsonError(415, "Format invalide.");
  const body = (await request.json().catch(() => null)) as Record<string, unknown> | null;
  const result = validatePartner(body ?? {});
  if (!result.ok) return jsonError(422, "Merci de vérifier les champs signalés.", result.errors);
  const saved = await createPartner(user, result.data);
  return Response.json({ ok: true, id: saved.id });
}
