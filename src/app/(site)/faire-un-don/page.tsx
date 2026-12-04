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
  const bankPlace = [intl.branch, t("Sénégal", "Senegal", "Senegal", "Senegal")].filter(Boolean).join(", ");
  const swift = [
    { label: t("Bénéficiaire", "Beneficiary", "Beneficiario", "Beneficiario"), value: intl.holder, mono: false },
    { label: "IBAN", value: intl.iban, mono: true, copyValue: intl.iban?.replace(/\s/g, "") },
    { label: t("Code BIC / SWIFT", "BIC / SWIFT code", "Código BIC / SWIFT", "Codice BIC / SWIFT"), value: intl.bic, mono: true },
    { label: t("Banque", "Bank", "Banco", "Banca"), value: intl.bank, mono: false },
    { label: t("Ville et pays de la banque", "Bank city and country", "Ciudad y país del banco", "Città e paese della banca"), value: bankPlace, mono: false },
    { label: t("Devise", "Currency", "Moneda", "Valuta"), value: internationalTransfer.currency === "USD" ? usd : internationalTransfer.currency, mono: false, copyValue: internationalTransfer.currency },
  ]
    .filter((r) => Boolean(r.value))
    .map((r) => ({ label: r.label, value: r.value as string, mono: r.mono, copyValue: (r.copyValue ?? r.value) as string }));
  const reference = `${donationReferencePrefix} ${t("+ votre nom", "+ your name", "+ su nombre", "+ il tuo nome")}`;
  const sep = locale === "fr" ? " : " : ": ";
  const copyAll = [...swift.map((r) => `${r.label}${sep}${r.copyValue}`), `${t("Motif", "Reference", "Concepto", "Causale")}${sep}${reference}`].join("\n");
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
            {swiftReady ? (
              <section className="summary" id="depuis-letranger" aria-labelledby="virement-international-titre">
                {/* Ancienne ancre, gardée pour les liens déjà partagés. */}
                <span id="virement-international" aria-hidden="true" />
                <h2 id="virement-international-titre" style={{ fontSize: "1.2rem" }}>{t("Donner depuis l'étranger", "Giving from abroad", "Donar desde el extranjero", "Donare dall'estero")}</h2>
                <p className="small">
                  {t(
                    "C'est un virement bancaire ordinaire vers l'étranger, en dollars (USD), à faire en 3 étapes. Le code BIC (aussi appelé SWIFT) est simplement l'identifiant de notre banque : votre banque vous le demandera avec l'IBAN.",
                    "It is an ordinary bank transfer abroad, in US dollars (USD), done in 3 steps. The BIC code (also called SWIFT) is simply our bank's identifier: your bank will ask for it along with the IBAN.",
                    "Es una transferencia bancaria normal al extranjero, en dólares (USD), en 3 pasos. El código BIC (también llamado SWIFT) es simplemente el identificador de nuestro banco: su banco se lo pedirá junto con el IBAN.",
                    "È un normale bonifico bancario verso l'estero, in dollari (USD), da fare in 3 passaggi. Il codice BIC (detto anche SWIFT) è semplicemente l'identificativo della nostra banca: la tua banca te lo chiederà insieme all'IBAN.",
                  )}
                </p>
                <ol className="steps transfer-steps">
                  <li>
                    <h3>{t("Ouvrez votre banque", "Open your bank", "Abra su banco", "Apri la tua banca")}</h3>
                    <p>{t(
                      "Dans l'application ou le site de votre banque (ou en agence), choisissez « Virement international » ou « Virement vers l'étranger ».",
                      "In your bank's app or website (or at a branch), choose “International transfer” or “Transfer abroad”.",
                      "En la aplicación o la web de su banco (o en una oficina), elija «Transferencia internacional» o «Transferencia al extranjero».",
                      "Nell'app o sul sito della tua banca (o in filiale), scegli «Bonifico internazionale» o «Bonifico verso l'estero».",
                    )}</p>
                  </li>
                  <li>
                    <h3>{t("Copiez nos coordonnées", "Copy our details", "Copie nuestros datos", "Copia i nostri dati")}</h3>
                    <p>{t(
                      "Touchez « Copier » à côté de chaque information et collez-la dans le champ correspondant, ou utilisez « Tout copier ».",
                      "Tap “Copy” next to each item and paste it into the matching field, or use “Copy all”.",
                      "Pulse «Copiar» junto a cada dato y péguelo en el campo correspondiente, o use «Copiar todo».",
                      "Tocca «Copia» accanto a ogni dato e incollalo nel campo corrispondente, oppure usa «Copia tutto».",
                    )}</p>
                    <dl className="info-list mt-2">
                      {swift.map((r) => (
                        <div key={r.label}>
                          <dt>{r.label}</dt>
                          <dd className="row-wrap" style={{ justifyContent: "space-between" }}>
                            <span style={{ fontFamily: r.mono ? "ui-monospace, monospace" : undefined, overflowWrap: "anywhere", fontWeight: 700 }}>{r.value}</span>
                            <CopyButton value={r.copyValue} label={t("Copier", "Copy", "Copiar", "Copia")} copiedLabel={t("Copié", "Copied", "Copiado", "Copiato")} />
                          </dd>
                        </div>
                      ))}
                    </dl>
                    <div className="mt-2">
                      <CopyButton className="btn btn-sm" value={copyAll} label={t("Tout copier", "Copy all", "Copiar todo", "Copia tutto")} copiedLabel={t("Tout est copié", "All copied", "Todo copiado", "Tutto copiato")} />
                    </div>
                  </li>
                  <li>
                    <h3>{t("Envoyez en dollars avec le motif", "Send in dollars with the reference", "Envíe en dólares con el concepto", "Invia in dollari con la causale")}</h3>
                    <p>{t(
                      "Choisissez la devise USD, indiquez le montant de votre choix, écrivez le motif ci-dessous, puis validez.",
                      "Choose USD as the currency, enter the amount of your choice, type the reference below, then confirm.",
                      "Elija la moneda USD, indique el importe que desee, escriba el concepto indicado abajo y confirme.",
                      "Scegli la valuta USD, indica l'importo che preferisci, scrivi la causale qui sotto e conferma.",
                    )}</p>
                    <DonationReference t={t} />
                  </li>
                </ol>
                <details className="transfer-help mt-2">
                  <summary>{t("Votre banque vous pose une autre question ?", "Is your bank asking something else?", "¿Su banco le pide otro dato?", "La tua banca ti chiede altro?")}</summary>
                  <ul className="small">
                    <li>{t(
                      "Qui paie les frais ? Choisissez « frais partagés » (SHA), l'option habituelle.",
                      "Who pays the fees? Choose “shared fees” (SHA), the usual option.",
                      "¿Quién paga las comisiones? Elija «gastos compartidos» (SHA), la opción habitual.",
                      "Chi paga le commissioni? Scegli «spese condivise» (SHA), l'opzione abituale.",
                    )}</li>
                    <li>{t(
                      "Banque intermédiaire : laissez ce champ vide, sauf si votre banque l'exige. Dans ce cas, écrivez-nous.",
                      "Intermediary bank: leave this field empty unless your bank requires it. If so, write to us.",
                      "Banco intermediario: deje este campo vacío, salvo que su banco lo exija. En ese caso, escríbanos.",
                      "Banca intermediaria: lascia vuoto questo campo, a meno che la tua banca non lo richieda. In quel caso, scrivici.",
                    )}</li>
                    <li>{t("Délai : en général 1 à 5 jours ouvrés avant que le don arrive sur le compte.", "Timing: usually 1 to 5 business days before the donation reaches the account.", "Plazo: por lo general, de 1 a 5 días hábiles hasta que la donación llega a la cuenta.", "Tempi: in genere da 1 a 5 giorni lavorativi prima che la donazione arrivi sul conto.")}</li>
                    <li>
                      {usdAccount
                        ? t(
                            "Frais : votre banque et les banques intermédiaires peuvent prélever des frais. Le don est reçu en dollars sur notre compte en USD.",
                            "Fees: your bank and intermediary banks may charge fees. The donation is received in dollars on our USD account.", "Comisiones: su banco y los bancos intermediarios pueden cobrar comisiones. La donación se recibe en dólares en nuestra cuenta en USD.", "Commissioni: la tua banca e le banche intermediarie possono applicare delle commissioni. La donazione viene ricevuta in dollari sul nostro conto in USD.",
                          )
                        : t(
                            "Frais : votre banque et les banques intermédiaires peuvent prélever des frais. Le compte étant tenu en francs CFA (XOF), notre banque convertit les dollars reçus.",
                            "Fees: your bank and intermediary banks may charge fees. As the account is held in CFA francs (XOF), our bank converts the dollars received.", "Comisiones: su banco y los bancos intermediarios pueden cobrar comisiones. Como la cuenta está en francos CFA (XOF), nuestro banco convierte los dólares recibidos.", "Commissioni: la tua banca e le banche intermediarie possono applicare delle commissioni. Poiché il conto è in franchi CFA (XOF), la nostra banca converte i dollari ricevuti.",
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
                </details>
                <p className="small mt-2 mb-0">
                  {t("Besoin d'aide ? Écrivez-nous ou appelez-nous, nous vous guidons pas à pas.", "Need help? Write to us or call us, we will guide you step by step.", "¿Necesita ayuda? Escríbanos o llámenos, le guiamos paso a paso.", "Hai bisogno di aiuto? Scrivici o chiamaci, ti guidiamo passo dopo passo.")}
                  {phone ? <> <a href={`tel:${phone.replace(/\s/g, "")}`}>{phone}</a></> : null}
                </p>
              </section>
            ) : null}
            {ready ? (
              <section className="summary" id="depuis-le-senegal" aria-labelledby="virement-titre">
                {/* Ancienne ancre, gardée pour les liens déjà partagés. */}
                <span id="virement" aria-hidden="true" />
                <h2 id="virement-titre" style={{ fontSize: "1.2rem" }}>{t("Donner depuis le Sénégal", "Giving from Senegal", "Donar desde Senegal", "Donare dal Senegal")}</h2>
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
