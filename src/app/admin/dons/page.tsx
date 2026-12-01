import Link from "next/link";
import { can } from "@/lib/auth/roles";
import { requireUser } from "@/lib/auth/session";
import { computeTotals, donStatuses, inPeriod, type DonStatus } from "@/lib/dons/model";
import { allocationLabeler, listDons } from "@/lib/dons/repo";
import { day, fcfa, money, monthLabel } from "@/lib/dons/format";

export const metadata = { title: "Dons reçus" };

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

export default async function DonsPage({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  const user = await requireUser("dons.voir");
  const sp = await searchParams;
  const from = sp.du && DATE_RE.test(sp.du) ? sp.du : "";
  const to = sp.au && DATE_RE.test(sp.au) ? sp.au : "";
  const status = sp.statut && sp.statut in donStatuses ? (sp.statut as DonStatus) : "";
  const all = await listDons();
  const label = await allocationLabeler();
  const period = all.filter((d) => inPeriod(d, from, to));
  const rows = status ? period.filter((d) => d.status === status) : period;
  const totals = computeTotals(period);
  const pending = period.filter((d) => d.status === "enregistre").length;
  const exportHref = `/api/admin/dons/export${from || to ? `?${new URLSearchParams({ ...(from ? { du: from } : {}), ...(to ? { au: to } : {}) })}` : ""}`;

  return (
    <div className="stack">
      <div className="admin-head">
        <h1>Dons reçus</h1>
        <div className="row-wrap">
          {can(user.role, "dons.enregistrer") ? <Link className="btn" href="/admin/dons/nouveau">Enregistrer un virement reçu</Link> : null}
          <a className="btn btn-outline" href={exportHref}>Exporter pour Excel (CSV)</a>
          <Link className="btn btn-outline" href={`/admin/dons/rapport${from || to ? `?${new URLSearchParams({ ...(from ? { du: from } : {}), ...(to ? { au: to } : {}) })}` : ""}`}>Rapport financier (PDF)</Link>
        </div>
      </div>
      <p className="muted">
        Registre de chaque virement reçu sur le compte de réception des dons (page « Faire un don »). Les dons d&apos;Horizon Solidaire sont suivis ici, à part des ventes. Les intentions déclarées sur le site sont dans « Intentions de don ». Un don est d&apos;abord « enregistré », puis
        « vérifié » par un administrateur qui l&apos;a vu sur le relevé. Un don vérifié ne peut plus être modifié ; une erreur se
        corrige par une annulation motivée, qui reste visible.
      </p>

      <form className="card don-filters" method="get">
        <div className="field"><label htmlFor="du">Du</label><input id="du" name="du" type="date" defaultValue={from} /></div>
        <div className="field"><label htmlFor="au">Au</label><input id="au" name="au" type="date" defaultValue={to} /></div>
        <div className="field">
          <label htmlFor="statut">Statut</label>
          <select id="statut" name="statut" defaultValue={status}>
            <option value="">Tous</option>
            {(Object.keys(donStatuses) as DonStatus[]).map((s) => <option key={s} value={s}>{donStatuses[s]}</option>)}
          </select>
        </div>
        <button className="btn btn-outline" type="submit">Filtrer</button>
        {from || to || status ? <Link href="/admin/dons">Tout afficher</Link> : null}
      </form>

      <div className="don-totals">
        <div className="card"><span className="muted small">Total reçu{from || to ? " sur la période" : ""}</span><strong>{fcfa(totals.xof)}</strong><span className="small muted">{totals.count} don{totals.count > 1 ? "s" : ""}, annulés exclus</span></div>
        <div className="card"><span className="muted small">Vérifiés sur le relevé</span><strong>{totals.verifiedCount} / {totals.count}</strong><span className="small muted">{pending ? `${pending} à vérifier` : "Tout est vérifié"}</span></div>
        <div className="card"><span className="muted small">Par devise</span><strong className="small">{Object.entries(totals.byCurrency).map(([c, a]) => money(a, c)).join(" · ") || "—"}</strong>{totals.xofMissing ? <span className="small muted">{totals.xofMissing} don(s) en devise sans montant en FCFA</span> : null}</div>
      </div>

      {totals.count ? (
        <div className="form-row">
          <div className="admin-table-wrap">
            <table className="admin-table">
              <caption className="visually-hidden">Totaux par mois</caption>
              <thead><tr><th scope="col">Mois</th><th scope="col">Dons</th><th scope="col">Total (FCFA)</th></tr></thead>
              <tbody>{totals.byMonth.map((m) => <tr key={m.month}><td>{monthLabel(m.month)}</td><td>{m.count}</td><td>{fcfa(m.xof)}</td></tr>)}</tbody>
            </table>
          </div>
          <div className="admin-table-wrap">
            <table className="admin-table">
              <caption className="visually-hidden">Totaux par affectation</caption>
              <thead><tr><th scope="col">Affectation</th><th scope="col">Dons</th><th scope="col">Total (FCFA)</th></tr></thead>
              <tbody>{totals.byAllocation.map((a) => <tr key={a.allocation}><td>{label(a.allocation)}</td><td>{a.count}</td><td>{fcfa(a.xof)}</td></tr>)}</tbody>
            </table>
          </div>
        </div>
      ) : null}

      {rows.length === 0 ? (
        <p>Aucun don enregistré{from || to || status ? " pour ces critères" : ""}.</p>
      ) : (
        <div className="admin-table-wrap">
          <table className="admin-table">
            <caption className="visually-hidden">Liste des dons</caption>
            <thead><tr><th scope="col">N°</th><th scope="col">Date</th><th scope="col">Donateur</th><th scope="col">Montant</th><th scope="col">Affectation</th><th scope="col">Statut</th></tr></thead>
            <tbody>
              {rows.map((d) => (
                <tr key={d.id} className={d.status === "annule" ? "is-cancelled" : undefined}>
                  <td><Link href={`/admin/dons/${d.id}`}>{d.reference}</Link></td>
                  <td>{day(d.receivedOn)}</td>
                  <td>{d.donorKind === "anonyme" ? <em>Anonyme</em> : d.donorName}</td>
                  <td>{money(d.amount, d.currency)}</td>
                  <td>{label(d.allocation)}</td>
                  <td><span className={`badge ${d.status === "verifie" ? "" : d.status === "annule" ? "badge-red" : "badge-sun"}`}>{donStatuses[d.status]}</span>{d.proofId ? null : <span className="small muted"> · sans justificatif</span>}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
