import Image from "next/image";
import Link from "next/link";
import { FicheCard } from "@/components/fiches";
import { Icon } from "@/components/Icon";
import { EmptyState, Notice } from "@/components/Markers";
import { DonateBand, PageHero, ProgrammeCard, SectionHead } from "@/components/ui";
import { programmeTagline, site } from "@/config/site";
import { getSolidarityDomains, isSolidarityDomain } from "@/content/programmes";
import { i18n } from "@/i18n/server";
import { listPublicFiches } from "@/lib/fiches/repo";
import { timing } from "@/lib/fiches/model";
import { pageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export async function generateMetadata() {
  const { locale, t } = await i18n();
  return pageMetadata({
    title: t("Horizon Solidaire, nos actions sociales", "Horizon Solidaire, our social actions", "Horizon Solidaire, nuestras acciones sociales", "Horizon Solidaire, le nostre azioni sociali"),
    description: t(
      "Horizon Solidaire, le programme d'actions sociales de 1782 Agro Business au Sénégal : domaines d'intervention, campagnes en cours, objectifs et résultats.",
      "Horizon Solidaire, the social action programme of 1782 Agro Business in Senegal: areas of action, current campaigns, goals and results.", "Horizon Solidaire, el programa de acción social de 1782 Agro Business en Senegal: ámbitos de intervención, campañas en curso, objetivos y resultados.", "Horizon Solidaire, il programma di azioni sociali di 1782 Agro Business in Senegal: ambiti di intervento, campagne in corso, obiettivi e risultati.",
    ),
    path: "/horizon-solidaire",
    locale,
  });
}

/** Vitrine du programme social Horizon Solidaire (initiative de l'entreprise, pas une fondation enregistrée). */
export default async function HorizonSolidairePage() {
  const { locale, t } = await i18n();
  const domains = getSolidarityDomains(locale);
  const fiches = (await listPublicFiches()).filter((f) => isSolidarityDomain(f.domain) || f.type === "campagne");
  const current = fiches.filter((f) => f.type === "campagne" && timing(f) !== "passe");
  const done = fiches.filter((f) => !current.includes(f));

  return (
    <>
      <PageHero
        title={t("Nos actions sociales : Horizon Solidaire", "Our social actions: Horizon Solidaire", "Nuestras acciones sociales: Horizon Solidaire", "Le nostre azioni sociali: Horizon Solidaire")}
        eyebrow={programmeTagline(locale)}
        lead={t(
          "Horizon Solidaire est le programme d'actions sociales porté par 1782 Agro Business pour soutenir les populations vulnérables au Sénégal.",
          "Horizon Solidaire is the social action programme run by 1782 Agro Business to support vulnerable people in Senegal.", "Horizon Solidaire es el programa de acción social impulsado por 1782 Agro Business para apoyar a las poblaciones vulnerables de Senegal.", "Horizon Solidaire è il programma di azioni sociali promosso da 1782 Agro Business per sostenere le popolazioni vulnerabili del Senegal.",
        )}
        crumbs={[{ label: "Horizon Solidaire" }]}
      >
        <div className="hero-actions">
          <Link href="/faire-un-don" className="btn btn-sun"><Icon name="heart" />{t("Soutenir nos actions", "Support our actions", "Apoyar nuestras acciones", "Sostieni le nostre azioni")}</Link>
          <a href="#campagnes" className="btn btn-outline">{t("Campagnes en cours", "Current campaigns", "Campañas en curso", "Campagne in corso")}</a>
        </div>
      </PageHero>

      <section className="section" aria-labelledby="programme">
        <div className="container split">
          <div className="reveal">
            <p className="eyebrow">{t("Le programme", "The programme", "El programa", "Il programma")}</p>
            <h2 id="programme">{t("Une initiative sociale de 1782 Agro Business", "A social initiative of 1782 Agro Business", "Una iniciativa social de 1782 Agro Business", "Un'iniziativa sociale di 1782 Agro Business")}</h2>
            <p>
              {t(
                "Une entreprise peut aussi agir pour les personnes qui l'entourent. Avec Horizon Solidaire, 1782 Agro Business consacre du temps, des moyens et les dons reçus à des actions concrètes auprès des familles, des enfants et des communautés vulnérables.",
                "A business can also act for the people around it. Through Horizon Solidaire, 1782 Agro Business devotes time, resources and the donations it receives to practical actions for families, children and vulnerable communities.", "Una empresa también puede actuar por las personas que la rodean. Con Horizon Solidaire, 1782 Agro Business dedica tiempo, recursos y las donaciones recibidas a acciones concretas junto a las familias, los niños y las comunidades vulnerables.", "Anche un'impresa può agire per le persone che la circondano. Con Horizon Solidaire, 1782 Agro Business dedica tempo, risorse e le donazioni ricevute ad azioni concrete accanto alle famiglie, ai bambini e alle comunità vulnerabili.",
              )}
            </p>
            <Notice tone="info" title={t("À savoir", "Please note", "Conviene saber", "Da sapere")}>
              <p className="mb-0">
                {t(
                  "Horizon Solidaire n'est pas une fondation enregistrée : c'est une initiative de l'entreprise individuelle 1782 Agro Business, qui reçoit les contributions. Les dons ne donnent droit à aucun reçu fiscal.",
                  "Horizon Solidaire is not a registered foundation: it is an initiative of the sole proprietorship 1782 Agro Business, which receives the contributions. Donations do not entitle you to a tax receipt.", "Horizon Solidaire no es una fundación registrada: es una iniciativa de la empresa individual 1782 Agro Business, que recibe las contribuciones. Las donaciones no dan derecho a ningún recibo fiscal.", "Horizon Solidaire non è una fondazione registrata: è un'iniziativa dell'impresa individuale 1782 Agro Business, che riceve i contributi. Le donazioni non danno diritto ad alcuna ricevuta fiscale.",
                )}
              </p>
            </Notice>
          </div>
          <div className="center reveal">
            <Image src={site.programme.emblem.src} alt={t("Emblème d'Horizon Solidaire, tiré du logo officiel", "Horizon Solidaire emblem, taken from the official logo", "Emblema de Horizon Solidaire, extraído del logotipo oficial", "Emblema di Horizon Solidaire, tratto dal logo ufficiale")} width={220} height={220} className="emblem-round" />
          </div>
        </div>
      </section>

      <section className="section section-warm" aria-labelledby="domaines">
        <div className="container">
          <SectionHead
            eyebrow={t("Domaines d'intervention", "Areas of action", "Ámbitos de intervención", "Ambiti di intervento")}
            title={t(`${domains.length} domaines pour agir là où c'est utile`, `${domains.length} areas where help is needed`, `${domains.length} ámbitos para actuar donde hace falta`, `${domains.length} ambiti per agire dove serve`)}
            id="domaines"
          />
          <div className="grid grid-4">
            {domains.map((p) => <ProgrammeCard key={p.slug} programme={p} />)}
          </div>
        </div>
      </section>

      <section className="section" id="campagnes" aria-labelledby="campagnes-title">
        <div className="container">
          <SectionHead
            eyebrow={t("Campagnes", "Campaigns", "Campañas", "Campagne")}
            title={t("Campagnes en cours", "Current campaigns", "Campañas en curso", "Campagne in corso")}
            id="campagnes-title"
            lead={t("Chaque campagne indique son objectif de collecte et les montants déjà réunis, une fois vérifiés.", "Each campaign shows its fundraising goal and the amounts raised so far, once checked.", "Cada campaña indica su objetivo de recaudación y los importes ya reunidos, una vez verificados.", "Ogni campagna indica il suo obiettivo di raccolta e gli importi già raccolti, una volta verificati.")}
          />
          {current.length > 0 ? (
            <div className="grid grid-3">{current.map((f) => <FicheCard key={f.id} fiche={f} />)}</div>
          ) : (
            <EmptyState icon="heart" title={t("Aucune campagne en cours pour le moment", "No campaign under way at the moment", "Por el momento no hay ninguna campaña en curso", "Nessuna campagna in corso per il momento")}>
              <p>{t("Les campagnes apparaîtront ici dès leur lancement. Vous pouvez déjà soutenir le programme dans son ensemble.", "Campaigns will appear here as soon as they are launched. You can already support the programme as a whole.", "Las campañas aparecerán aquí en cuanto se lancen. Ya puede apoyar el programa en su conjunto.", "Le campagne compariranno qui non appena saranno avviate. Puoi già sostenere il programma nel suo insieme.")}</p>
              <Link href="/faire-un-don" className="btn btn-sun mt-2"><Icon name="heart" />{t("Faire un don", "Donate", "Hacer una donación", "Fai una donazione")}</Link>
            </EmptyState>
          )}
        </div>
      </section>

      {done.length > 0 ? (
        <section className="section section-warm" aria-labelledby="realisees">
          <div className="container">
            <SectionHead eyebrow={t("Résultats", "Results", "Resultados", "Risultati")} title={t("Actions menées", "Actions carried out", "Acciones realizadas", "Azioni svolte")} id="realisees" />
            <div className="grid grid-3">{done.map((f) => <FicheCard key={f.id} fiche={f} />)}</div>
          </div>
        </section>
      ) : null}

      <section className="section" aria-labelledby="suivi-title">
        <div className="container container-narrow">
          <SectionHead eyebrow={t("Transparence", "Transparency", "Transparencia", "Trasparenza")} title={t("Comment les dons sont suivis", "How donations are tracked", "Cómo se hace el seguimiento de las donaciones", "Come vengono seguite le donazioni")} id="suivi-title" />
          <ol className="steps reveal">
            <li><h3>{t("Réception", "Receipt", "Recepción", "Ricevimento")}</h3><p>{t("Un don n'est compté qu'une fois le versement constaté sur le compte de l'entreprise.", "A donation only counts once the payment appears in the business account.", "Una donación solo se contabiliza una vez que el ingreso consta en la cuenta de la empresa.", "Una donazione viene conteggiata solo quando il versamento risulta sul conto dell'impresa.")}</p></li>
            <li><h3>{t("Registre à part", "Separate register", "Registro aparte", "Registro separato")}</h3><p>{t("Chaque don reçoit une référence dans un registre tenu à part des ventes, avec son justificatif. Il n'est jamais effacé.", "Each donation gets a reference in a register kept apart from sales, with its supporting record. It is never deleted.", "Cada donación recibe una referencia en un registro llevado aparte de las ventas, con su justificante. Nunca se borra.", "Ogni donazione riceve un riferimento in un registro tenuto separato dalle vendite, con la relativa ricevuta. Non viene mai cancellata.")}</p></li>
            <li><h3>{t("Utilisation", "Use", "Uso", "Utilizzo")}</h3><p>{t("Les dons servent uniquement aux actions d'Horizon Solidaire : la campagne choisie, ou à défaut les besoins prioritaires.", "Donations are used only for Horizon Solidaire actions: the chosen campaign, or otherwise the most pressing needs.", "Las donaciones se destinan únicamente a las acciones de Horizon Solidaire: la campaña elegida o, en su defecto, las necesidades prioritarias.", "Le donazioni servono unicamente alle azioni di Horizon Solidaire: la campagna scelta o, in mancanza, i bisogni prioritari.")}</p></li>
            <li><h3>{t("Compte rendu", "Reporting", "Rendición de cuentas", "Resoconto")}</h3><p>{t("Les montants collectés, les dépenses et les résultats sont publiés sur la page Transparence.", "Amounts raised, spending and results are published on the Transparency page.", "Los importes recaudados, los gastos y los resultados se publican en la página Transparencia.", "Gli importi raccolti, le spese e i risultati sono pubblicati nella pagina Trasparenza.")}</p></li>
          </ol>
          <p className="center mt-3"><Link href="/transparence" className="link-arrow">{t("Voir la transparence financière", "See financial transparency", "Ver la transparencia financiera", "Vedi la trasparenza finanziaria")}</Link></p>
        </div>
      </section>

      <section className="section-tight"><div className="container"><DonateBand /></div></section>
    </>
  );
}
