import { apiUser } from "@/lib/auth/session";
import { can } from "@/lib/auth/roles";
import { validateDonInput } from "@/lib/dons/model";
import { cancelDon, getDon, updateDon, verifyDon } from "@/lib/dons/repo";
import { isJson, jsonError } from "@/lib/security";
import { cleanText } from "@/lib/validation";
import { donFail } from "../errors";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type Ctx = { params: Promise<{ id: string }> };

async function load(request: Request, params: Ctx["params"]) {
  if (!isJson(request)) return { error: jsonError(415, "Format invalide.") };
  const don = await getDon((await params).id);
  if (!don) return { error: jsonError(404, "Don introuvable.") };
  const body = (await request.json().catch(() => null)) as Record<string, unknown> | null;
  const version = Number(body?.version);
  if (!Number.isInteger(version)) return { error: jsonError(400, "Version manquante. Rechargez la page.") };
  return { don, body, version };
}

/** Correction d'un don pas encore vérifié. */
export async function PUT(request: Request, { params }: Ctx) {
  const user = await apiUser(request, "dons.enregistrer");
  if (user instanceof Response) return user;
  const l = await load(request, params);
  if ("error" in l) return l.error;
  const result = validateDonInput(l.body?.don);
  if (!result.ok) return jsonError(422, "Merci de vérifier les champs signalés.", result.errors);
  try {
    const saved = await updateDon(user, l.don, result.data, l.version);
    return Response.json({ ok: true, version: saved.version });
  } catch (err) {
    return donFail(err, "modification");
  }
}

/** Vérifier (virement constaté sur le relevé) ou annuler (avec motif). Administrateurs uniquement. */
export async function POST(request: Request, { params }: Ctx) {
  const user = await apiUser(request, "dons.verifier");
  if (user instanceof Response) return user;
  const l = await load(request, params);
  if ("error" in l) return l.error;
  const action = l.body?.action;
  try {
    if (action === "verifier") await verifyDon(user, l.don, l.version);
    else if (action === "annuler" && can(user.role, "dons.verifier")) await cancelDon(user, l.don, cleanText(l.body?.reason, 300), l.version);
    else return jsonError(400, "Action inconnue.");
    return Response.json({ ok: true });
  } catch (err) {
    return donFail(err, "action");
  }
}
