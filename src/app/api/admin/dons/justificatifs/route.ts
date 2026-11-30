import { apiUser } from "@/lib/auth/session";
import { MAX_PROOF_BYTES, saveProof } from "@/lib/dons/repo";
import { jsonError, rateLimit } from "@/lib/security";
import { donFail } from "../errors";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 30;

/** Import d'un justificatif de virement (multipart/form-data : `file`). */
export async function POST(request: Request) {
  const user = await apiUser(request, "dons.enregistrer");
  if (user instanceof Response) return user;
  if (!rateLimit(`proof:${user.id}`, 60, 10 * 60_000)) return jsonError(429, "Trop d'envois en peu de temps. Patientez quelques minutes.");
  const length = Number(request.headers.get("content-length") ?? "0");
  if (length > MAX_PROOF_BYTES + 64 * 1024) return jsonError(413, "Fichier trop lourd (4 Mo maximum).");
  if (!(request.headers.get("content-type") ?? "").startsWith("multipart/form-data")) return jsonError(415, "Format d'envoi invalide.");
  const file = (await request.formData().catch(() => null))?.get("file");
  if (!(file instanceof File)) return jsonError(400, "Aucun fichier reçu.");
  try {
    const proof = await saveProof(Buffer.from(await file.arrayBuffer()), user);
    return Response.json({ ok: true, proof });
  } catch (err) {
    return donFail(err, "justificatif");
  }
}
