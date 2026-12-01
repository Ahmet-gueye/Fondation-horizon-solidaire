import Link from "next/link";
import { requireUser } from "@/lib/auth/session";
import { getStore } from "@/lib/db/docstore";
import { allocationLabeler } from "@/lib/dons/repo";
import { financialReport } from "@/lib/dons/report";
import { fcfa } from "@/lib/dons/format";
import { isPublic, timing } from "@/lib/fiches/model";
import { listFiches } from "@/lib/fiches/repo";
import { listPartners } from "@/lib/partenaires/repo";
import { listPledges } from "@/lib/promesses/repo";

export const metadata = { title: "Statistiques" };

async function safe<T>(fn: () => Promise<T>, fallback: T): Promise<T> {
  try {
    return await fn();
  } catch {
    return fallback;
  }
}

/** Tableau de bord : uniquement des chiffres calculés à partir des données réelles du site. */
export default async function StatsPage() {
  await requireUser("dons.voir");
  const [fiches, report, pledges, partners, messages] = await Promise.all([
    safe(listFiches, []),
    safe(() => financialReport(), null),
    safe(listPledges, []),
    safe(listPartners, []),
    safe(() => getStore().list<{ receivedAt: string }>("messages"), []),
  ]);
  const label = await allocationLabeler();
  const published = fiches.filter(isPublic);
  const campaigns = published.filter((f) => f.type === "campagne");
  const activeCampaigns = campaigns.filter((f) => timing(f) !== "passe");
  const since30 = new Date(Date.now() - 30 * 86400000).toISOString();

  const tiles: [string, string, string][] = [
    ["Fiches publiées", String(published.length), `${fiches.length} au total, brouillons compris`],
    ["Campagnes en cours", String(activeCampaigns.length), `${campaigns.length} campagne(s) publiée(s)`],
    ["Dons vérifiés", report ? fcfa(report.verifiedTotals.xof) : "—", report ? `${report.verifiedTotals.count} don(s)` : "Registre indisponible"],
    ["Dons à vérifier", report ? String(report.totals.count - report.totals.verifiedCount) : "—", "Enregistrés, pas encore vus sur le relevé"],
    ["Intentions en attente", String(pledges.filter((p) => p.status === "en_attente").length), `${pledges.length} intention(s) au total`],
    ["Messages reçus (30 jours)", String(messages.filter((m) => m.receivedAt >= since30).length), `${messages.length} au total`],
    ["Partenaires affichés", String(partners.filter((p) => p.visible && p.consent).length), `${partners.length} enregistré(s)`],
  ];

  return (
    <div className="stack">
      <div className="admin-head">
        <h1>Statistiques</h1>
        <div className="row-wrap">
          <Link className="btn btn-outline" href="/admin/dons/rapport">Rapport financier (PDF)</Link>
          <a className="btn btn-outline" href="/api/admin/dons/export">Export Excel (CSV)</a>
        </div>
      </div>
      <p className="muted">Chiffres calculés en direct à partir des fiches, du registre des dons, des intentions de don et des messages. Rien n&apos;est estimé.</p>
      <div className="don-totals">
        {tiles.map(([title, value, sub]) => (
          <div key={title} className="card"><span className="muted small">{title}</span><strong>{value}</strong><span className="small muted">{sub}</span></div>
        ))}
      </div>
      {report && report.campaigns.length ? (
        <>
          <h2>Campagnes</h2>
          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead><tr><th scope="col">Campagne</th><th scope="col">Objectif validé</th><th scope="col">Dons vérifiés</th><th scope="col">Dépenses validées</th></tr></thead>
              <tbody>{report.campaigns.map((c) => <tr key={c.slug}><td>{c.title}</td><td>{c.goal !== null ? fcfa(c.goal) : "—"}</td><td>{fcfa(c.received)} ({c.count})</td><td>{c.spent !== null ? fcfa(c.spent) : "—"}</td></tr>)}</tbody>
            </table>
          </div>
        </>
      ) : null}
      {report && report.verifiedTotals.byAllocation.length ? (
        <>
          <h2>Dons vérifiés par affectation</h2>
          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead><tr><th scope="col">Affectation</th><th scope="col">Dons</th><th scope="col">Total</th></tr></thead>
              <tbody>{report.verifiedTotals.byAllocation.map((a) => <tr key={a.allocation}><td>{label(a.allocation)}</td><td>{a.count}</td><td>{fcfa(a.xof)}</td></tr>)}</tbody>
            </table>
          </div>
        </>
      ) : null}
    </div>
  );
}
