import Link from "next/link";
import { Icon } from "@/components/Icon";
import { PageHero, ProgrammeCard, SectionHead } from "@/components/ui";
import { getBusinessActivities } from "@/content/programmes";
import { listPublicFiches } from "@/lib/fiches/repo";
import { FicheCard } from "@/components/fiches";
import { isSolidarityDomain } from "@/content/programmes";
import { i18n } from "@/i18n/server";
import { pageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export async function generateMetadata() {
  const { locale, t } = await i18n();
  return pageMetadata({
    title: t("Nos activités", "What we do", "Nuestras actividades", "Le nostre attività"),
    description: t(
      "Cultures, culture maraîchère, élevage et vente de bétail, exportation de produits halieutiques, bâtiment (maçonnerie, électricité, menuiserie, plomberie) : les activités de 1782 Agro Business au Sénégal.",
      "Crops, market gardening, livestock farming and sales, seafood exports, building work (masonry, electrical, carpentry, plumbing): the activities of 1782 Agro Business in Senegal.", "Cultivos, horticultura, ganadería y venta de ganado, exportación de productos pesqueros, construcción (albañilería, electricidad, carpintería, fontanería): las actividades de 1782 Agro Business en Senegal.", "Coltivazioni, orticoltura, allevamento e vendita di bestiame, esportazione di prodotti ittici, edilizia (muratura, impianti elettrici, falegnameria, idraulica): le attività di 1782 Agro Business in Senegal.",
    ),
    path: "/nos-activites",
    locale,
  });
}

export default async function ActivitiesPage() {
  const { locale, t } = await i18n();
  const activities = getBusinessActivities(locale);
  // Projets et investissements : fiches « projet » publiées hors domaines solidaires (gérées dans /admin).
  const projects = (await listPublicFiches()).filter((f) => f.type === "projet" && !isSolidarityDomain(f.domain));
  const opportunities = [
    { icon: "handshake", title: t("Partenariats commerciaux", "Business partnerships", "Colaboraciones comerciales", "Partnership commerciali"), text: t("Approvisionnement, distribution, transformation : travaillons ensemble sur les produits de l'exploitation.", "Supply, distribution, processing: let's work together on the farm's produce.", "Suministro, distribución, transformación: trabajemos juntos con los productos de la explotación.", "Approvvigionamento, distribuzione, trasformazione: lavoriamo insieme sui prodotti dell'azienda agricola.") },
    { icon: "developpement", title: t("Investissements", "Investments", "Inversiones", "Investimenti"), text: t("Vous souhaitez accompagner le développement d'une activité agricole, d'élevage ou du bâtiment ? Parlons-en.", "Would you like to support the growth of a farming, livestock or building activity? Let's talk.", "¿Desea acompañar el desarrollo de una actividad agrícola, ganadera o de construcción? Hablemos.", "Vuoi accompagnare lo sviluppo di un'attività agricola, di allevamento o edile? Parliamone.") },
    { icon: "heart", title: t("Soutien à Horizon Solidaire", "Supporting Horizon Solidaire", "Apoyo a Horizon Solidaire", "Sostegno a Horizon Solidaire"), text: t("Entreprises et organisations peuvent aussi soutenir les actions sociales du programme.", "Businesses and organisations can also support the programme's social actions.", "Las empresas y organizaciones también pueden apoyar las acciones sociales del programa.", "Anche imprese e organizzazioni possono sostenere le azioni sociali del programma.") },
  ];
  return (
    <>
      <PageHero
        title={t("Nos activités", "What we do", "Nuestras actividades", "Le nostre attività")}
        eyebrow={t("L'entreprise", "The company", "La empresa", "L'impresa")}
        lead={t(
          "1782 Agro Business travaille la terre, élève du bétail, exporte des produits halieutiques et réalise des travaux du bâtiment. Découvrez chaque activité et contactez-nous pour connaître les produits disponibles ou demander un devis.",
          "1782 Agro Business farms the land, raises livestock, exports seafood products and carries out building work. Discover each activity and contact us to find out what is available or to request a quote.", "1782 Agro Business trabaja la tierra, cría ganado, exporta productos pesqueros y realiza obras de construcción. Descubra cada actividad y contáctenos para conocer los productos disponibles o pedir un presupuesto.", "1782 Agro Business lavora la terra, alleva bestiame, esporta prodotti ittici e realizza lavori edili. Scopri ogni attività e contattaci per conoscere i prodotti disponibili o richiedere un preventivo.",
        )}
        crumbs={[{ label: t("Nos activités", "What we do", "Nuestras actividades", "Le nostre attività") }]}
      />
      <section className="section">
        <div className="container">
          <div className="grid grid-3">
            {activities.map((p) => (
              <ProgrammeCard key={p.slug} programme={p} />
            ))}
          </div>
        </div>
      </section>
      <section className="section section-warm" aria-labelledby="projets">
        <div className="container">
          <SectionHead
            eyebrow={t("Projets et investissements", "Projects and investments", "Proyectos e inversiones", "Progetti e investimenti")}
            title={t("Nos projets en cours", "Our current projects", "Nuestros proyectos en curso", "I nostri progetti in corso")}
            id="projets"
          />
          {projects.length > 0 ? (
            <div className="grid grid-3">{projects.map((f) => <FicheCard key={f.id} fiche={f} />)}</div>
          ) : (
            <p className="muted center">{t("Les projets et investissements de l'entreprise seront présentés ici dès leur publication.", "The business's projects and investments will be presented here once published.", "Los proyectos e inversiones de la empresa se presentarán aquí en cuanto se publiquen.", "I progetti e gli investimenti dell'impresa saranno presentati qui non appena pubblicati.")}</p>
          )}
        </div>
      </section>
      <section className="section" aria-labelledby="opportunites">
        <div className="container">
          <SectionHead eyebrow={t("Opportunités", "Opportunities", "Oportunidades", "Opportunità")} title={t("Opportunités de partenariat", "Partnership opportunities", "Oportunidades de colaboración", "Opportunità di partnership")} id="opportunites" />
          <div className="grid grid-3">
            {opportunities.map((o) => (
              <div key={o.title} className="card reveal">
                <div className="icon-tile accent-green"><Icon name={o.icon} /></div>
                <h3>{o.title}</h3>
                <p>{o.text}</p>
              </div>
            ))}
          </div>
          <p className="center mt-3"><Link href="/partenaires#demande" className="btn"><Icon name="handshake" />{t("Proposer un partenariat", "Propose a partnership", "Proponer una colaboración", "Proponi una partnership")}</Link></p>
        </div>
      </section>
      <section className="section-tight">
        <div className="container">
          <div className="cta-band reveal">
            <div>
              <h2>{t("Un besoin, une commande, un chantier ?", "An order or a building project?", "¿Una necesidad, un pedido, una obra?", "Un'esigenza, un ordine, un cantiere?")}</h2>
              <p>{t("Récoltes, légumes, bétail, produits halieutiques ou travaux du bâtiment : dites-nous ce que vous cherchez, nous vous répondons avec les disponibilités, les prix ou un devis.", "Harvests, vegetables, livestock, seafood or building work: tell us what you are looking for and we will reply with availability, prices or a quote.", "Cosechas, hortalizas, ganado, productos pesqueros u obras de construcción: díganos qué busca y le responderemos con la disponibilidad, los precios o un presupuesto.", "Raccolti, ortaggi, bestiame, prodotti ittici o lavori edili: dicci cosa cerchi, ti risponderemo con le disponibilità, i prezzi o un preventivo.")}</p>
            </div>
            <div className="cta-actions">
              <Link href="/contact?type=commande" className="btn btn-sun"><Icon name="mail" />{t("Demander un prix", "Ask for a price", "Pedir un precio", "Chiedi un prezzo")}</Link>
              <Link href="/contact?type=devis" className="btn btn-light"><Icon name="batiment" />{t("Demander un devis", "Request a quote", "Pedir un presupuesto", "Richiedi un preventivo")}</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
