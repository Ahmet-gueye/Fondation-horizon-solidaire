import { VersionConflict } from "@/lib/db/docstore";
import { FilesNotConfigured } from "@/lib/db/files";
import { DonError } from "@/lib/dons/repo";
import { jsonError, logEvent } from "@/lib/security";

export function donFail(err: unknown, what: string) {
  if (err instanceof VersionConflict) return jsonError(409, "Ce don a été modifié par quelqu'un d'autre entre-temps. Rechargez la page avant de recommencer.");
  if (err instanceof DonError) return jsonError(err.status, err.message);
  if (err instanceof FilesNotConfigured) return jsonError(503, "Le stockage des fichiers n'est pas configuré (voir le README).");
  logEvent(`don.${what}.erreur`, { message: (err as Error).message });
  return jsonError(500, "L'opération a échoué. Réessayez.");
}
