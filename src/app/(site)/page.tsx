import Link from "next/link";
import { Icon } from "@/components/Icon";
import { EmptyState } from "@/components/Markers";
import { Picture } from "@/components/Picture";
import { FicheCard } from "@/components/fiches";
import { DonateBand, ImpactStats, NewsCard, ProgrammeCard, SectionHead, showImpact } from "@/components/ui";
import { site } from "@/config/site";
import { getArticles } from "@/content/actualites";
import { localizeImage, stock } from "@/content/images";
import { getBusinessActivities } from "@/content/programmes";
import { listPublicFiches } from "@/lib/fiches/repo";
import { testimonials } from "@/content/temoignages";
import { pageMetadata } from "@/lib/seo";
import { i18n } from "@/i18n/server";

export async function generateMetadata() {
  const { locale, t } = await i18n();
  return pageMetadata({ title: t("Accueil", "Home"), description: locale === "en" ? site.en.description : site.description, path: "/", locale });
}

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const { locale, t } = await i18n();
  const activities = getBusinessActivities(locale);
  const fiches = (await listPublicFiches()).slice(0, 3);
  const articles = getArticles(locale).slice(0, 3);

  return (
    <>
      {/* Bannière */}
      <section className="hero" aria-labelledby="hero-title">
        <div className="container hero-inner">
          <div>
            <p className="hero-motto">{locale === "en" ? site.en.motto : site.motto}</p>
            {locale === "en" ? (
              <h1 id="hero-title">
                Crops, vegetables and livestock, <em>grown in Senegal</em>
              </h1>
            ) : (
              <h1 id="hero-title">
                Cultures, maraîchage et bétail, <em>produits au Sénégal</em>
              </h1>
            )}
            <p className="lead">
              {t(
                "1782 Agro Business est une entreprise agricole : nous cultivons, faisons du maraîchage, élevons et vendons du bétail. Nous menons aussi des actions solidaires, que chacun peut soutenir.",
                "1782 Agro Business is a farming business: we grow crops and vegetables, and raise and sell livestock. We also carry out solidarity actions that anyone can support.",
              )}
            </p>
            <div className="hero-actions">
              <Link href="/nos-activites" className="btn btn-sun">{t("Découvrir nos activités", "Discover what we do")}</Link>
              <Link href="/contact?type=commande" className="btn btn-outline"><Icon name="mail" />{t("Commander ou demander un prix", "Order or ask for a price")}</Link>
            </div>
          </div>
          <figure className="hero-visual hero-photo">
            <Picture image={{ ...localizeImage(stock.marche, locale), isIllustration: true }} ratio="4 / 3" eager />
          </figure>
        </div>
      </section>

      {/* Activités */}
      <section className="section" aria-labelledby="activites-title">
        <div className="container">
          <SectionHead
            eyebrow={t("Nos activités", "What we do")}
            title={t("Ce que produit l'exploitation", "What the farm produces")}
            id="activites-title"
            lead={t(
              "Récoltes, légumes frais, bétail : contactez-nous pour connaître les disponibilités du moment.",
              "Harvests, fresh vegetables, livestock: contact us to find out what is currently available.",
            )}
          />
          <div className="grid grid-2">
            {activities.map((p) => (
              <ProgrammeCard key={p.slug} programme={p} />
            ))}
          </div>
        </div>
      </section>

      {/* Engagements */}
      <section className="section section-warm" aria-labelledby="engagements-title">
        <div className="container split">
          <div className="reveal">
            <p className="eyebrow">{t("Notre façon de travailler", "How we work")}</p>
            <h2 id="engagements-title">{t("Une entreprise agricole, ancrée dans sa communauté", "A farming business rooted in its community")}</h2>
            <p className="lead">
              {t(
                "Nous vendons ce que nous produisons, et nous consacrons aussi du temps et des dons à des actions solidaires autour de l'exploitation.",
                "We sell what we produce, and we also put time and donations into solidarity actions around the farm.",
              )}
            </p>
            <p>
              {t(
                "Les ventes et les dons sont deux choses séparées : les dons sont enregistrés à part et servent uniquement aux actions solidaires.",
                "Sales and donations are kept apart: donations are recorded separately and are used only for solidarity actions.",
              )}
            </p>
            <Link href="/qui-sommes-nous" className="link-arrow">{t("En savoir plus sur l'entreprise", "Learn more about the business")}</Link>
          </div>
          <div className="grid grid-2 reveal">
            {[
              { icon: "culture", title: t("Travail de la terre", "Working the land"), text: t("Des cultures et du maraîchage conduits au fil des saisons.", "Crops and market gardening carried out season by season.") },
              { icon: "elevage", title: t("Élevage", "Livestock"), text: t("Des animaux suivis au quotidien, proposés à la vente.", "Animals cared for every day and offered for sale.") },
              { icon: "handshake", title: t("Contact direct", "Direct contact"), text: t("Vous traitez directement avec l'exploitation.", "You deal directly with the farm.") },
              { icon: "solidarite", title: t("Solidarité", "Solidarity"), text: t("Des actions d'entraide, financées par des dons suivis à part.", "Mutual-aid actions, funded by donations tracked separately.") },
            ].map((v) => (
              <div key={v.title} className="card">
                <div className="icon-tile accent-green"><Icon name={v.icon} /></div>
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Chiffres (affichés seulement une fois vérifiés) */}
      {showImpact() ? (
        <section className="section section-green" aria-labelledby="impact-title">
          <div className="container">
            <SectionHead eyebrow={t("En chiffres", "In figures")} title={t("L'exploitation en chiffres", "The farm in figures")} id="impact-title" />
            <div className="reveal">
              <ImpactStats items={site.impact} />
            </div>
          </div>
        </section>
      ) : null}

      {/* Fiches publiées */}
      <section className="section" aria-labelledby="terrain-title">
        <div className="container">
          <SectionHead eyebrow={t("Sur le terrain", "On the ground")} title={t("Les dernières nouvelles de l'exploitation", "Latest from the farm")} id="terrain-title" lead={t("Travaux, récoltes, événements et actions solidaires, avec leurs dates et leurs lieux.", "Work, harvests, events and solidarity actions, with their dates and places.")} />
          {fiches.length > 0 ? (
            <div className="grid grid-3">
              {fiches.map((f) => (
                <FicheCard key={f.id} fiche={f} />
              ))}
            </div>
          ) : (
            <EmptyState icon="pin" title={t("Les premières nouvelles seront bientôt publiées", "The first updates will be published soon")}>
              <p>{t("Les travaux, récoltes, événements et actions solidaires apparaîtront ici dès leur publication.", "Work, harvests, events and solidarity actions will appear here as soon as they are published.")}</p>
            </EmptyState>
          )}
          <p className="center mt-4"><Link href="/activites" className="btn btn-outline">{t("Tout voir", "See all")}</Link></p>
        </div>
      </section>

      {/* Actualités (seulement si des articles réels existent) */}
      {articles.length > 0 ? (
        <section className="section section-warm" aria-labelledby="actus-title">
          <div className="container">
            <SectionHead eyebrow={t("Actualités", "News")} title={t("Les dernières actualités", "Latest news")} id="actus-title" />
            <div className="grid grid-3">
              {articles.map((a) => (
                <NewsCard key={a.slug} article={a} />
              ))}
            </div>
            <p className="center mt-4"><Link href="/actualites" className="btn btn-outline">{t("Toutes les actualités", "All news")}</Link></p>
          </div>
        </section>
      ) : null}

      {/* Témoignages */}
      <section className="section" aria-labelledby="temoignages-title">
        <div className="container container-narrow">
          <SectionHead eyebrow={t("Ils en parlent", "In their words")} title={t("Clients et partenaires", "Customers and partners")} id="temoignages-title" center />
          {testimonials.length > 0 ? (
            <div className="grid grid-2">
              {testimonials.map((tm) => (
                <figure key={tm.quote} className="card reveal">
                  <blockquote className="testimonial" lang="fr"><p>« {tm.quote} »</p></blockquote>
                  <figcaption className="muted">{tm.author}{tm.role ? `, ${tm.role}` : ""}</figcaption>
                </figure>
              ))}
            </div>
          ) : (
            <div className="quote-call reveal">
              <Icon name="quote" />
              <h3>{t("Votre avis compte", "Your opinion matters")}</h3>
              <p className="muted">
                {t(
                  "Client, partenaire ou participant à une action solidaire : vous souhaitez partager votre expérience ? Nous publions uniquement des témoignages recueillis avec votre accord écrit.",
                  "Customer, partner or participant in a solidarity action: would you like to share your experience? We only publish testimonials collected with your written consent.",
                )}
              </p>
              <Link href="/contact?type=general" className="btn btn-outline mt-2">{t("Proposer un témoignage", "Share a testimonial")}</Link>
            </div>
          )}
        </div>
      </section>

      <section className="section-tight" aria-label={t("Actions solidaires", "Solidarity actions")}>
        <div className="container">
          <DonateBand />
          <p className="center mt-3"><Link href="/actions-solidaires" className="link-arrow">{t("Découvrir nos actions solidaires", "Discover our solidarity actions")}</Link></p>
        </div>
      </section>
    </>
  );
}
