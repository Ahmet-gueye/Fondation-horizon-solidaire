import { ContactForm } from "@/components/ContactForm";
import { Icon } from "@/components/Icon";
import { PageHero, SectionHead } from "@/components/ui";
import { i18n } from "@/i18n/server";
import { partnerCategories, partnerCategoriesByLocale, type PartnerCategory } from "@/lib/partenaires/model";
import { listPublicPartners } from "@/lib/partenaires/repo";
import { pageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export async function generateMetadata() {
  const { locale, t } = await i18n();
  return pageMetadata({
    title: t("Partenaires", "Partners", "Socios", "Partner"),
    description: t(
      "Partenaires financiers, entreprises sponsors, associations et institutions : devenez partenaire de 1782 Agro Business et d'Horizon Solidaire.",
      "Financial partners, sponsoring companies, associations and institutions: become a partner of 1782 Agro Business and Horizon Solidaire.", "Socios financieros, empresas patrocinadoras, asociaciones e instituciones: hágase socio de 1782 Agro Business y de Horizon Solidaire.", "Partner finanziari, imprese sponsor, associazioni e istituzioni: diventate partner di 1782 Agro Business e di Horizon Solidaire.",
    ),
    path: "/partenaires",
    locale,
  });
}

const icons: Record<PartnerCategory, string> = { financier: "shield", sponsor: "handshake", association: "users", institutionnel: "doc" };

/** Partenaires : seuls ceux qui ont donné leur accord écrit sont affichés (gérés dans l'administration). */
export default async function PartnersPage() {
  const { locale, t } = await i18n();
  const partners = await listPublicPartners();
  const cats = Object.keys(partnerCategories) as PartnerCategory[];

  return (
    <>
      <PageHero
        title={t("Nos partenaires", "Our partners", "Nuestros socios", "I nostri partner")}
        eyebrow={t("Travailler ensemble", "Working together", "Trabajar juntos", "Lavorare insieme")}
        lead={t(
          "Investisseurs, entreprises, associations, institutions : construisons ensemble des projets utiles au développement du Sénégal.",
          "Investors, companies, associations, institutions: let's build projects together that help Senegal develop.", "Inversores, empresas, asociaciones, instituciones: construyamos juntos proyectos útiles para el desarrollo de Senegal.", "Investitori, imprese, associazioni, istituzioni: costruiamo insieme progetti utili allo sviluppo del Senegal.",
        )}
        crumbs={[{ label: t("Partenaires", "Partners", "Socios", "Partner") }]}
      >
        <div className="hero-actions">
          <a href="#demande" className="btn btn-sun"><Icon name="handshake" />{t("Devenir partenaire", "Become a partner", "Hacerse socio", "Diventa partner")}</a>
        </div>
      </PageHero>

      <section className="section" aria-labelledby="liste">
        <div className="container">
          <SectionHead eyebrow={t("Ils nous accompagnent", "They work with us", "Nos acompañan", "Ci accompagnano")} title={t("Partenaires par catégorie", "Partners by category", "Socios por categoría", "Partner per categoria")} id="liste" />
          <div className="grid grid-2">
            {cats.map((c) => {
              const list = partners.filter((p) => p.category === c);
              return (
                <div key={c} className="card reveal">
                  <div className="row-wrap"><div className="icon-tile accent-green"><Icon name={icons[c]} /></div><h3 className="mb-0">{partnerCategoriesByLocale[locale][c]}</h3></div>
                  {list.length ? (
                    <ul className="partner-list">
                      {list.map((p) => (
                        <li key={p.id}>
                          {p.url ? <a href={p.url} target="_blank" rel="noopener noreferrer">{p.name}<span className="visually-hidden"> {t("(nouvel onglet)", "(new tab)", "(nueva pestaña)", "(nuova scheda)")}</span></a> : <strong>{p.name}</strong>}
                          {p.description ? <p className="small muted mb-0" lang="fr">{p.description}</p> : null}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="small muted mt-2 mb-0">{t("Cette catégorie accueillera ses premiers partenaires prochainement.", "This category will welcome its first partners soon.", "Esta categoría acogerá próximamente a sus primeros socios.", "Questa categoria accoglierà presto i suoi primi partner.")}</p>
                  )}
                </div>
              );
            })}
          </div>
          <p className="small muted mt-3">{t("Seules les organisations ayant donné leur accord écrit figurent sur cette page.", "Only organisations that have given their written consent appear on this page.", "En esta página solo figuran las organizaciones que han dado su consentimiento por escrito.", "In questa pagina compaiono solo le organizzazioni che hanno dato il loro consenso scritto.")}</p>
        </div>
      </section>

      <section className="section section-warm" aria-labelledby="pourquoi">
        <div className="container">
          <SectionHead eyebrow={t("Opportunités", "Opportunities", "Oportunidades", "Opportunità")} title={t("Comment devenir partenaire", "How to become a partner", "Cómo hacerse socio", "Come diventare partner")} id="pourquoi" />
          <div className="grid grid-3">
            {[
              { icon: "culture", title: t("Investir dans nos activités", "Invest in our activities", "Invertir en nuestras actividades", "Investire nelle nostre attività"), text: t("Projets agricoles, équipements, développement de nouvelles activités.", "Farming projects, equipment, developing new activities.", "Proyectos agrícolas, equipamiento, desarrollo de nuevas actividades.", "Progetti agricoli, attrezzature, sviluppo di nuove attività.") },
              { icon: "heart", title: t("Soutenir Horizon Solidaire", "Support Horizon Solidaire", "Apoyar a Horizon Solidaire", "Sostenere Horizon Solidaire"), text: t("Financer une campagne, offrir des dons en nature, parrainer une action.", "Fund a campaign, donate goods, sponsor an action.", "Financiar una campaña, hacer donaciones en especie, apadrinar una acción.", "Finanziare una campagna, offrire donazioni in natura, sponsorizzare un'azione.") },
              { icon: "handshake", title: t("Agir ensemble", "Act together", "Actuar juntos", "Agire insieme"), text: t("Co-organiser des actions sur le terrain, partager des compétences.", "Co-organise actions on the ground, share skills.", "Organizar conjuntamente acciones sobre el terreno, compartir competencias.", "Co-organizzare azioni sul campo, condividere competenze.") },
            ].map((x) => (
              <div key={x.title} className="card reveal">
                <div className="icon-tile accent-sun"><Icon name={x.icon} /></div>
                <h3>{x.title}</h3>
                <p>{x.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="demande" aria-labelledby="demande-title">
        <div className="container split" style={{ alignItems: "start" }}>
          <div>
            <h2 id="demande-title">{t("Demande de partenariat", "Partnership request", "Solicitud de colaboración", "Richiesta di partnership")}</h2>
            <p className="lead">{t("Présentez votre organisation et votre idée de collaboration : nous vous recontactons pour en discuter.", "Introduce your organisation and your idea for working together: we will get back to you to discuss it.", "Preséntenos su organización y su idea de colaboración: nos pondremos en contacto con usted para hablarlo.", "Presentaci la tua organizzazione e la tua idea di collaborazione: ti ricontatteremo per parlarne.")}</p>
            <p className="small muted">{t("Chaque partenariat fait l'objet d'un accord écrit précisant les engagements de chacun.", "Each partnership is covered by a written agreement setting out each party's commitments.", "Cada colaboración se formaliza mediante un acuerdo escrito que precisa los compromisos de cada parte.", "Ogni partnership è oggetto di un accordo scritto che precisa gli impegni di ciascuno.")}</p>
          </div>
          <ContactForm locale={locale} initialType="partenariat" lockType title={t("Demande de partenariat", "Partnership request", "Solicitud de colaboración", "Richiesta di partnership")} />
        </div>
      </section>
    </>
  );
}
