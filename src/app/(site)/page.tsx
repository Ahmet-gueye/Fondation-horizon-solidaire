import Link from "next/link";
import { Icon } from "@/components/Icon";
import { EmptyState } from "@/components/Markers";
import Image from "next/image";
import { FicheCard } from "@/components/fiches";
import { DonateBand, ImpactStats, NewsCard, ProgrammeCard, SectionHead, showImpact } from "@/components/ui";
import { programmeTagline, site, siteText } from "@/config/site";
import { getArticles } from "@/content/actualites";
import { domainHref, getBusinessActivities, getSolidarityDomains } from "@/content/programmes";
import { listPublicPartners } from "@/lib/partenaires/repo";
import { listPublicFiches } from "@/lib/fiches/repo";
import { testimonials } from "@/content/temoignages";
import { pageMetadata } from "@/lib/seo";
import { i18n } from "@/i18n/server";

export async function generateMetadata() {
  const { locale, t } = await i18n();
  return pageMetadata({ title: t("Accueil", "Home", "Inicio", "Home"), description: siteText(locale).description, path: "/", locale });
}

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const { locale, t } = await i18n();
  const activities = getBusinessActivities(locale);
  const solidarity = getSolidarityDomains(locale);
  const partners = await listPublicPartners();
  const fiches = (await listPublicFiches()).slice(0, 3);
  const articles = getArticles(locale).slice(0, 3);

  return (
    <>
      {/* Bannière */}
      <section className="hero hero-home" aria-labelledby="hero-title">
        <div className="container hero-inner">
          <div>
            <p className="hero-motto">{site.officialName}</p>
            <h1 id="hero-title">{siteText(locale).motto}</h1>
            <p className="lead">
              {t(
                "1782 Agro Business est une entreprise sénégalaise engagée dans le développement économique et social. Avec son programme Horizon Solidaire, elle agit aussi aux côtés des populations vulnérables.",
                "1782 Agro Business is a Senegalese company committed to economic and social development. Through its Horizon Solidaire programme, it also stands alongside vulnerable people.", "1782 Agro Business es una empresa senegalesa comprometida con el desarrollo económico y social. Con su programa Horizon Solidaire, también actúa junto a las poblaciones vulnerables.", "1782 Agro Business è un'impresa senegalese impegnata nello sviluppo economico e sociale. Con il suo programma Horizon Solidaire, agisce anche al fianco delle popolazioni vulnerabili.",
              )}
            </p>
            <div className="hero-actions">
              <Link href="/nos-activites" className="btn btn-sun">{t("Découvrir nos activités", "Discover what we do", "Descubrir nuestras actividades", "Scopri le nostre attività")}</Link>
              <Link href="/faire-un-don" className="btn btn-outline"><Icon name="heart" />{t("Soutenir nos actions", "Support our actions", "Apoyar nuestras acciones", "Sostieni le nostre azioni")}</Link>
            </div>
          </div>
          <figure className="hero-logo">
            <Image src={site.logo.full.src} width={site.logo.full.width} height={site.logo.full.height} priority quality={95} sizes="(max-width: 960px) 92vw, 620px" alt={t("Logo officiel : 1782 Agro Business, « Entreprendre, investir et agir pour le développement », et son programme Horizon Solidaire, « Agir ensemble pour un Sénégal plus solidaire ».", "Official logo: 1782 Agro Business, “Entreprendre, investir et agir pour le développement”, and its Horizon Solidaire programme, “Agir ensemble pour un Sénégal plus solidaire”.", "Logotipo oficial: 1782 Agro Business, «Emprender, invertir y actuar por el desarrollo», y su programa Horizon Solidaire, «Actuar juntos por un Senegal más solidario».", "Logo ufficiale: 1782 Agro Business, «Intraprendere, investire e agire per lo sviluppo», e il suo programma Horizon Solidaire, «Agire insieme per un Senegal più solidale».")} />
          </figure>
        </div>
      </section>

      {/* Activités */}
      <section className="section" aria-labelledby="activites-title">
        <div className="container">
          <SectionHead
            eyebrow={t("Nos activités", "What we do", "Nuestras actividades", "Le nostre attività")}
            title={t("Agriculture, élevage, pêche et bâtiment", "Farming, livestock, seafood and building work", "Agricultura, ganadería, pesca y construcción", "Agricoltura, allevamento, pesca ed edilizia")}
            id="activites-title"
            lead={t(
              "Cultures, maraîchage, élevage et vente de bétail, exportation de produits halieutiques, travaux du bâtiment : nos secteurs d'activité, ouverts aux partenariats et aux investissements.",
              "Crops, market gardening, livestock farming and sales, seafood exports, building work: our business sectors, open to partnerships and investment.", "Cultivos, horticultura, ganadería y venta de ganado, exportación de productos pesqueros, obras de construcción: nuestros sectores de actividad, abiertos a colaboraciones e inversiones.", "Coltivazioni, orticoltura, allevamento e vendita di bestiame, esportazione di prodotti ittici, lavori edili: i nostri settori di attività, aperti a partnership e investimenti.",
            )}
          />
          <div className="grid grid-3">
            {activities.map((p) => (
              <ProgrammeCard key={p.slug} programme={p} />
            ))}
          </div>
        </div>
      </section>

      {/* Horizon Solidaire */}
      <section className="section section-green" aria-labelledby="hs-title">
        <div className="container split">
          <div className="reveal">
            <p className="eyebrow">{t("Notre programme social", "Our social programme", "Nuestro programa social", "Il nostro programma sociale")}</p>
            <h2 id="hs-title">Horizon Solidaire</h2>
            <p className="lead">{programmeTagline(locale)}</p>
            <p>
              {t(
                "Aide aux familles démunies, assistance aux orphelins, distribution de denrées, actions éducatives et sanitaires : Horizon Solidaire est l'initiative sociale de 1782 Agro Business pour soutenir les populations vulnérables au Sénégal.",
                "Help for families in need, support for orphans, food distribution, education and health actions: Horizon Solidaire is the social initiative of 1782 Agro Business to support vulnerable people in Senegal.", "Ayuda a familias necesitadas, asistencia a huérfanos, reparto de alimentos, acciones educativas y sanitarias: Horizon Solidaire es la iniciativa social de 1782 Agro Business para apoyar a las poblaciones vulnerables de Senegal.", "Aiuto alle famiglie bisognose, assistenza agli orfani, distribuzione di generi alimentari, azioni educative e sanitarie: Horizon Solidaire è l'iniziativa sociale di 1782 Agro Business per sostenere le popolazioni vulnerabili del Senegal.",
              )}
            </p>
            <p className="small">{t("Horizon Solidaire est une initiative de l'entreprise, pas une fondation enregistrée.", "Horizon Solidaire is an initiative of the company, not a registered foundation.", "Horizon Solidaire es una iniciativa de la empresa, no una fundación registrada.", "Horizon Solidaire è un'iniziativa dell'impresa, non una fondazione registrata.")}</p>
            <div className="hero-actions">
              <Link href="/horizon-solidaire" className="btn btn-sun">{t("Découvrir nos actions sociales", "Discover our social actions", "Descubrir nuestras acciones sociales", "Scopri le nostre azioni sociali")}</Link>
              <Link href="/faire-un-don" className="btn btn-light"><Icon name="heart" />{t("Faire un don", "Donate", "Hacer una donación", "Fai una donazione")}</Link>
            </div>
          </div>
          <div className="grid grid-2 reveal">
            {solidarity.slice(0, 4).map((d) => (
              <Link key={d.slug} href={domainHref(d)} className="hs-tile">
                <Icon name={d.icon} />
                <span>{d.title}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Chiffres (affichés seulement une fois vérifiés) */}
      {showImpact() ? (
        <section className="section section-green" aria-labelledby="impact-title">
          <div className="container">
            <SectionHead eyebrow={t("En chiffres", "In figures", "En cifras", "In cifre")} title={t("L'entreprise en chiffres", "The company in figures", "La empresa en cifras", "L'impresa in cifre")} id="impact-title" />
            <div className="reveal">
              <ImpactStats items={site.impact} />
            </div>
          </div>
        </section>
      ) : null}

      {/* Fiches publiées */}
      <section className="section" aria-labelledby="terrain-title">
        <div className="container">
          <SectionHead eyebrow={t("Réalisations", "Achievements", "Realizaciones", "Realizzazioni")} title={t("Nos dernières réalisations", "Our latest achievements", "Nuestras últimas realizaciones", "Le nostre ultime realizzazioni")} id="terrain-title" lead={t("Actions sociales, campagnes, travaux et événements, avec leurs dates et leurs lieux.", "Social actions, campaigns, work and events, with their dates and places.", "Acciones sociales, campañas, obras y eventos, con sus fechas y lugares.", "Azioni sociali, campagne, lavori ed eventi, con le loro date e i loro luoghi.")} />
          {fiches.length > 0 ? (
            <div className="grid grid-3">
              {fiches.map((f) => (
                <FicheCard key={f.id} fiche={f} />
              ))}
            </div>
          ) : (
            <EmptyState icon="pin" title={t("Les premières nouvelles seront bientôt publiées", "The first updates will be published soon", "Las primeras novedades se publicarán pronto", "Le prime notizie saranno pubblicate presto")}>
              <p>{t("Les travaux, récoltes, événements et actions solidaires apparaîtront ici dès leur publication.", "Work, harvests, events and solidarity actions will appear here as soon as they are published.", "Las obras, cosechas, eventos y acciones solidarias aparecerán aquí en cuanto se publiquen.", "Lavori, raccolti, eventi e azioni solidali compariranno qui non appena pubblicati.")}</p>
            </EmptyState>
          )}
          <p className="center mt-4"><Link href="/activites" className="btn btn-outline">{t("Tout voir", "See all", "Ver todo", "Vedi tutto")}</Link></p>
        </div>
      </section>

      {/* Actualités (seulement si des articles réels existent) */}
      {articles.length > 0 ? (
        <section className="section section-warm" aria-labelledby="actus-title">
          <div className="container">
            <SectionHead eyebrow={t("Actualités", "News", "Noticias", "Notizie")} title={t("Les dernières actualités", "Latest news", "Las últimas noticias", "Le ultime notizie")} id="actus-title" />
            <div className="grid grid-3">
              {articles.map((a) => (
                <NewsCard key={a.slug} article={a} />
              ))}
            </div>
            <p className="center mt-4"><Link href="/actualites" className="btn btn-outline">{t("Toutes les actualités", "All news", "Todas las noticias", "Tutte le notizie")}</Link></p>
          </div>
        </section>
      ) : null}

      {/* Témoignages (uniquement réels, avec consentement écrit) */}
      {testimonials.length > 0 ? (
        <section className="section" aria-labelledby="temoignages-title">
          <div className="container container-narrow">
            <SectionHead eyebrow={t("Ils en parlent", "In their words", "Lo que dicen de nosotros", "Dicono di noi")} title={t("Témoignages", "Testimonials", "Testimonios", "Testimonianze")} id="temoignages-title" center />
            <div className="grid grid-2">
              {testimonials.map((tm) => (
                <figure key={tm.quote} className="card reveal">
                  <blockquote className="testimonial" lang="fr"><p>« {tm.quote} »</p></blockquote>
                  <figcaption className="muted">{tm.author}{tm.role ? `, ${tm.role}` : ""}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* Partenaires */}
      <section className="section section-warm" aria-labelledby="partenaires-title">
        <div className="container">
          <SectionHead eyebrow={t("Ils nous accompagnent", "They work with us", "Nos acompañan", "Ci accompagnano")} title={t("Nos partenaires", "Our partners", "Nuestros socios", "I nostri partner")} id="partenaires-title" center />
          {partners.length ? (
            <ul className="partner-strip" role="list">
              {partners.map((p) => <li key={p.id}>{p.url ? <a href={p.url} target="_blank" rel="noopener noreferrer">{p.name}</a> : p.name}</li>)}
            </ul>
          ) : (
            <p className="center muted">{t("Investisseurs, entreprises, associations, institutions : rejoignez les premiers partenaires de 1782 Agro Business et d'Horizon Solidaire.", "Investors, companies, associations, institutions: become one of the first partners of 1782 Agro Business and Horizon Solidaire.", "Inversores, empresas, asociaciones, instituciones: únase a los primeros socios de 1782 Agro Business y de Horizon Solidaire.", "Investitori, imprese, associazioni, istituzioni: unitevi ai primi partner di 1782 Agro Business e di Horizon Solidaire.")}</p>
          )}
          <p className="center mt-3"><Link href="/partenaires" className="btn btn-outline"><Icon name="handshake" />{t("Devenir partenaire", "Become a partner", "Hacerse socio", "Diventa partner")}</Link></p>
        </div>
      </section>

      <section className="section-tight" aria-label={t("Soutenir nos actions", "Support our actions", "Apoyar nuestras acciones", "Sostieni le nostre azioni")}>
        <div className="container">
          <DonateBand />
        </div>
      </section>
    </>
  );
}
