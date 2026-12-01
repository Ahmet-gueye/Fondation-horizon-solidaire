import Link from "next/link";
import { Icon } from "@/components/Icon";
import { Picture } from "@/components/Picture";
import { DonateBand, PageHero, SectionHead } from "@/components/ui";
import { site } from "@/config/site";
import { history, team } from "@/content/equipe";
import { localizeImage, stock } from "@/content/images";
import { partners } from "@/content/partenaires";
import { formatDate } from "@/lib/format";
import { pageMetadata } from "@/lib/seo";
import { i18n } from "@/i18n/server";

export async function generateMetadata() {
  const { locale, t } = await i18n();
  return pageMetadata({
    title: t("Qui sommes-nous ?", "About us"),
    description: t("1782 Agro Business, entreprise individuelle agricole au Sénégal : cultures, maraîchage, élevage et vente de bétail, et actions solidaires.", "1782 Agro Business, an agricultural sole proprietorship in Senegal: crops, market gardening, livestock farming and sales, and solidarity actions."),
    path: "/qui-sommes-nous",
    locale,
  });
}

export default async function AboutPage() {
  const { locale, t } = await i18n();
  const { legal } = site;
  const values = [
    { icon: "culture", title: t("Le travail bien fait", "Work done well"), text: t("Des cultures et un élevage suivis avec soin, du champ à la vente.", "Crops and livestock looked after with care, from the field to the sale.") },
    { icon: "handshake", title: t("La parole donnée", "Keeping our word"), text: t("Des prix et des disponibilités annoncés clairement, sans surprise.", "Prices and availability stated clearly, with no surprises.") },
    { icon: "solidarite", title: t("La solidarité", "Solidarity"), text: t("Une partie de notre énergie va à des actions d'entraide.", "Part of our energy goes into mutual-aid actions.") },
    { icon: "shield", title: t("La transparence", "Transparency"), text: t("Les dons sont suivis à part des ventes, et leur usage est publié.", "Donations are tracked separately from sales, and how they are used is published.") },
  ];
  return (
    <>
      <PageHero
        title={t("Qui sommes-nous ?", "About us")}
        eyebrow={t("L'entreprise", "The business")}
        lead={t("1782 Agro Business est une entreprise individuelle agricole au Sénégal : cultures, maraîchage, élevage et vente de bétail.", "1782 Agro Business is an agricultural sole proprietorship in Senegal: crops, market gardening, livestock farming and sales.")}
        crumbs={[{ label: t("Qui sommes-nous ?", "About us") }]}
      />

      <section className="section" aria-labelledby="presentation">
        <div className="container split">
          <div className="reveal">
            <p className="eyebrow">{t("Présentation", "Who we are")}</p>
            <h2 id="presentation">{t("Une exploitation agricole tournée vers sa communauté", "A farm that looks after its community")}</h2>
            <p>
              {t(
                "1782 Agro Business travaille la terre et élève du bétail. L'entreprise produit des récoltes et des légumes frais, élève des animaux et les vend aux particuliers comme aux professionnels.",
                "1782 Agro Business farms the land and raises livestock. The business grows crops and fresh vegetables, raises animals and sells them to households and professionals alike.",
              )}
            </p>
            <p>
              {t(
                "À côté de cette activité, l'entreprise mène des actions solidaires. Elles sont financées par des dons, reçus par virement et enregistrés à part des ventes.",
                "Alongside this business, the company carries out solidarity actions. They are funded by donations, received by bank transfer and recorded separately from sales.",
              )}
            </p>
            <p className="row-wrap mt-3">
              <Link href="/nos-activites" className="btn">{t("Nos activités", "What we do")}</Link>
              <Link href="/actions-solidaires" className="btn btn-outline">{t("Nos actions solidaires", "Our solidarity actions")}</Link>
            </p>
          </div>
          <div className="rounded-media reveal">
            <Picture image={{ ...localizeImage(stock.agricultrices, locale), isIllustration: true }} ratio="4 / 3" />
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

      {history.length > 0 ? (
        <section className="section" aria-labelledby="historique">
          <div className="container container-narrow">
            <SectionHead eyebrow={t("Historique", "History")} title={t("Notre parcours", "Our journey")} id="historique" />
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
            <SectionHead eyebrow={t("L'équipe", "The team")} title={t("Qui fait vivre l'exploitation", "The people behind the farm")} id="equipe" />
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
              "Les dons faits à l'entreprise pour ses actions solidaires ne donnent droit à aucun reçu fiscal : 1782 Agro Business n'est ni une association ni une fondation.",
              "Donations made to the business for its solidarity actions do not entitle you to a tax receipt: 1782 Agro Business is neither an association nor a foundation.",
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
