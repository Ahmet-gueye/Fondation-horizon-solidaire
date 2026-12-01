import { apiUser } from "@/lib/auth/session";
import { VersionConflict } from "@/lib/db/docstore";
import { validatePartner } from "@/lib/partenaires/model";
import { deletePartner, getPartner, updatePartner } from "@/lib/partenaires/repo";
import { isJson, jsonError } from "@/lib/security";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type Ctx = { params: Promise<{ id: string }> };

export async function PUT(request: Request, { params }: Ctx) {
  const user = await apiUser(request, "partenaires.gerer");
  if (user instanceof Response) return user;
  if (!isJson(request)) return jsonError(415, "Format invalide.");
  const partner = await getPartner((await params).id);
  if (!partner) return jsonError(404, "Partenaire introuvable.");
  const body = (await request.json().catch(() => null)) as Record<string, unknown> | null;
  const version = Number(body?.version);
  if (!Number.isInteger(version)) return jsonError(400, "Version manquante. Rechargez la page.");
  const result = validatePartner(body ?? {});
  if (!result.ok) return jsonError(422, "Merci de vérifier les champs signalés.", result.errors);
  try {
    const saved = await updatePartner(user, partner, result.data, version);
    return Response.json({ ok: true, version: saved.version });
  } catch (err) {
    if (err instanceof VersionConflict) return jsonError(409, "Ce partenaire a été modifié entre-temps. Rechargez la page.");
    throw err;
  }
}

export async function DELETE(request: Request, { params }: Ctx) {
  const user = await apiUser(request, "partenaires.gerer");
  if (user instanceof Response) return user;
  const partner = await getPartner((await params).id);
  if (!partner) return jsonError(404, "Partenaire introuvable.");
  await deletePartner(user, partner);
  return Response.json({ ok: true });
}
