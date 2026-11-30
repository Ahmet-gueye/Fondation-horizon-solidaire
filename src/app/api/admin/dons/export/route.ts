import { apiUser } from "@/lib/auth/session";
import { donsToCsv, inPeriod } from "@/lib/dons/model";
import { allocationLabeler, listDons } from "@/lib/dons/repo";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** Export CSV du registre (période facultative : ?du=AAAA-MM-JJ&au=AAAA-MM-JJ). Les dons annulés sont inclus, avec leur statut. */
export async function GET(request: Request) {
  const user = await apiUser(request, "dons.voir");
  if (user instanceof Response) return user;
  const url = new URL(request.url);
  const from = url.searchParams.get("du");
  const to = url.searchParams.get("au");
  const dons = (await listDons()).filter((d) => inPeriod(d, from, to)).reverse();
  const csv = donsToCsv(dons, await allocationLabeler());
  const name = `registre-dons${from ? `-du-${from}` : ""}${to ? `-au-${to}` : ""}.csv`.replace(/[^a-z0-9.-]/gi, "");
  return new Response(csv, {
    headers: { "Content-Type": "text/csv; charset=utf-8", "Content-Disposition": `attachment; filename="${name}"`, "Cache-Control": "private, no-store" },
  });
}
