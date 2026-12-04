import Link from "next/link";
import { CopyButton } from "@/components/CopyButton";
import { Icon } from "@/components/Icon";
import { EmailLinks, Notice } from "@/components/Markers";
import { PageHero } from "@/components/ui";
import { bankAccount, bankAccountReady, donationReferencePrefix, internationalAccount, internationalTransfer, internationalTransferReady, usdAccountReady } from "@/config/donations";
import { site } from "@/config/site";
import { i18n } from "@/i18n/server";
import { pageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export async function generateMetadata() {
  const { locale, t } = await i18n();
  return pageMetadata({
    title: t("Faire un don", "Donate", "Hacer una donación", "Fai una donazione"),
    description: t(
      "Soutenez Horizon Solidaire, le programme d'actions sociales de 1782 Agro Business, par virement bancaire depuis le Sénégal ou depuis l'étranger.",
      "Support Horizon Solidaire, the social action programme of 1782 Agro Business, by bank transfer from Senegal or from abroad.", "Apoye a Horizon Solidaire, el programa de acción social de 1782 Agro Business, por transferencia bancaria desde Senegal o desde el extranjero.", "Sostieni Horizon Solidaire, il programma di azioni sociali di 1782 Agro Business, con un bonifico bancario dal Senegal o dall'estero.",
    ),
    path: "/faire-un-don",
    locale,
  });
}

/**
 * Faire un don. Le site n'encaisse rien et ne propose aucun formulaire : il affiche seulement les coordonnées
 * bancaires (virement depuis le Sénégal et virement international SWIFT). Les dons réellement reçus sont saisis
 * dans le registre « Dons reçus » de l'administration.
 */
export default async function DonatePage() {
  const { locale, t } = await i18n();
  const ready = bankAccountReady();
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
  const intl = internationalAccount();
  const usdAccount = usdAccountReady();
  const usd = t("USD (dollar américain)", "USD (US dollar)", "USD (dólar estadounidense)", "USD (dollaro statunitense)");
  const swift = [
    { label: t("Bénéficiaire", "Beneficiary", "Beneficiario", "Beneficiario"), value: intl.holder, copy: true, compact: false },
    { label: t("Banque du bénéficiaire", "Beneficiary bank", "Banco del beneficiario", "Banca del beneficiario"), value: [intl.bank, intl.branch].filter(Boolean).join(", "), copy: false, compact: false },
    { label: "IBAN", value: intl.iban, copy: true, compact: true },
    { label: "BIC / SWIFT", value: intl.bic, copy: true, compact: true },
    { label: t("Devise du virement", "Transfer currency", "Moneda de la transferencia", "Valuta del bonifico"), value: internationalTransfer.currency === "USD" ? usd : internationalTransfer.currency, copy: false, compact: false },
    { label: t("Devise du compte", "Account currency", "Moneda de la cuenta", "Valuta del conto"), value: usdAccount ? usd : intl.accountCurrency, copy: false, compact: false },
  ].filter((r): r is { label: string; value: string; copy: boolean; compact: boolean } => Boolean(r.value));
  const fees = internationalTransfer.receivingFees;

  return (
    <>
      <PageHero
        title={t("Faire un don", "Donate", "Hacer una donación", "Fai una donazione")}
        eyebrow="Horizon Solidaire"
        lead={t(
          "Votre don finance les actions sociales d'Horizon Solidaire, le programme de 1782 Agro Business. Pour donner, faites un virement bancaire sur le compte ci-dessous, du montant de votre choix.",
          "Your donation funds the social actions of Horizon Solidaire, the programme run by 1782 Agro Business. To give, make a bank transfer of any amount to the account below.", "Su donación financia las acciones sociales de Horizon Solidaire, el programa de 1782 Agro Business. Para donar, haga una transferencia bancaria a la cuenta indicada a continuación, por el importe que desee.", "La tua donazione finanzia le azioni sociali di Horizon Solidaire, il programma di 1782 Agro Business. Per donare, fai un bonifico bancario sul conto qui sotto, dell'importo che preferisci.",
        )}
        crumbs={[{ href: "/horizon-solidaire", label: "Horizon Solidaire" }, { label: t("Faire un don", "Donate", "Hacer una donación", "Fai una donazione") }]}
      />
      <section className="section">
        <div className="container donate-layout">
          <div className="stack">
            {ready ? (
              <section className="summary" id="virement" aria-labelledby="virement-titre">
                <h2 id="virement-titre" style={{ fontSize: "1.2rem" }}>{t("Virement bancaire", "Bank transfer", "Transferencia bancaria", "Bonifico bancario")}</h2>
                <p className="small">
                  {t(
                    "Depuis le Sénégal, faites un virement du montant de votre choix vers le compte ci-dessous.",
                    "From Senegal, transfer the amount of your choice to the account below.", "Desde Senegal, haga una transferencia por el importe que desee a la cuenta indicada a continuación.", "Dal Senegal, fai un bonifico dell'importo che preferisci sul conto qui sotto.",
                  )}
                </p>
                <dl className="info-list">
                  {bank.map((r) => (
                    <div key={r.label}>
                      <dt>{r.label}</dt>
                      <dd className="row-wrap" style={{ justifyContent: "space-between" }}>
                        <span style={{ fontFamily: r.copy ? "ui-monospace, monospace" : undefined, overflowWrap: "anywhere", fontWeight: r.copy ? 700 : undefined }}>{r.value}</span>
                        {r.copy ? <CopyButton value={r.value} label={t("Copier", "Copy", "Copiar", "Copia")} copiedLabel={t("Copié", "Copied", "Copiado", "Copiato")} /> : null}
                      </dd>
                    </div>
                  ))}
                </dl>
                <DonationReference t={t} />
                <ul className="small mt-2">
                  <li>
                    {t(
                      "Vous souhaitez une attestation de réception ? Écrivez-nous après votre virement en indiquant la date et le montant.",
                      "Would you like a confirmation of receipt? Write to us after your transfer with the date and amount.", "¿Desea un certificado de recepción? Escríbanos después de su transferencia indicando la fecha y el importe.", "Vuoi un'attestazione di ricevimento? Scrivici dopo il bonifico indicando la data e l'importo.",
                    )}
                  </li>
                </ul>
              </section>
            ) : (
              <div className="card">
                <h2 style={{ fontSize: "1.35rem" }}>{t("Les coordonnées de paiement arrivent bientôt", "Payment details coming soon", "Los datos de pago estarán disponibles pronto", "Le coordinate di pagamento arriveranno presto")}</h2>
                <p>{t("Écrivez-nous pour nous faire part de votre souhait de soutien, et nous vous recontacterons.", "Write to us to let us know you would like to help, and we will get back to you.", "Escríbanos para contarnos su deseo de colaborar y nos pondremos en contacto con usted.", "Scrivici per farci sapere che vuoi sostenerci: ti ricontatteremo.")}</p>
                <Link href="/contact?type=projet" className="btn"><Icon name="mail" />{t("Nous écrire", "Write to us", "Escribirnos", "Scrivici")}</Link>
              </div>
            )}
            {swiftReady ? (
              <section className="summary" id="virement-international" aria-labelledby="virement-international-titre">
                <h2 id="virement-international-titre" style={{ fontSize: "1.2rem" }}>{t("Virement international (SWIFT)", "International transfer (SWIFT)", "Transferencia internacional (SWIFT)", "Bonifico internazionale (SWIFT)")}</h2>
                <p className="small">
                  {t(
                    "Vous donnez depuis l'étranger ? Demandez à votre banque un virement international (SWIFT) en dollars américains (USD) vers le compte ci-dessous.",
                    "Giving from abroad? Ask your bank for an international (SWIFT) transfer in US dollars (USD) to the account below.", "¿Dona desde el extranjero? Pida a su banco una transferencia internacional (SWIFT) en dólares estadounidenses (USD) a la cuenta indicada a continuación.", "Doni dall'estero? Chiedi alla tua banca un bonifico internazionale (SWIFT) in dollari statunitensi (USD) verso il conto indicato qui sotto.",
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
                <DonationReference t={t} />
                <ul className="small mt-2">
                  <li>{t("Délai : en général 1 à 5 jours ouvrés avant que le don arrive sur le compte.", "Timing: usually 1 to 5 business days before the donation reaches the account.", "Plazo: por lo general, de 1 a 5 días hábiles hasta que la donación llega a la cuenta.", "Tempi: in genere da 1 a 5 giorni lavorativi prima che la donazione arrivi sul conto.")}</li>
                  <li>
                    {usdAccount
                      ? t(
                          "Frais : votre banque et les banques intermédiaires peuvent prélever des frais. Le don est reçu en dollars sur notre compte en USD. Ce mode convient surtout aux dons importants.",
                          "Fees: your bank and intermediary banks may charge fees. The donation is received in dollars on our USD account. This option is best suited to larger donations.", "Comisiones: su banco y los bancos intermediarios pueden cobrar comisiones. La donación se recibe en dólares en nuestra cuenta en USD. Esta opción es más adecuada para donaciones importantes.", "Commissioni: la tua banca e le banche intermediarie possono applicare delle commissioni. La donazione viene ricevuta in dollari sul nostro conto in USD. Questa modalità è adatta soprattutto alle donazioni importanti.",
                        )
                      : t(
                          "Frais : votre banque et les banques intermédiaires peuvent prélever des frais. Le compte étant tenu en francs CFA (XOF), notre banque convertit les dollars reçus. Ce mode convient surtout aux dons importants.",
                          "Fees: your bank and intermediary banks may charge fees. As the account is held in CFA francs (XOF), our bank converts the dollars received. This option is best suited to larger donations.", "Comisiones: su banco y los bancos intermediarios pueden cobrar comisiones. Como la cuenta está en francos CFA (XOF), nuestro banco convierte los dólares recibidos. Esta opción es más adecuada para donaciones importantes.", "Commissioni: la tua banca e le banche intermediarie possono applicare delle commissioni. Poiché il conto è in franchi CFA (XOF), la nostra banca converte i dollari ricevuti. Questa modalità è adatta soprattutto alle donazioni importanti.",
                        )}
                    {fees ? ` ${t("Frais de réception de notre banque :", "Our bank's receiving fees:", "Comisiones de recepción de nuestro banco:", "Commissioni di ricezione della nostra banca:")} ${fees[locale]}.` : null}
                  </li>
                  <li>
                    {t(
                      "Don important : prévenez-nous avant votre virement. Pour les montants élevés, votre banque et la nôtre peuvent demander des justificatifs (identité, origine des fonds) avant de créditer le don.",
                      "Large donation: let us know before your transfer. For large amounts, your bank and ours may ask for supporting documents (identity, source of funds) before crediting the donation.", "Donación importante: avísenos antes de su transferencia. Para importes elevados, su banco y el nuestro pueden solicitar justificantes (identidad, origen de los fondos) antes de abonar la donación.", "Donazione importante: avvisaci prima del bonifico. Per importi elevati, la tua banca e la nostra possono chiedere dei documenti (identità, provenienza dei fondi) prima di accreditare la donazione.",
                    )}
                  </li>
                </ul>
              </section>
            ) : null}
          </div>

          <aside className="stack">

            <Notice tone="info" title={t("Tout versement fait ici est un don", "Every payment made here is a donation", "Todo ingreso hecho aquí es una donación", "Ogni versamento fatto qui è una donazione")}>
              <p>{t(
                "Tout versement fait sur ce compte à partir de cette page, avec le motif « DON HS », est enregistré comme un don : volontaire, sans contrepartie (ni produit, ni service, ni intérêt) et définitif. Il n'est ni une vente, ni un prêt, ni un investissement, ni un acompte.",
                "Any payment made to this account from this page, with the reference “DON HS”, is recorded as a donation: voluntary, with nothing in return (no product, service or interest) and final. It is not a sale, a loan, an investment or a deposit.", "Todo ingreso hecho en esta cuenta desde esta página, con el concepto «DON HS», se registra como una donación: voluntaria, sin contrapartida (ni producto, ni servicio, ni intereses) y definitiva. No es una venta, ni un préstamo, ni una inversión, ni un anticipo.", "Ogni versamento fatto su questo conto da questa pagina, con la causale «DON HS», è registrato come donazione: volontaria, senza contropartita (né prodotti, né servizi, né interessi) e definitiva. Non è una vendita, né un prestito, né un investimento, né un acconto.",
              )}</p>
              <p className="mb-0">{t(
                "Les dons arrivent sur le compte de l'entreprise, mais chacun est inscrit à part, avec son motif, dans le registre des dons. Il n'est jamais compté comme une vente et sert uniquement à Horizon Solidaire. Seul un virement fait par erreur (montant ou compte erroné, doublon) peut être restitué, sur demande écrite.",
                "Donations arrive in the business account, but each one is entered separately, with its reference, in the donation register. It is never counted as a sale and is used only for Horizon Solidaire. Only a transfer made by mistake (wrong amount or account, duplicate) can be returned, on written request.", "Las donaciones llegan a la cuenta de la empresa, pero cada una se anota aparte, con su concepto, en el registro de donaciones. Nunca se contabiliza como venta y se destina únicamente a Horizon Solidaire. Solo una transferencia hecha por error (importe o cuenta equivocados, duplicado) puede devolverse, previa solicitud por escrito.", "Le donazioni arrivano sul conto dell'impresa, ma ognuna è annotata a parte, con la sua causale, nel registro delle donazioni. Non viene mai conteggiata come vendita e serve unicamente a Horizon Solidaire. Solo un bonifico fatto per errore (importo o conto sbagliato, doppione) può essere restituito, su richiesta scritta.",
              )}</p>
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

type T = (fr: string, en: string, es: string, it: string) => string;

/** Motif obligatoire « DON HS + nom » : c'est lui qui distingue un don d'un paiement de vente sur le relevé bancaire. */
function DonationReference({ t }: { t: T }) {
  return (
    <div className="donation-reference mt-2">
      <p className="mb-0"><strong>{t("Motif du virement (obligatoire)", "Transfer reference (required)", "Concepto de la transferencia (obligatorio)", "Causale del bonifico (obbligatoria)")}</strong></p>
      <div className="row-wrap" style={{ justifyContent: "space-between" }}>
        <span className="donation-reference-value">
          {donationReferencePrefix} <em>{t("+ votre nom", "+ your name", "+ su nombre", "+ il tuo nome")}</em>
        </span>
        <CopyButton value={`${donationReferencePrefix} `} label={t("Copier", "Copy", "Copiar", "Copia")} copiedLabel={t("Copié", "Copied", "Copiado", "Copiato")} />
      </div>
      <p className="small mb-0">
        {t(
          `Exemple : « ${donationReferencePrefix} Awa Diop ». Cette mention identifie votre versement comme un don sur notre relevé. Sans elle, nous ne pouvons pas le distinguer d'un paiement : écrivez-nous alors avec la date et le montant pour qu'il soit enregistré comme don.`,
          `Example: “${donationReferencePrefix} Awa Diop”. This reference identifies your payment as a donation on our statement. Without it, we cannot tell it apart from a payment: in that case, write to us with the date and amount so that it is recorded as a donation.`, `Ejemplo: «${donationReferencePrefix} Awa Diop». Esta mención identifica su ingreso como una donación en nuestro extracto. Sin ella, no podemos distinguirlo de un pago: en ese caso, escríbanos indicando la fecha y el importe para que se registre como donación.`, `Esempio: «${donationReferencePrefix} Awa Diop». Questa dicitura identifica il tuo versamento come donazione sul nostro estratto conto. Senza di essa non possiamo distinguerlo da un pagamento: in tal caso scrivici indicando la data e l'importo, così verrà registrato come donazione.`,
        )}
      </p>
    </div>
  );
}
