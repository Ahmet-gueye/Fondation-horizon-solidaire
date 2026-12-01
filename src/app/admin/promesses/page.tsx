import Link from "next/link";
import { PledgeActions } from "@/components/admin/PartnerForms";
import { can } from "@/lib/auth/roles";
import { requireUser } from "@/lib/auth/session";
import { allocationLabeler } from "@/lib/dons/repo";
import { day, fcfa } from "@/lib/dons/format";
import { pledgeMethods, pledgeStatuses, type PledgeStatus } from "@/lib/promesses/model";
import { listPledges } from "@/lib/promesses/repo";

export const metadata = { title: "Intentions de don" };

export default async function PledgesPage({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  const user = await requireUser("dons.voir");
  const sp = await searchParams;
  const status = sp.statut && sp.statut in pledgeStatuses ? (sp.statut as PledgeStatus) : "";
  let all: Awaited<ReturnType<typeof listPledges>> = [];
  let unavailable = false;
  try {
    all = await listPledges();
  } catch {
    unavailable = true;
  }
  const rows = status ? all.filter((p) => p.status === status) : all;
  const label = await allocationLabeler();
  const waiting = all.filter((p) => p.status === "en_attente");
  const canHandle = can(user.role, "dons.enregistrer");

  return (
    <div className="stack">
      <div className="admin-head">
        <h1>Intentions de don</h1>
        {canHandle ? <Link className="btn" href="/admin/dons/nouveau">Enregistrer un virement reçu</Link> : null}
      </div>
      <p className="muted">
        Formulaires « Faire un don » remplis sur le site. Ce ne sont PAS des dons reçus : rien n&apos;a été payé sur le site.
        Quand le versement apparaît sur le relevé, enregistrez-le dans « Dons reçus », puis marquez l&apos;intention « Versement reçu » avec la référence du registre.
      </p>
      {unavailable ? <p className="notice notice-error">La base de données n&apos;est pas configurée (voir le README).</p> : null}
      <div className="don-totals">
        <div className="card"><span className="muted small">En attente du versement</span><strong>{waiting.length}</strong><span className="small muted">{fcfa(waiting.reduce((s, p) => s + p.amount, 0))} annoncés</span></div>
        <div className="card"><span className="muted small">Versements reçus</span><strong>{all.filter((p) => p.status === "recu").length}</strong></div>
        <div className="card"><span className="muted small">Total des intentions</span><strong>{all.length}</strong></div>
      </div>
      <form className="card don-filters" method="get">
        <div className="field">
          <label htmlFor="statut">Statut</label>
          <select id="statut" name="statut" defaultValue={status}>
            <option value="">Tous</option>
            {(Object.keys(pledgeStatuses) as PledgeStatus[]).map((s) => <option key={s} value={s}>{pledgeStatuses[s]}</option>)}
          </select>
        </div>
        <button className="btn btn-outline" type="submit">Filtrer</button>
      </form>
      {rows.length === 0 ? (
        <p>Aucune intention de don{status ? " pour ce statut" : ""}.</p>
      ) : (
        <div className="admin-table-wrap">
          <table className="admin-table">
            <caption className="visually-hidden">Intentions de don</caption>
            <thead><tr><th scope="col">Réf.</th><th scope="col">Date</th><th scope="col">Donateur</th><th scope="col">Montant</th><th scope="col">Moyen</th><th scope="col">Affectation</th><th scope="col">Statut</th></tr></thead>
            <tbody>
              {rows.map((p) => (
                <tr key={p.id}>
                  <td><strong>{p.reference}</strong></td>
                  <td>{day(p.createdAt.slice(0, 10))}</td>
                  <td>
                    {p.firstName} {p.lastName}
                    <div className="small"><a href={`mailto:${p.email}`}>{p.email}</a> · <a href={`tel:${p.phone.replace(/\s/g, "")}`}>{p.phone}</a></div>
                    {p.message ? <div className="small muted">« {p.message} »</div> : null}
                  </td>
                  <td>{fcfa(p.amount)}</td>
                  <td>{pledgeMethods[p.method]}</td>
                  <td>{label(p.allocation)}</td>
                  <td>
                    <span className={`badge ${p.status === "recu" ? "" : p.status === "sans_suite" ? "badge-red" : "badge-sun"}`}>{pledgeStatuses[p.status]}</span>
                    {p.donReference ? <div className="small">Registre : {p.donReference}</div> : null}
                    {p.status === "en_attente" && canHandle ? <div className="mt-2"><PledgeActions id={p.id} version={p.version} /></div> : null}
                    {p.handledBy ? <div className="small muted">par {p.handledBy.name}</div> : null}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
