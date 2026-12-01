import Link from "next/link";
import { Icon } from "@/components/Icon";
import { Notice, ToComplete } from "@/components/Markers";
import { DonateBand, PageHero, SectionHead } from "@/components/ui";
import { documentCategories, documents, transparencyUpdatedAt } from "@/content/rapports";
import { i18n } from "@/i18n/server";
import { formatDate } from "@/lib/format";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata() {
  const { locale, t } = await i18n();
  return pageMetadata({
    title: t("Transparence des dons", "Donation transparency"),
    description: t(
      "Comment les dons faits à 1782 Agro Business pour ses actions solidaires sont reçus, enregistrés à part des ventes, utilisés et rendus publics.",
      "How donations made to 1782 Agro Business for its solidarity actions are received, recorded separately from sales, used and made public.",
    ),
    path: "/transparence",
    locale,
  });
}

export default async function TransparencyPage() {
  const { locale, t } = await i18n();
  const en = locale === "en";
  const journey = [
    {
      title: t("Réception du don", "Receiving the donation"),
      text:
        t(
          "Les dons se font par virement sur le compte bancaire indiqué sur la page « Actions solidaires ». Un don n'est enregistré comme reçu qu'une fois le virement constaté sur le relevé du compte.",
          "Donations are made by bank transfer to the bank account shown on the “Solidarity actions” page. A donation is only recorded as received once the transfer appears on the account statement.",
        ),
    },
    {
      title: t("Enregistrement à part des ventes", "Recorded separately from sales"),
      text: t(
        "Le compte bancaire est celui de l'entreprise, mais chaque don est inscrit dans un registre des dons distinct, avec sa référence unique et le justificatif du virement. Il n'est jamais compté comme une vente. Il est affecté à l'action ou à la campagne choisie, ou aux actions solidaires prioritaires.",
        "The bank account is the business account, but each donation is entered in a separate donation register, with its unique reference and the transfer record. It is never counted as a sale. It is allocated to the chosen action or campaign, or to the priority solidarity actions.",
      ),
    },
    {
      title: t("Décision et engagement", "Decision and commitment"),
      text: t(
        "Les dons servent uniquement aux actions solidaires, jamais à l'activité agricole ou commerciale. Les dépenses suivent le budget de l'action et sont justifiées par des pièces.",
        "Donations are used only for solidarity actions, never for the farming or commercial business. Spending follows the action's budget and is backed by receipts.",
      ),
    },
    {
      title: t("Mise en œuvre sur le terrain", "Work on the ground"),
      text: t(
        "Les actions sont menées avec les personnes concernées et les relais locaux, avec un suivi des étapes.",
        "Actions are carried out with the people concerned and local contacts, with each step monitored.",
      ),
    },
    {
      title: t("Compte rendu public", "Public reporting"),
      text: t(
        "Les montants reçus, les dépenses et les résultats sont publiés sur les fiches des actions et dans les bilans ci-dessous, une fois vérifiés, avec leur date de mise à jour.",
        "Amounts received, spending and results are published on the action pages and in the reports below, once checked, with the date they were updated.",
      ),
    },
  ];

  return (
    <>
      <PageHero
        title={t("Transparence des dons", "Donation transparency")}
        eyebrow={t("Actions solidaires", "Solidarity actions")}
        lead={t(
          "Les dons financent uniquement nos actions solidaires et sont suivis à part des ventes. Voici comment chaque don est suivi, et où consulter les bilans.",
          "Donations fund only our solidarity actions and are tracked separately from sales. Here is how each donation is tracked, and where to find the reports.",
        )}
        crumbs={[{ href: "/actions-solidaires", label: t("Actions solidaires", "Solidarity actions") }, { label: t("Transparence", "Transparency") }]}
      >
        <p className="small muted mt-2">
          {t("Dernière mise à jour de cette page :", "This page was last updated:")}{" "}
          {transparencyUpdatedAt ? <time dateTime={transparencyUpdatedAt}>{formatDate(transparencyUpdatedAt, locale)}</time> : <ToComplete label={t("date à renseigner", "date to be added")} />}
        </p>
      </PageHero>

      <section className="section" aria-labelledby="parcours">
        <div className="container container-narrow">
          <SectionHead eyebrow={t("Le parcours d'un don", "The journey of a donation")} title={t("De votre don à son utilisation", "From your donation to how it is used")} id="parcours" />
          <ol className="steps reveal">
            {journey.map((s) => (
              <li key={s.title}><h3>{s.title}</h3><p>{s.text}</p></li>
            ))}
          </ol>
          <p className="small muted mt-3">
            {t(
              "Processus présenté à titre de cadre ; ses modalités précises seront détaillées dans les conditions de don.",
              "This process is presented as a framework; its exact terms will be set out in the donation terms.",
            )}
          </p>
        </div>
      </section>

      <section className="section section-warm" aria-labelledby="documents">
        <div className="container">
          <SectionHead
            eyebrow={t("Documents", "Documents")}
            title={t("Bilans des dons et des actions", "Donation and action reports")}
            id="documents"
            lead={t("Seuls des documents réels et vérifiés sont publiés ici. Ils portent sur les dons et les actions solidaires, pas sur les comptes de l'activité commerciale.", "Only real, checked documents are published here. They cover donations and solidarity actions, not the accounts of the commercial business.")}
          />
          <div className="grid grid-2">
            {documentCategories.map((cat) => {
              const docs = documents.filter((d) => d.category === cat.name).sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
              return (
                <div key={cat.name} className="card reveal">
                  <div className="row-wrap"><div className="icon-tile accent-blue"><Icon name="doc" /></div><h3>{en ? cat.nameEn : cat.name}</h3></div>
                  <p>{en ? cat.descriptionEn : cat.description}</p>
                  {docs.length > 0 ? (
                    <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                      {docs.map((d) => (
                        <li key={d.file} style={{ borderTop: "1px solid var(--line)", paddingTop: 10 }}>
                          <a href={d.file} download>{d.title}</a>{d.sizeLabel ? <span className="small muted"> ({d.sizeLabel})</span> : null}
                          <div className="small muted">
                            {t("Publié le", "Published on")} {formatDate(d.publishedAt, locale)}
                            {d.updatedAt ? ` · ${t("mis à jour le", "updated on")} ${formatDate(d.updatedAt, locale)}` : ""}
                          </div>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="muted small">{t("Aucun document publié pour le moment.", "No documents published yet.")}</p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="fiscalite">
        <div className="container container-narrow stack">
          <h2 id="fiscalite">{t("Reçus et fiscalité", "Receipts and tax")}</h2>
          <Notice tone="warn" title={t("Pas de reçu fiscal", "No tax receipt")}>
            <p>
              {t(
                "1782 Agro Business est une entreprise individuelle, ni une association ni une fondation : les dons ne donnent droit à aucun reçu fiscal ni avantage fiscal. Sur demande, une simple attestation de réception du don peut vous être remise.",
                "1782 Agro Business is a sole proprietorship, not an association or a foundation: donations do not entitle you to a tax receipt or any tax benefit. On request, you can receive a simple confirmation that your donation was received.",
              )}
            </p>
          </Notice>
          <p>
            {t(
              "Vous souhaitez consulter un document en particulier ou poser une question sur l'utilisation des fonds ?",
              "Would you like to see a specific document or ask a question about how funds are used?",
            )}{" "}
            <Link href="/contact">{t("Contactez-nous", "Contact us")}</Link>.
          </p>
        </div>
      </section>

      <section className="section-tight"><div className="container"><DonateBand /></div></section>
    </>
  );
}
