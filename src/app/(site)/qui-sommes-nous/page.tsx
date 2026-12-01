import Link from "next/link";
import { Icon } from "@/components/Icon";
import { Logo } from "@/components/Logo";
import { DonateBand, PageHero, SectionHead } from "@/components/ui";
import { site } from "@/config/site";
import { history, team } from "@/content/equipe";
import { partners } from "@/content/partenaires";
import { formatDate } from "@/lib/format";
import { pageMetadata } from "@/lib/seo";
import { i18n } from "@/i18n/server";

export async function generateMetadata() {
  const { locale, t } = await i18n();
  return pageMetadata({
    title: t("À propos", "About"),
    description: t("1782 Agro Business : vision, valeurs, objectifs et engagement pour le développement du Sénégal, avec son programme social Horizon Solidaire.", "1782 Agro Business: vision, values, goals and commitment to Senegal's development, with its Horizon Solidaire social programme."),
    path: "/qui-sommes-nous",
    locale,
  });
}

export default async function AboutPage() {
  const { locale, t } = await i18n();
  const { legal } = site;
  const values = [
    { icon: "shield", title: t("Intégrité", "Integrity"), text: t("Des engagements tenus et des comptes rendus clairs, notamment sur l'usage des dons.", "Commitments kept and clear reporting, especially on how donations are used.") },
    { icon: "culture", title: t("Travail et exigence", "Hard work and high standards"), text: t("Des activités menées avec sérieux, du champ jusqu'au client.", "Activities carried out seriously, from the field to the customer.") },
    { icon: "solidarite", title: t("Solidarité", "Solidarity"), text: t("La réussite de l'entreprise doit aussi profiter à ceux qui l'entourent.", "The company's success should also benefit those around it.") },
    { icon: "handshake", title: t("Respect et dignité", "Respect and dignity"), text: t("Chaque personne aidée est traitée avec respect, et sa vie privée est protégée.", "Everyone we help is treated with respect, and their privacy is protected.") },
  ];
  const goals = [
    t("Développer des activités agricoles et du bâtiment durables et rentables au Sénégal.", "Develop sustainable, profitable farming and building activities in Senegal."),
    t("Nouer des partenariats et attirer des investissements utiles au développement local.", "Build partnerships and attract investment that helps local development."),
    t("Faire vivre Horizon Solidaire auprès des familles, des enfants et des communautés vulnérables.", "Bring Horizon Solidaire to families, children and vulnerable communities."),
    t("Rendre compte publiquement de l'utilisation des dons reçus.", "Report publicly on how donations received are used."),
  ];
  return (
    <>
      <PageHero
        title={t("À propos de 1782 Agro Business", "About 1782 Agro Business")}
        eyebrow={locale === "en" ? site.en.motto : site.motto}
        lead={t("Une entreprise individuelle sénégalaise engagée dans le développement économique et social du pays.", "A Senegalese sole proprietorship committed to the country's economic and social development.")}
        crumbs={[{ label: t("À propos", "About") }]}
      />

      <section className="section" aria-labelledby="presentation">
        <div className="container split">
          <div className="reveal">
            <p className="eyebrow">{t("Qui sommes-nous", "Who we are")}</p>
            <h2 id="presentation">{t("Entreprendre, investir et agir", "Building, investing and acting")}</h2>
            <p>
              {t(
                "1782 Agro Business développe ses activités au Sénégal : cultures, maraîchage, élevage et vente de bétail, ainsi que les travaux du bâtiment (maçonnerie, électricité, menuiserie, plomberie). L'entreprise est ouverte aux partenariats et aux investissements qui créent de la valeur localement.",
                "1782 Agro Business operates in Senegal: crops, market gardening, livestock farming and sales, as well as building work (masonry, electrical, carpentry, plumbing). The company is open to partnerships and investment that create value locally.",
              )}
            </p>
            <h3>{t("Notre vision", "Our vision")}</h3>
            <p>
              {t(
                "Une entreprise moderne et responsable, qui contribue au développement du Sénégal par son activité économique comme par son engagement social.",
                "A modern, responsible company that contributes to Senegal's development through both its business and its social commitment.",
              )}
            </p>
            <h3>{t("Notre engagement", "Our commitment")}</h3>
            <p>
              {t(
                "Avec Horizon Solidaire, son programme d'actions sociales, l'entreprise soutient les populations vulnérables. Horizon Solidaire est une initiative de 1782 Agro Business, pas une fondation enregistrée.",
                "Through Horizon Solidaire, its social action programme, the company supports vulnerable people. Horizon Solidaire is an initiative of 1782 Agro Business, not a registered foundation.",
              )}
            </p>
            <p className="small muted">{t("Textes de présentation à valider par l'entreprise.", "Presentation texts to be approved by the company.")}</p>
            <p className="row-wrap mt-3">
              <Link href="/nos-activites" className="btn">{t("Nos activités", "What we do")}</Link>
              <Link href="/horizon-solidaire" className="btn btn-outline">Horizon Solidaire</Link>
            </p>
          </div>
          <div className="center reveal">
            <Logo size="lg" />
          </div>
        </div>
      </section>

      <section className="section section-warm" aria-labelledby="valeurs">
        <div className="container">
          <SectionHead eyebrow={t("Nos valeurs", "Our values")} title={t("Ce qui guide notre travail", "What guides our work")} id="valeurs" />
          <div className="grid grid-4">
            {values.map((v) => (
              <div key={v.title} className="card reveal">
                <div className="icon-tile accent-green"><Icon name={v.icon} /></div>
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="objectifs">
        <div className="container container-narrow">
          <SectionHead eyebrow={t("Nos objectifs", "Our goals")} title={t("Ce que nous voulons accomplir", "What we want to achieve")} id="objectifs" />
          <ul className="checklist reveal">{goals.map((g) => <li key={g}>{g}</li>)}</ul>
        </div>
      </section>

      {history.length > 0 ? (
        <section className="section" aria-labelledby="historique">
          <div className="container container-narrow">
            <SectionHead eyebrow={t("Historique", "History")} title={t("Notre histoire", "Our story")} id="historique" />
            <ol className="steps">
              {history.map((h) => (
                <li key={h.date + h.text}>
                  <h3><time dateTime={h.date}>{formatDate(h.date, locale)}</time></h3>
                  <p lang="fr">{h.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      ) : null}

      {team.length > 0 ? (
        <section className="section section-warm" aria-labelledby="equipe">
          <div className="container">
            <SectionHead eyebrow={t("L'équipe", "The team")} title={t("Qui fait vivre l'entreprise", "The people behind the company")} id="equipe" />
            <div className="grid grid-4">
              {team.map((m) => (
                <div key={m.name} className="card center reveal">
                  {m.photo ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={m.photo} alt={t(`Portrait de ${m.name}`, `Portrait of ${m.name}`)} width={160} height={160} style={{ borderRadius: "50%", margin: "0 auto", objectFit: "cover" }} loading="lazy" />
                  ) : null}
                  <h3>{m.name}</h3>
                  <p className="muted">{m.role}</p>
                  {m.bio ? <p className="small">{m.bio}</p> : null}
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <section className="section" aria-labelledby="statut">
        <div className="container container-narrow">
          <SectionHead eyebrow={t("Informations légales", "Legal information")} title={t("Statut de l'entreprise", "Business status")} id="statut" />
          <dl className="info-list reveal">
            <div><dt>{t("Dénomination", "Name")}</dt><dd>{site.name}</dd></div>
            {legal.legalForm ? <div><dt>{t("Forme juridique", "Legal form")}</dt><dd>{t(legal.legalForm, "Sole proprietorship (entreprise individuelle)")}</dd></div> : null}
            {legal.foundedOn ? <div><dt>{t("Date de création", "Date founded")}</dt><dd>{formatDate(legal.foundedOn, locale)}</dd></div> : null}
            {legal.headquarters ? <div><dt>{t("Localisation", "Location")}</dt><dd>{legal.headquarters}</dd></div> : null}
            {site.interventionZones.length ? <div><dt>{t("Zones d'activité", "Areas of activity")}</dt><dd>{site.interventionZones.join(", ")}</dd></div> : null}
            <div><dt>{t("Pays", "Country")}</dt><dd>{t(site.country, site.en.country)}</dd></div>
          </dl>
          <p className="small muted mt-3">
            {t(
              "Les dons faits à l'entreprise pour Horizon Solidaire ne donnent droit à aucun reçu fiscal : 1782 Agro Business n'est ni une association ni une fondation.",
              "Donations made to the business for Horizon Solidaire do not entitle you to a tax receipt: 1782 Agro Business is neither an association nor a foundation.",
            )}
          </p>
        </div>
      </section>

      {partners.length > 0 ? (
        <section className="section" aria-labelledby="partenaires">
          <div className="container">
            <SectionHead eyebrow={t("Ils travaillent avec nous", "They work with us")} title={t("Nos partenaires", "Our partners")} id="partenaires" />
            <ul className="grid grid-4" role="list">
              {partners.map((p) => (
                <li key={p.name} className="card center">{p.url ? <a href={p.url} rel="noopener noreferrer">{p.name}</a> : p.name}</li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      <section className="section-tight">
        <div className="container">
          <DonateBand />
          <p className="center mt-3"><Link href="/engagez-vous" className="link-arrow">{t("Partenariats et bénévolat", "Partnerships and volunteering")}</Link></p>
        </div>
      </section>
    </>
  );
}
