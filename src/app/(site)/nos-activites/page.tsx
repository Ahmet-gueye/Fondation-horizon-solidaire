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
    title: t("Nos activités", "What we do"),
    description: t(
      "Cultures, culture maraîchère, élevage et vente de bétail : les activités agricoles de 1782 Agro Business au Sénégal.",
      "Crops, market gardening, livestock farming and sales: the farming activities of 1782 Agro Business in Senegal.",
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
    { icon: "handshake", title: t("Partenariats commerciaux", "Business partnerships"), text: t("Approvisionnement, distribution, transformation : travaillons ensemble sur les produits de l'exploitation.", "Supply, distribution, processing: let's work together on the farm's produce.") },
    { icon: "developpement", title: t("Investissements", "Investments"), text: t("Vous souhaitez accompagner le développement d'une activité agricole ou d'élevage ? Parlons-en.", "Would you like to support the growth of a farming or livestock activity? Let's talk.") },
    { icon: "heart", title: t("Soutien à Horizon Solidaire", "Supporting Horizon Solidaire"), text: t("Entreprises et organisations peuvent aussi soutenir les actions sociales du programme.", "Businesses and organisations can also support the programme's social actions.") },
  ];
  return (
    <>
      <PageHero
        title={t("Nos activités", "What we do")}
        eyebrow={t("L'exploitation", "The farm")}
        lead={t(
          "1782 Agro Business travaille la terre et élève du bétail. Découvrez chaque activité et contactez-nous pour connaître les produits et animaux disponibles.",
          "1782 Agro Business farms the land and raises livestock. Discover each activity and contact us to find out which produce and animals are available.",
        )}
        crumbs={[{ label: t("Nos activités", "What we do") }]}
      />
      <section className="section">
        <div className="container">
          <div className="grid grid-2">
            {activities.map((p) => (
              <ProgrammeCard key={p.slug} programme={p} />
            ))}
          </div>
        </div>
      </section>
      <section className="section section-warm" aria-labelledby="projets">
        <div className="container">
          <SectionHead
            eyebrow={t("Projets et investissements", "Projects and investments")}
            title={t("Nos projets en cours", "Our current projects")}
            id="projets"
          />
          {projects.length > 0 ? (
            <div className="grid grid-3">{projects.map((f) => <FicheCard key={f.id} fiche={f} />)}</div>
          ) : (
            <p className="muted center">{t("Les projets et investissements de l'entreprise seront présentés ici dès leur publication.", "The business's projects and investments will be presented here once published.")}</p>
          )}
        </div>
      </section>
      <section className="section" aria-labelledby="opportunites">
        <div className="container">
          <SectionHead eyebrow={t("Opportunités", "Opportunities")} title={t("Opportunités de partenariat", "Partnership opportunities")} id="opportunites" />
          <div className="grid grid-3">
            {opportunities.map((o) => (
              <div key={o.title} className="card reveal">
                <div className="icon-tile accent-green"><Icon name={o.icon} /></div>
                <h3>{o.title}</h3>
                <p>{o.text}</p>
              </div>
            ))}
          </div>
          <p className="center mt-3"><Link href="/partenaires#demande" className="btn"><Icon name="handshake" />{t("Proposer un partenariat", "Propose a partnership")}</Link></p>
        </div>
      </section>
      <section className="section-tight">
        <div className="container">
          <div className="cta-band reveal">
            <div>
              <h2>{t("Un besoin, une commande ?", "Looking to buy?")}</h2>
              <p>{t("Récoltes, légumes ou bétail : dites-nous ce que vous cherchez, nous vous répondons avec les disponibilités et les prix.", "Harvests, vegetables or livestock: tell us what you are looking for and we will reply with availability and prices.")}</p>
            </div>
            <div className="cta-actions">
              <Link href="/contact?type=commande" className="btn btn-sun"><Icon name="mail" />{t("Demander un prix", "Ask for a price")}</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
