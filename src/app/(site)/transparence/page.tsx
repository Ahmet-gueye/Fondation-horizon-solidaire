import Link from "next/link";
import { Icon } from "@/components/Icon";
import { Notice, ToComplete } from "@/components/Markers";
import { DonateBand, PageHero, SectionHead } from "@/components/ui";
import { documentCategories, documents, transparencyUpdatedAt } from "@/content/rapports";
import { i18n } from "@/i18n/server";
import { campaignLines } from "@/lib/dons/report";
import { listDons } from "@/lib/dons/repo";
import { listPublicFiches } from "@/lib/fiches/repo";
import { formatDate, formatFCFA } from "@/lib/format";
import { pageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export async function generateMetadata() {
  const { locale, t } = await i18n();
  return pageMetadata({
    title: t("Transparence des dons", "Donation transparency", "Transparencia de las donaciones", "Trasparenza delle donazioni"),
    description: t(
      "Horizon Solidaire : montants collectés par campagne, objectifs, dépenses et bilans des dons reçus par 1782 Agro Business, suivis à part des ventes.",
      "Horizon Solidaire: amounts raised per campaign, goals, spending and reports on donations received by 1782 Agro Business, tracked separately from sales.", "Horizon Solidaire: importes recaudados por campaña, objetivos, gastos y balances de las donaciones recibidas por 1782 Agro Business, con seguimiento separado de las ventas.", "Horizon Solidaire: importi raccolti per campagna, obiettivi, spese e bilanci delle donazioni ricevute da 1782 Agro Business, seguite separatamente dalle vendite.",
    ),
    path: "/transparence",
    locale,
  });
}

export default async function TransparencyPage() {
  const { locale, t } = await i18n();
  // Montants par campagne : dons VÉRIFIÉS du registre + objectifs et dépenses validés. Aucun nom de donateur.
  let campaigns: ReturnType<typeof campaignLines> = [];
  try {
    campaigns = campaignLines(await listDons(), await listPublicFiches());
  } catch {
    campaigns = [];
  }
  const journey = [
    {
      title: t("Réception du don", "Receiving the donation", "Recepción de la donación", "Ricevimento della donazione"),
      text:
        t(
          "Les dons se font par virement (ou par Wave et Orange Money dès que ces moyens sont ouverts) au bénéfice de 1782 Agro Business, depuis la page « Faire un don ». Un don n'est enregistré comme reçu qu'une fois le versement constaté sur le relevé.",
          "Donations are made by bank transfer (or by Wave and Orange Money once these are open) to 1782 Agro Business, from the “Donate” page. A donation is only recorded as received once the payment appears on the statement.", "Las donaciones se realizan por transferencia (o por Wave y Orange Money en cuanto estas opciones estén disponibles) a favor de 1782 Agro Business, desde la página «Hacer una donación». Una donación solo se registra como recibida una vez que el ingreso consta en el extracto.", "Le donazioni si effettuano tramite bonifico (o con Wave e Orange Money non appena saranno disponibili) a favore di 1782 Agro Business, dalla pagina «Fai una donazione». Una donazione è registrata come ricevuta solo quando il versamento risulta sull'estratto conto.",
        ),
    },
    {
      title: t("Enregistrement à part des ventes", "Recorded separately from sales", "Registro separado de las ventas", "Registrazione separata dalle vendite"),
      text: t(
        "Le compte bancaire est celui de l'entreprise, mais chaque don est inscrit dans un registre des dons distinct, avec sa référence unique et le justificatif du virement. Il n'est jamais compté comme une vente. Il est affecté à l'action ou à la campagne choisie, ou aux besoins prioritaires d'Horizon Solidaire.",
        "The bank account is the business account, but each donation is entered in a separate donation register, with its unique reference and the transfer record. It is never counted as a sale. It is allocated to the chosen action or campaign, or to Horizon Solidaire's most pressing needs.", "La cuenta bancaria es la de la empresa, pero cada donación se inscribe en un registro de donaciones distinto, con su referencia única y el justificante de la transferencia. Nunca se contabiliza como venta. Se destina a la acción o campaña elegida, o a las necesidades prioritarias de Horizon Solidaire.", "Il conto bancario è quello dell'impresa, ma ogni donazione è iscritta in un registro delle donazioni distinto, con il suo riferimento univoco e la ricevuta del bonifico. Non viene mai conteggiata come vendita. È destinata all'azione o alla campagna scelta, oppure ai bisogni prioritari di Horizon Solidaire.",
      ),
    },
    {
      title: t("Décision et engagement", "Decision and commitment", "Decisión y compromiso", "Decisione e impegno"),
      text: t(
        "Les dons servent uniquement aux actions d'Horizon Solidaire, jamais à l'activité agricole ou commerciale. Les dépenses suivent le budget de l'action et sont justifiées par des pièces.",
        "Donations are used only for Horizon Solidaire actions, never for the farming or commercial business. Spending follows the action's budget and is backed by receipts.", "Las donaciones se destinan únicamente a las acciones de Horizon Solidaire, nunca a la actividad agrícola o comercial. Los gastos siguen el presupuesto de la acción y se justifican con comprobantes.", "Le donazioni servono unicamente alle azioni di Horizon Solidaire, mai all'attività agricola o commerciale. Le spese seguono il budget dell'azione e sono giustificate da documenti.",
      ),
    },
    {
      title: t("Mise en œuvre sur le terrain", "Work on the ground", "Ejecución sobre el terreno", "Attuazione sul campo"),
      text: t(
        "Les actions sont menées avec les personnes concernées et les relais locaux, avec un suivi des étapes.",
        "Actions are carried out with the people concerned and local contacts, with each step monitored.", "Las acciones se llevan a cabo con las personas afectadas y los colaboradores locales, con un seguimiento de cada etapa.", "Le azioni sono svolte con le persone interessate e i referenti locali, con un monitoraggio delle varie fasi.",
      ),
    },
    {
      title: t("Compte rendu public", "Public reporting", "Informe público", "Resoconto pubblico"),
      text: t(
        "Les montants reçus, les dépenses et les résultats sont publiés sur les fiches des actions et dans les bilans ci-dessous, une fois vérifiés, avec leur date de mise à jour.",
        "Amounts received, spending and results are published on the action pages and in the reports below, once checked, with the date they were updated.", "Los importes recibidos, los gastos y los resultados se publican en las fichas de las acciones y en los balances que figuran más abajo, una vez verificados, con su fecha de actualización.", "Gli importi ricevuti, le spese e i risultati sono pubblicati nelle schede delle azioni e nei bilanci qui sotto, una volta verificati, con la data di aggiornamento.",
      ),
    },
  ];

  return (
    <>
      <PageHero
        title={t("Transparence des dons", "Donation transparency", "Transparencia de las donaciones", "Trasparenza delle donazioni")}
        eyebrow="Horizon Solidaire"
        lead={t(
          "Les dons financent uniquement les actions d'Horizon Solidaire et sont suivis à part des ventes. Voici comment chaque don est suivi, et où consulter les bilans.",
          "Donations fund only Horizon Solidaire actions and are tracked separately from sales. Here is how each donation is tracked, and where to find the reports.", "Las donaciones financian únicamente las acciones de Horizon Solidaire y se siguen aparte de las ventas. Así se hace el seguimiento de cada donación y aquí puede consultar los balances.", "Le donazioni finanziano unicamente le azioni di Horizon Solidaire e sono seguite separatamente dalle vendite. Ecco come viene seguita ogni donazione e dove consultare i bilanci.",
        )}
        crumbs={[{ href: "/horizon-solidaire", label: "Horizon Solidaire" }, { label: t("Transparence", "Transparency", "Transparencia", "Trasparenza") }]}
      >
        <p className="small muted mt-2">
          {t("Dernière mise à jour de cette page :", "This page was last updated:", "Última actualización de esta página:", "Ultimo aggiornamento di questa pagina:")}{" "}
          {transparencyUpdatedAt ? <time dateTime={transparencyUpdatedAt}>{formatDate(transparencyUpdatedAt, locale)}</time> : <ToComplete label={t("date à renseigner", "date to be added", "fecha pendiente", "data da indicare")} />}
        </p>
      </PageHero>

      <section className="section" aria-labelledby="parcours">
        <div className="container container-narrow">
          <SectionHead eyebrow={t("Le parcours d'un don", "The journey of a donation", "El recorrido de una donación", "Il percorso di una donazione")} title={t("De votre don à son utilisation", "From your donation to how it is used", "De su donación a su uso", "Dalla tua donazione al suo utilizzo")} id="parcours" />
          <ol className="steps reveal">
            {journey.map((s) => (
              <li key={s.title}><h3>{s.title}</h3><p>{s.text}</p></li>
            ))}
          </ol>
          <p className="small muted mt-3">
            {t(
              "Processus présenté à titre de cadre ; ses modalités précises seront détaillées dans les conditions de don.",
              "This process is presented as a framework; its exact terms will be set out in the donation terms.", "Proceso presentado a modo de marco; sus modalidades precisas se detallarán en las condiciones de donación.", "Processo presentato a titolo di quadro generale; le modalità precise saranno descritte nelle condizioni di donazione.",
            )}
          </p>
        </div>
      </section>

      <section className="section section-warm" aria-labelledby="campagnes">
        <div className="container">
          <SectionHead
            eyebrow={t("Campagnes", "Campaigns", "Campañas", "Campagne")}
            title={t("Montants collectés par campagne", "Amounts raised per campaign", "Importes recaudados por campaña", "Importi raccolti per campagna")}
            id="campagnes"
            lead={t(
              "Les montants reçus sont ceux du registre des dons, une fois le versement vérifié. Objectifs et dépenses n'apparaissent qu'une fois validés.",
              "Amounts received come from the donation register, once the payment has been checked. Goals and spending only appear once approved.", "Los importes recibidos son los del registro de donaciones, una vez verificado el ingreso. Los objetivos y gastos solo aparecen una vez validados.", "Gli importi ricevuti sono quelli del registro delle donazioni, una volta verificato il versamento. Obiettivi e spese compaiono solo una volta convalidati.",
            )}
          />
          {campaigns.length > 0 ? (
            <div className="admin-table-wrap reveal">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th scope="col">{t("Campagne", "Campaign", "Campaña", "Campagna")}</th>
                    <th scope="col">{t("Objectif", "Goal", "Objetivo", "Obiettivo")}</th>
                    <th scope="col">{t("Dons reçus (vérifiés)", "Donations received (checked)", "Donaciones recibidas (verificadas)", "Donazioni ricevute (verificate)")}</th>
                    <th scope="col">{t("Dépenses", "Spending", "Gastos", "Spese")}</th>
                  </tr>
                </thead>
                <tbody>
                  {campaigns.map((c) => (
                    <tr key={c.slug}>
                      <td><Link href={`/activites/${c.slug}`}>{c.title}</Link></td>
                      <td>{c.goal !== null ? formatFCFA(c.goal, locale) : <span className="muted">{t("non communiqué", "not given", "no comunicado", "non comunicato")}</span>}</td>
                      <td>{formatFCFA(c.received, locale)} <span className="small muted">({c.count} {t(c.count > 1 ? "dons" : "don", c.count > 1 ? "donations" : "donation", c.count > 1 ? "donaciones" : "donación", c.count > 1 ? "donazioni" : "donazione")})</span></td>
                      <td>{c.spent !== null ? formatFCFA(c.spent, locale) : <span className="muted">{t("non communiqué", "not given", "no comunicado", "non comunicato")}</span>}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="muted">{t("Aucune campagne publiée pour le moment. Les montants apparaîtront ici dès le lancement de la première campagne.", "No campaign published yet. Amounts will appear here once the first campaign is launched.", "Por el momento no se ha publicado ninguna campaña. Los importes aparecerán aquí en cuanto se lance la primera campaña.", "Nessuna campagna pubblicata per il momento. Gli importi compariranno qui non appena sarà avviata la prima campagna.")}</p>
          )}
        </div>
      </section>

      <section className="section" aria-labelledby="documents">
        <div className="container">
          <SectionHead
            eyebrow={t("Documents", "Documents", "Documentos", "Documenti")}
            title={t("Bilans des dons et des actions", "Donation and action reports", "Balances de las donaciones y de las acciones", "Bilanci delle donazioni e delle azioni")}
            id="documents"
            lead={t("Seuls des documents réels et vérifiés sont publiés ici. Ils portent sur les dons et les actions solidaires, pas sur les comptes de l'activité commerciale.", "Only real, checked documents are published here. They cover donations and solidarity actions, not the accounts of the commercial business.", "Aquí solo se publican documentos reales y verificados. Se refieren a las donaciones y a las acciones solidarias, no a las cuentas de la actividad comercial.", "Qui sono pubblicati solo documenti reali e verificati. Riguardano le donazioni e le azioni solidali, non i conti dell'attività commerciale.")}
          />
          <div className="grid grid-2">
            {documentCategories.map((cat) => {
              const docs = documents.filter((d) => d.category === cat.name).sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
              return (
                <div key={cat.name} className="card reveal">
                  <div className="row-wrap"><div className="icon-tile accent-blue"><Icon name="doc" /></div><h3>{cat.label[locale]}</h3></div>
                  <p>{cat.description[locale]}</p>
                  {docs.length > 0 ? (
                    <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                      {docs.map((d) => (
                        <li key={d.file} style={{ borderTop: "1px solid var(--line)", paddingTop: 10 }}>
                          <a href={d.file} download>{d.title}</a>{d.sizeLabel ? <span className="small muted"> ({d.sizeLabel})</span> : null}
                          <div className="small muted">
                            {t("Publié le", "Published on", "Publicado el", "Pubblicato il")} {formatDate(d.publishedAt, locale)}
                            {d.updatedAt ? ` · ${t("mis à jour le", "updated on", "actualizado el", "aggiornato il")} ${formatDate(d.updatedAt, locale)}` : ""}
                          </div>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="muted small">{t("Aucun document publié pour le moment.", "No documents published yet.", "Por el momento no se ha publicado ningún documento.", "Nessun documento pubblicato per il momento.")}</p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section section-warm" aria-labelledby="fiscalite">
        <div className="container container-narrow stack">
          <h2 id="fiscalite">{t("Reçus et fiscalité", "Receipts and tax", "Recibos y fiscalidad", "Ricevute e fiscalità")}</h2>
          <Notice tone="warn" title={t("Pas de reçu fiscal", "No tax receipt", "Sin recibo fiscal", "Nessuna ricevuta fiscale")}>
            <p>
              {t(
                "Horizon Solidaire est une initiative de l'entreprise individuelle 1782 Agro Business, ni une association ni une fondation enregistrée : les dons ne donnent droit à aucun reçu fiscal ni avantage fiscal. Sur demande, une simple attestation de réception du don peut vous être remise.",
                "Horizon Solidaire is an initiative of the sole proprietorship 1782 Agro Business, not an association or a registered foundation: donations do not entitle you to a tax receipt or any tax benefit. On request, you can receive a simple confirmation that your donation was received.", "Horizon Solidaire es una iniciativa de la empresa individual 1782 Agro Business y no es ni una asociación ni una fundación registrada: las donaciones no dan derecho a ningún recibo fiscal ni ventaja fiscal. Previa solicitud, se le puede entregar un simple certificado de recepción de la donación.", "Horizon Solidaire è un'iniziativa dell'impresa individuale 1782 Agro Business e non è né un'associazione né una fondazione registrata: le donazioni non danno diritto ad alcuna ricevuta fiscale né ad alcun beneficio fiscale. Su richiesta può esserti rilasciata una semplice attestazione di ricevimento della donazione.",
              )}
            </p>
          </Notice>
          <p>
            {t(
              "Vous souhaitez consulter un document en particulier ou poser une question sur l'utilisation des fonds ?",
              "Would you like to see a specific document or ask a question about how funds are used?", "¿Desea consultar un documento en particular o hacer una pregunta sobre el uso de los fondos?", "Vuoi consultare un documento in particolare o fare una domanda sull'utilizzo dei fondi?",
            )}{" "}
            <Link href="/contact">{t("Contactez-nous", "Contact us", "Contáctenos", "Contattaci")}</Link>.
          </p>
        </div>
      </section>

      <section className="section-tight"><div className="container"><DonateBand /></div></section>
    </>
  );
}
