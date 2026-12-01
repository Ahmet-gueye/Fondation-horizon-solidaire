import Link from "next/link";
import { notFound } from "next/navigation";
import { DonActions, DonEditor } from "@/components/admin/DonForms";
import { can } from "@/lib/auth/roles";
import { requireUser } from "@/lib/auth/session";
import { donorKinds, donStatuses } from "@/lib/dons/model";
import { allocationLabeler, allocationOptions, getDon, getProof } from "@/lib/dons/repo";
import { day, fcfa, money, stamp } from "@/lib/dons/format";

export const metadata = { title: "Don" };

export default async function DonPage({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ nouveau?: string }> }) {
  const user = await requireUser("dons.voir");
  const don = await getDon((await params).id);
  if (!don) notFound();
  const created = (await searchParams).nouveau === "1";
  const label = await allocationLabeler();
  const proof = don.proofId ? await getProof(don.proofId) : null;
  const editable = don.status === "enregistre" && can(user.role, "dons.enregistrer");
  const admin = can(user.role, "dons.verifier");

  return (
    <div className="stack" style={{ maxWidth: 860 }}>
      <p><Link href="/admin/dons">← Dons reçus</Link></p>
      <div className="admin-head">
        <h1>Don {don.reference}</h1>
        <span className={`badge ${don.status === "verifie" ? "" : don.status === "annule" ? "badge-red" : "badge-sun"}`}>{donStatuses[don.status]}</span>
      </div>
      {created && don.status === "enregistre" ? <div className="notice notice-success" role="status"><p className="mb-0">Don enregistré sous le numéro {don.reference}. {admin ? "Vérifiez-le sur le relevé bancaire quand c'est possible." : "Un administrateur le vérifiera sur le relevé."}</p></div> : null}
      {don.status === "annule" ? <div className="notice notice-error"><p className="mb-0">Annulé le {stamp(don.cancelledAt!)} : {don.cancelReason}</p></div> : null}

      <dl className="info-list">
        <div><dt>Date du virement</dt><dd>{day(don.receivedOn)}</dd></div>
        <div><dt>Montant</dt><dd><strong>{money(don.amount, don.currency)}</strong>{don.currency !== "XOF" ? <span className="muted"> · crédité : {don.amountXof != null ? fcfa(don.amountXof) : "non renseigné"}</span> : null}</dd></div>
        <div><dt>Donateur</dt><dd>{don.donorKind === "anonyme" ? "Anonyme" : `${don.donorName} (${donorKinds[don.donorKind]})`}{don.donorContact ? ` · ${don.donorContact}` : ""}</dd></div>
        <div><dt>Libellé du virement</dt><dd>{don.bankReference}</dd></div>
        <div><dt>Affectation</dt><dd>{label(don.allocation)}</dd></div>
        <div><dt>Justificatif</dt><dd>{proof ? <a href={`/api/admin/dons/justificatifs/${don.proofId}`} target="_blank" rel="noopener">Ouvrir ({proof.kind === "pdf" ? "PDF" : "image"})</a> : <span className="muted">Aucun</span>}</dd></div>
        {don.note ? <div><dt>Note interne</dt><dd style={{ whiteSpace: "pre-wrap" }}>{don.note}</dd></div> : null}
        <div><dt>Enregistré</dt><dd>{stamp(don.createdAt)} par {don.createdBy.name}</dd></div>
        {don.verifiedAt ? <div><dt>Vérifié sur le relevé</dt><dd>{stamp(don.verifiedAt)} par {don.verifiedBy?.name}</dd></div> : null}
      </dl>

      <div className="row-wrap">
        {don.status === "verifie" ? <Link className="btn btn-outline" href={`/admin/dons/${don.id}/recu`}>Attestation de réception (imprimer ou PDF)</Link> : null}
      </div>
      {admin && don.status !== "annule" ? <DonActions donId={don.id} version={don.version} canVerify={don.status === "enregistre"} canCancel /> : null}
      {don.status === "enregistre" && !don.proofId ? <p className="small muted">Conseil : joignez un justificatif avant la vérification, pour pouvoir justifier ce don plus tard.</p> : null}

      {editable ? (
        <details className="card">
          <summary><strong>Corriger la saisie</strong> (possible tant que le don n&apos;est pas vérifié ; chaque correction est tracée)</summary>
          <div className="mt-4">
            <DonEditor allocations={await allocationOptions()} initial={don} donId={don.id} version={don.version} today={new Date().toISOString().slice(0, 10)} />
          </div>
        </details>
      ) : null}

      <h2 style={{ fontSize: "1.25rem" }}>Historique</h2>
      <ol className="small">
        {don.history.map((h, i) => <li key={i}><time dateTime={h.at}>{stamp(h.at)}</time> · {h.by} · {h.action}{h.details ? ` (${h.details})` : ""}</li>)}
      </ol>
    </div>
  );
}
