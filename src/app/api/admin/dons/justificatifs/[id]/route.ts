import { can } from "@/lib/auth/roles";
import { currentUser } from "@/lib/auth/session";
import { getFileStore } from "@/lib/db/files";
import { getProof } from "@/lib/dons/repo";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** Consultation d'un justificatif : personnes connectées ayant accès aux dons uniquement. */
export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const user = await currentUser();
  if (!user || !can(user.role, "dons.voir")) return new Response("Introuvable", { status: 404 });
  const proof = await getProof((await params).id);
  const file = proof ? await getFileStore().get(proof.key) : null;
  if (!proof || !file) return new Response("Introuvable", { status: 404 });
  const isPdf = proof.kind === "pdf";
  const headers = new Headers({
    "Content-Type": isPdf ? "application/pdf" : "image/webp",
    "X-Content-Type-Options": "nosniff",
    "Cache-Control": "private, no-store",
    "X-Robots-Tag": "noindex",
    "Content-Disposition": `inline; filename="justificatif-${proof.key.slice(7, 15)}.${isPdf ? "pdf" : "webp"}"`,
  });
  if (isPdf) headers.set("Content-Security-Policy", "sandbox");
  return new Response(file.body as BodyInit, { headers });
}
