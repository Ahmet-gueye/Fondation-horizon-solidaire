import Link from "next/link";
import { Logo } from "@/components/Logo";
import { PrintButton } from "@/components/admin/PrintButton";
import { site } from "@/config/site";
import { requireUser } from "@/lib/auth/session";
import { donStatuses } from "@/lib/dons/model";
import { allocationLabeler } from "@/lib/dons/repo";
import { financialReport } from "@/lib/dons/report";
import { day, fcfa, money, monthLabel } from "@/lib/dons/format";

export const metadata = { title: "Rapport financier des dons" };

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

/** Rapport financier imprimable (enregistrer en PDF depuis la fenêtre d'impression). Document interne. */
export default async function ReportPage({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  const user = await requireUser("dons.voir");
  const sp = await searchParams;
  const from = sp.du && DATE_RE.test(sp.du) ? sp.du : "";
  const to = sp.au && DATE_RE.test(sp.au) ? sp.au : "";
  const r = await financialReport(from, to);
  const label = await allocationLabeler();
  const period = from || to ? `${from ? `du ${day(from)}` : "depuis le début"} ${to ? `au ${day(to)}` : "à ce jour"}` : "depuis le début du registre";

  return (
    <div className="stack">
      <div className="row-wrap no-print">
        <Link href="/admin/dons">← Dons reçus</Link>
        <form method="get" className="row-wrap">
          <label htmlFor="du" className="small">Du</label><input id="du" name="du" type="date" defaultValue={from} />
          <label htmlFor="au" className="small">Au</label><input id="au" name="au" type="date" defaultValue={to} />
          <button className="btn btn-outline btn-sm" type="submit">Mettre à jour</button>
        </form>
        <PrintButton />
        <span className="small muted">Choisissez « Enregistrer au format PDF » dans la fenêtre d&apos;impression. Pour Excel, utilisez l&apos;export CSV de « Dons reçus ».</span>
      </div>
      <article className="receipt" style={{ maxWidth: 980 }}>
        <header className="receipt-head">
          <Logo />
          <div>
            <strong>{site.name}</strong> · Horizon Solidaire
            <div className="small">Rapport financier des dons, {period}</div>
            <div className="small muted">Document interne, édité le {day(new Date().toISOString().slice(0, 10))} par {user.name}. Les dons sont tenus à part des ventes.</div>
          </div>
        </header>

        <h2>Synthèse</h2>
        <dl className="info-list">
          <div><dt>Dons vérifiés sur le relevé</dt><dd><strong>{fcfa(r.verifiedTotals.xof)}</strong> ({r.verifiedTotals.count} don{r.verifiedTotals.count > 1 ? "s" : ""})</dd></div>
          <div><dt>Dons enregistrés, non annulés (y compris à vérifier)</dt><dd>{fcfa(r.totals.xof)} ({r.totals.count})</dd></div>
          {r.totals.xofMissing ? <div><dt>Dons en devise sans contre-valeur FCFA</dt><dd>{r.totals.xofMissing}</dd></div> : null}
        </dl>

        <h2>Par campagne</h2>
        {r.campaigns.length ? (
          <table className="admin-table">
            <thead><tr><th scope="col">Campagne</th><th scope="col">Objectif validé</th><th scope="col">Dons vérifiés</th><th scope="col">Dépenses validées</th></tr></thead>
            <tbody>{r.campaigns.map((c) => <tr key={c.slug}><td>{c.title}{c.published ? "" : " (non publiée)"}</td><td>{c.goal !== null ? fcfa(c.goal) : "—"}</td><td>{fcfa(c.received)} ({c.count})</td><td>{c.spent !== null ? fcfa(c.spent) : "—"}</td></tr>)}</tbody>
          </table>
        ) : <p className="small muted">Aucune campagne créée.</p>}

        <h2>Par affectation (dons vérifiés)</h2>
        {r.verifiedTotals.byAllocation.length ? (
          <table className="admin-table">
            <thead><tr><th scope="col">Affectation</th><th scope="col">Dons</th><th scope="col">Total</th></tr></thead>
            <tbody>{r.verifiedTotals.byAllocation.map((a) => <tr key={a.allocation}><td>{label(a.allocation)}</td><td>{a.count}</td><td>{fcfa(a.xof)}</td></tr>)}</tbody>
          </table>
        ) : <p className="small muted">Aucun don vérifié sur la période.</p>}

        <h2>Par mois (dons vérifiés)</h2>
        {r.verifiedTotals.byMonth.length ? (
          <table className="admin-table">
            <thead><tr><th scope="col">Mois</th><th scope="col">Dons</th><th scope="col">Total</th></tr></thead>
            <tbody>{r.verifiedTotals.byMonth.map((m) => <tr key={m.month}><td>{monthLabel(m.month)}</td><td>{m.count}</td><td>{fcfa(m.xof)}</td></tr>)}</tbody>
          </table>
        ) : <p className="small muted">—</p>}

        <h2>Détail des dons</h2>
        {r.dons.length ? (
          <table className="admin-table">
            <thead><tr><th scope="col">N°</th><th scope="col">Date</th><th scope="col">Donateur</th><th scope="col">Montant</th><th scope="col">Affectation</th><th scope="col">Statut</th></tr></thead>
            <tbody>
              {[...r.dons].reverse().map((d) => (
                <tr key={d.id} className={d.status === "annule" ? "is-cancelled" : undefined}>
                  <td>{d.reference}</td><td>{day(d.receivedOn)}</td><td>{d.donorKind === "anonyme" ? "Anonyme" : d.donorName}</td>
                  <td>{money(d.amount, d.currency)}</td><td>{label(d.allocation)}</td><td>{donStatuses[d.status]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : <p className="small muted">Aucun don sur la période.</p>}
      </article>
    </div>
  );
}
