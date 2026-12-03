import Link from "next/link";
import { CopyButton } from "@/components/CopyButton";
import { DonationForm } from "@/components/DonationForm";
import { Icon } from "@/components/Icon";
import { EmailLinks, Notice } from "@/components/Markers";
import { PageHero } from "@/components/ui";
import { bankAccount, bankAccountReady, internationalTransfer, internationalTransferReady, mobileMoney, suggestedAmounts } from "@/config/donations";
import { site } from "@/config/site";
import { i18n } from "@/i18n/server";
import { availableMethods, publicAllocationOptions } from "@/lib/promesses/repo";
import { pageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export async function generateMetadata() {
  const { locale, t } = await i18n();
  return pageMetadata({
    title: t("Faire un don", "Donate", "Hacer una donación", "Fai una donazione"),
    description: t(
      "Soutenez Horizon Solidaire, le programme d'actions sociales de 1782 Agro Business : choisissez un montant et une campagne, puis faites votre don par virement.",
      "Support Horizon Solidaire, the social action programme of 1782 Agro Business: choose an amount and a campaign, then give by bank transfer.", "Apoye a Horizon Solidaire, el programa de acción social de 1782 Agro Business: elija un importe y una campaña y haga su donación por transferencia.", "Sostieni Horizon Solidaire, il programma di azioni sociali di 1782 Agro Business: scegli un importo e una campagna, poi fai la tua donazione tramite bonifico.",
    ),
    path: "/faire-un-don",
    locale,
  });
}

/**
 * Faire un don. Le site n'encaisse rien et ne simule aucun paiement : il enregistre une intention de don et
 * indique les coordonnées (virement, ou Wave / Orange Money quand un numéro est configuré) et le motif.
 */
export default async function DonatePage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const { locale, t } = await i18n();
  const sp = await searchParams;
  const options = await publicAllocationOptions(locale);
  const wanted = typeof sp.campagne === "string" ? `campagne:${sp.campagne}` : typeof sp.domaine === "string" ? `programme:${sp.domaine}` : "general";
  const initialAllocation = options.some((o) => o.value === wanted) ? wanted : "general";
  const ready = bankAccountReady();
  const available = availableMethods();
  const methods = (["virement", "wave", "orange_money"] as const).map((key) => ({
    key,
    available: available.includes(key) && (key !== "virement" || ready),
    number: key === "virement" ? null : mobileMoney[key].number,
    accountName: key === "virement" ? null : mobileMoney[key].accountName,
  }));
  const bank = [
    { label: t("Titulaire du compte", "Account holder", "Titular de la cuenta", "Intestatario del conto"), value: bankAccount.holder, copy: false },
    { label: t("Banque", "Bank", "Banco", "Banca"), value: bankAccount.bank, copy: false },
    { label: t("Agence", "Branch", "Sucursal", "Filiale"), value: bankAccount.branch, copy: false },
    { label: "RIB", value: bankAccount.rib, copy: true },
    { label: "IBAN", value: bankAccount.iban, copy: true },
    { label: "BIC / SWIFT", value: bankAccount.bic, copy: true },
  ].filter((r): r is { label: string; value: string; copy: boolean } => Boolean(r.value));
  const phone = site.contact.phone;
  const swiftReady = ready && internationalTransferReady();
  const swift = [
    { label: t("Bénéficiaire", "Beneficiary", "Beneficiario", "Beneficiario"), value: bankAccount.holder, copy: true, compact: false },
    { label: t("Banque du bénéficiaire", "Beneficiary bank", "Banco del beneficiario", "Banca del beneficiario"), value: [bankAccount.bank, bankAccount.branch].filter(Boolean).join(", "), copy: false, compact: false },
    { label: "IBAN", value: bankAccount.iban, copy: true, compact: true },
    { label: "BIC / SWIFT", value: bankAccount.bic, copy: true, compact: true },
    { label: t("Devise du compte", "Account currency", "Moneda de la cuenta", "Valuta del conto"), value: bankAccount.currency, copy: false, compact: false },
  ].filter((r): r is { label: string; value: string; copy: boolean; compact: boolean } => Boolean(r.value));
  const fees = internationalTransfer.receivingFees;

  return (
    <>
      <PageHero
        title={t("Faire un don", "Donate", "Hacer una donación", "Fai una donazione")}
        eyebrow="Horizon Solidaire"
        lead={t(
          "Votre don finance les actions sociales d'Horizon Solidaire, le programme de 1782 Agro Business. Choisissez un montant et la campagne à soutenir.",
          "Your donation funds the social actions of Horizon Solidaire, the programme run by 1782 Agro Business. Choose an amount and the campaign to support.", "Su donación financia las acciones sociales de Horizon Solidaire, el programa de 1782 Agro Business. Elija un importe y la campaña que desea apoyar.", "La tua donazione finanzia le azioni sociali di Horizon Solidaire, il programma di 1782 Agro Business. Scegli un importo e la campagna da sostenere.",
        )}
        crumbs={[{ href: "/horizon-solidaire", label: "Horizon Solidaire" }, { label: t("Faire un don", "Donate", "Hacer una donación", "Fai una donazione") }]}
      />
      <section className="section">
        <div className="container split" style={{ alignItems: "start" }}>
          <div className="stack">
            {ready ? (
              <DonationForm
                locale={locale}
                amounts={suggestedAmounts}
                options={options}
                initialAllocation={initialAllocation}
                methods={methods}
                bank={bank}
                beneficiary={`${site.officialName} (${t("entreprise individuelle", "sole proprietorship", "empresa individual", "impresa individuale")})`}
              />
            ) : (
              <div className="card">
                <h2 style={{ fontSize: "1.35rem" }}>{t("Les coordonnées de paiement arrivent bientôt", "Payment details coming soon", "Los datos de pago estarán disponibles pronto", "Le coordinate di pagamento arriveranno presto")}</h2>
                <p>{t("Écrivez-nous pour nous faire part de votre souhait de soutien, et nous vous recontacterons.", "Write to us to let us know you would like to help, and we will get back to you.", "Escríbanos para contarnos su deseo de colaborar y nos pondremos en contacto con usted.", "Scrivici per farci sapere che vuoi sostenerci: ti ricontatteremo.")}</p>
                <Link href="/contact?type=projet" className="btn"><Icon name="mail" />{t("Nous écrire", "Write to us", "Escribirnos", "Scrivici")}</Link>
              </div>
            )}
          </div>

          <aside className="stack">
            <div className="summary">
              <h2 style={{ fontSize: "1.2rem" }}>{t("Bénéficiaire des dons", "Who receives donations", "Beneficiario de las donaciones", "Beneficiario delle donazioni")}</h2>
              <p className="small">
                {t(
                  `Les contributions sont reçues par ${site.officialName}, entreprise individuelle, qui porte le programme Horizon Solidaire. Horizon Solidaire n'est pas une fondation enregistrée.`,
                  `Contributions are received by ${site.officialName}, a sole proprietorship, which runs the Horizon Solidaire programme. Horizon Solidaire is not a registered foundation.`, `Las contribuciones las recibe ${site.officialName}, empresa individual que impulsa el programa Horizon Solidaire. Horizon Solidaire no es una fundación registrada.`, `I contributi sono ricevuti da ${site.officialName}, impresa individuale che promuove il programma Horizon Solidaire. Horizon Solidaire non è una fondazione registrata.`,
                )}
              </p>
              {ready ? (
                <dl className="info-list">
                  {bank.map((r) => (
                    <div key={r.label}>
                      <dt>{r.label}</dt>
                      <dd className="row-wrap" style={{ justifyContent: "space-between" }}>
                        <span style={{ fontFamily: r.copy ? "ui-monospace, monospace" : undefined, overflowWrap: "anywhere", fontWeight: r.copy ? 700 : undefined }}>{r.value}</span>
                        {r.copy ? <CopyButton value={r.value.replace(/\s/g, "")} label={t("Copier", "Copy", "Copiar", "Copia")} copiedLabel={t("Copié", "Copied", "Copiado", "Copiato")} /> : null}
                      </dd>
                    </div>
                  ))}
                  <div><dt>{t("Devise", "Currency", "Moneda", "Valuta")}</dt><dd>{bankAccount.currency}</dd></div>
                </dl>
              ) : null}
            </div>

            {swiftReady ? (
              <section className="summary" id="virement-international" aria-labelledby="virement-international-titre">
                <h2 id="virement-international-titre" style={{ fontSize: "1.2rem" }}>{t("Virement international (SWIFT)", "International transfer (SWIFT)", "Transferencia internacional (SWIFT)", "Bonifico internazionale (SWIFT)")}</h2>
                <p className="small">
                  {t(
                    "Vous donnez depuis l'étranger ? Demandez à votre banque un virement international (SWIFT) vers le compte ci-dessous.",
                    "Giving from abroad? Ask your bank for an international (SWIFT) transfer to the account below.", "¿Dona desde el extranjero? Pida a su banco una transferencia internacional (SWIFT) a la cuenta indicada a continuación.", "Doni dall'estero? Chiedi alla tua banca un bonifico internazionale (SWIFT) verso il conto indicato qui sotto.",
                  )}
                </p>
                <dl className="info-list">
                  {swift.map((r) => (
                    <div key={r.label}>
                      <dt>{r.label}</dt>
                      <dd className="row-wrap" style={{ justifyContent: "space-between" }}>
                        <span style={{ fontFamily: r.copy ? "ui-monospace, monospace" : undefined, overflowWrap: "anywhere", fontWeight: r.copy ? 700 : undefined }}>{r.value}</span>
                        {r.copy ? <CopyButton value={r.compact ? r.value.replace(/\s/g, "") : r.value} label={t("Copier", "Copy", "Copiar", "Copia")} copiedLabel={t("Copié", "Copied", "Copiado", "Copiato")} /> : null}
                      </dd>
                    </div>
                  ))}
                </dl>
                <ul className="small mt-2">
                  <li>{t("Délai : en général 1 à 5 jours ouvrés avant que le don arrive sur le compte.", "Timing: usually 1 to 5 business days before the donation reaches the account.", "Plazo: por lo general, de 1 a 5 días hábiles hasta que la donación llega a la cuenta.", "Tempi: in genere da 1 a 5 giorni lavorativi prima che la donazione arrivi sul conto.")}</li>
                  <li>
                    {t(
                      "Frais : votre banque et les banques intermédiaires peuvent prélever des frais, et le montant est converti en francs CFA (XOF). Ce mode convient surtout aux dons importants.",
                      "Fees: your bank and intermediary banks may charge fees, and the amount is converted into CFA francs (XOF). This option is best suited to larger donations.", "Comisiones: su banco y los bancos intermediarios pueden cobrar comisiones, y el importe se convierte a francos CFA (XOF). Esta opción es más adecuada para donaciones importantes.", "Commissioni: la tua banca e le banche intermediarie possono applicare delle commissioni, e l'importo viene convertito in franchi CFA (XOF). Questa modalità è adatta soprattutto alle donazioni importanti.",
                    )}
                    {fees ? ` ${t("Frais de réception de notre banque :", "Our bank's receiving fees:", "Comisiones de recepción de nuestro banco:", "Commissioni di ricezione della nostra banca:")} ${fees[locale]}.` : null}
                  </li>
                  <li>
                    {t(
                      "Référence du virement : indiquez le motif donné après le formulaire, ou à défaut votre nom, pour que votre don soit bien enregistré au registre des dons.",
                      "Transfer reference: give the reference shown after the form, or otherwise your name, so that your donation is properly recorded in the donation register.", "Referencia de la transferencia: indique el concepto que se le da tras el formulario o, en su defecto, su nombre, para que su donación quede bien anotada en el registro de donaciones.", "Causale del bonifico: indica la causale fornita dopo il modulo o, in mancanza, il tuo nome, affinché la tua donazione venga registrata correttamente nel registro delle donazioni.",
                    )}
                  </li>
                </ul>
              </section>
            ) : null}

            <Notice tone="info" title={t("Dons et ventes : séparés", "Donations and sales are kept apart", "Donaciones y ventas: por separado", "Donazioni e vendite: separate")}>
              <p className="mb-0">{t("Les dons arrivent sur le compte de l'entreprise, mais chacun est enregistré à part dans le registre des dons et sert uniquement à Horizon Solidaire.", "Donations arrive in the business account, but each one is recorded separately in the donation register and is used only for Horizon Solidaire.", "Las donaciones llegan a la cuenta de la empresa, pero cada una se anota aparte en el registro de donaciones y se destina únicamente a Horizon Solidaire.", "Le donazioni arrivano sul conto dell'impresa, ma ognuna è registrata a parte nel registro delle donazioni e serve unicamente a Horizon Solidaire.")}</p>
            </Notice>
            <Notice tone="warn" title={t("Pas de reçu fiscal", "No tax receipt", "Sin recibo fiscal", "Nessuna ricevuta fiscale")}>
              <p className="mb-0">{t("Un don à une entreprise individuelle ne donne droit à aucun reçu fiscal ni avantage fiscal. Sur demande, une attestation de réception vous est remise.", "A donation to a sole proprietorship does not entitle you to a tax receipt or any tax benefit. On request, you receive a confirmation of receipt.", "Una donación a una empresa individual no da derecho a ningún recibo fiscal ni ventaja fiscal. Previa solicitud, se le entrega un certificado de recepción.", "Una donazione a un'impresa individuale non dà diritto ad alcuna ricevuta fiscale né ad alcun beneficio fiscale. Su richiesta ti viene rilasciata un'attestazione di ricevimento.")}</p>
            </Notice>
            <Notice tone="warn" title={t("Pour votre sécurité", "For your safety", "Por su seguridad", "Per la tua sicurezza")}>
              <p className="mb-0">{t("Les seules coordonnées valables pour donner sont celles de cette page. Ce site ne vous demandera jamais de code secret ni de numéro de carte.", "The only valid details for giving are those on this page. This website will never ask for a PIN or a card number.", "Los únicos datos válidos para donar son los de esta página. Este sitio nunca le pedirá un código secreto ni un número de tarjeta.", "Le uniche coordinate valide per donare sono quelle di questa pagina. Questo sito non ti chiederà mai un codice segreto né un numero di carta.")}</p>
            </Notice>
            <div className="summary">
              <h2 style={{ fontSize: "1.1rem" }}>{t("Une question ?", "A question?", "¿Alguna pregunta?", "Hai una domanda?")}</h2>
              <ul className="contact-list">
                {phone ? <li><Icon name="phone" /><a href={`tel:${phone.replace(/\s/g, "")}`}>{phone}</a></li> : null}
                <li><Icon name="mail" /><EmailLinks emails={site.contact.emails} /></li>
              </ul>
              <Link href="/conditions-de-don" className="link-arrow mt-2">{t("Conditions de don", "Donation terms", "Condiciones de donación", "Condizioni di donazione")}</Link>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
