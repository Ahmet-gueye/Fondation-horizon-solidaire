import Link from "next/link";
import { notFound } from "next/navigation";
import { Logo } from "@/components/Logo";
import { PrintButton } from "@/components/admin/PrintButton";
import { bankAccount } from "@/config/donations";
import { site } from "@/config/site";
import { requireUser } from "@/lib/auth/session";
import { allocationLabeler, getDon } from "@/lib/dons/repo";
import { day, fcfa, money } from "@/lib/dons/format";

export const metadata = { title: "Attestation de réception de don" };

/** Attestation de réception de don imprimable (pas un reçu fiscal), uniquement pour un don vérifié sur le relevé. */
export default async function ReceiptPage({ params }: { params: Promise<{ id: string }> }) {
  await requireUser("dons.voir");
  const don = await getDon((await params).id);
  if (!don) notFound();
  if (don.status !== "verifie") {
    return (
      <div className="stack">
        <p><Link href={`/admin/dons/${don.id}`}>← Don {don.reference}</Link></p>
        <p>L&apos;attestation n&apos;est disponible qu&apos;après la vérification du don sur le relevé bancaire.</p>
      </div>
    );
  }
  const label = await allocationLabeler();
  const legal = site.legal;
  const contact = [site.contact.address, site.contact.phone, site.contact.emails[0]].filter(Boolean).join(" · ");
  return (
    <div className="stack">
      <div className="row-wrap no-print">
        <Link href={`/admin/dons/${don.id}`}>← Don {don.reference}</Link>
        <PrintButton />
        <span className="small muted">Astuce : choisissez « Enregistrer au format PDF » dans la fenêtre d&apos;impression.</span>
      </div>
      <article className="receipt">
        <header className="receipt-head">
          <Logo />
          <div>
            <strong>{site.name}</strong>
            {legal.legalForm ? <div className="small">{legal.legalForm}</div> : null}
            {contact ? <div className="small">{contact}</div> : null}
          </div>
        </header>
        <h1>Attestation de réception de don n° {don.reference}</h1>
        <dl className="info-list">
          <div><dt>Donateur</dt><dd>{don.donorKind === "anonyme" ? "Donateur anonyme" : don.donorName}</dd></div>
          <div><dt>Montant du don</dt><dd><strong>{money(don.amount, don.currency)}</strong>{don.currency !== "XOF" && don.amountXof != null ? ` (soit ${fcfa(don.amountXof)} crédités)` : ""}</dd></div>
          <div><dt>Date de réception</dt><dd>{day(don.receivedOn)}</dd></div>
          <div><dt>Mode de versement</dt><dd>Virement bancaire</dd></div>
          <div><dt>Référence du virement</dt><dd>{don.bankReference}</dd></div>
          <div><dt>Affectation</dt><dd>{label(don.allocation)}</dd></div>
        </dl>
        <p>
          {site.name} certifie avoir reçu le don ci-dessus par virement sur son compte{bankAccount.holder ? ` (${bankAccount.holder}${bankAccount.bank ? `, ${bankAccount.bank}` : ""})` : ""}, pour ses actions solidaires. Ce versement a été constaté sur le relevé
          du compte le {day(don.verifiedAt!)} et enregistré, à part des ventes, dans le registre des dons sous le numéro {don.reference}.
        </p>
        <p className="small muted">
          Cette attestation confirme seulement la réception du don. Ce n&apos;est pas un reçu fiscal : {site.name} est une entreprise
          individuelle, et ce don n&apos;ouvre droit à aucune réduction d&apos;impôt.
        </p>
        <div className="receipt-sign">
          <div>Fait le ____________________</div>
          <div>Nom, fonction et signature :<br /><br /><br /></div>
        </div>
      </article>
    </div>
  );
}
