import Link from "next/link";
import { Icon } from "@/components/Icon";
import { Logo } from "@/components/Logo";
import { DonateBand, PageHero, SectionHead } from "@/components/ui";
import { site, siteText } from "@/config/site";
import { history, team } from "@/content/equipe";
import { partners } from "@/content/partenaires";
import { formatDate } from "@/lib/format";
import { pageMetadata } from "@/lib/seo";
import { i18n } from "@/i18n/server";

export async function generateMetadata() {
  const { locale, t } = await i18n();
  return pageMetadata({
    title: t("À propos", "About", "Quiénes somos", "Chi siamo"),
    description: t("1782 Agro Business : vision, valeurs, objectifs et engagement pour le développement du Sénégal, avec son programme social Horizon Solidaire.", "1782 Agro Business: vision, values, goals and commitment to Senegal's development, with its Horizon Solidaire social programme.", "1782 Agro Business: visión, valores, objetivos y compromiso con el desarrollo de Senegal, con su programa social Horizon Solidaire.", "1782 Agro Business: visione, valori, obiettivi e impegno per lo sviluppo del Senegal, con il suo programma sociale Horizon Solidaire."),
    path: "/qui-sommes-nous",
    locale,
  });
}

export default async function AboutPage() {
  const { locale, t } = await i18n();
  const { legal } = site;
  const values = [
    { icon: "shield", title: t("Intégrité", "Integrity", "Integridad", "Integrità"), text: t("Des engagements tenus et des comptes rendus clairs, notamment sur l'usage des dons.", "Commitments kept and clear reporting, especially on how donations are used.", "Compromisos cumplidos e informes claros, sobre todo acerca del uso de las donaciones.", "Impegni mantenuti e resoconti chiari, in particolare sull'uso delle donazioni.") },
    { icon: "culture", title: t("Travail et exigence", "Hard work and high standards", "Trabajo y exigencia", "Lavoro e rigore"), text: t("Des activités menées avec sérieux, du champ jusqu'au client.", "Activities carried out seriously, from the field to the customer.", "Actividades llevadas con seriedad, del campo al cliente.", "Attività svolte con serietà, dal campo fino al cliente.") },
    { icon: "solidarite", title: t("Solidarité", "Solidarity", "Solidaridad", "Solidarietà"), text: t("La réussite de l'entreprise doit aussi profiter à ceux qui l'entourent.", "The company's success should also benefit those around it.", "El éxito de la empresa también debe beneficiar a quienes la rodean.", "Il successo dell'impresa deve andare anche a beneficio di chi la circonda.") },
    { icon: "handshake", title: t("Respect et dignité", "Respect and dignity", "Respeto y dignidad", "Rispetto e dignità"), text: t("Chaque personne aidée est traitée avec respect, et sa vie privée est protégée.", "Everyone we help is treated with respect, and their privacy is protected.", "Cada persona ayudada es tratada con respeto y su vida privada está protegida.", "Ogni persona aiutata è trattata con rispetto e la sua vita privata è tutelata.") },
  ];
  const goals = [
    t("Développer des activités agricoles et du bâtiment durables et rentables au Sénégal.", "Develop sustainable, profitable farming and building activities in Senegal.", "Desarrollar actividades agrícolas y de construcción sostenibles y rentables en Senegal.", "Sviluppare attività agricole ed edili sostenibili e redditizie in Senegal."),
    t("Nouer des partenariats et attirer des investissements utiles au développement local.", "Build partnerships and attract investment that helps local development.", "Establecer colaboraciones y atraer inversiones útiles para el desarrollo local.", "Stringere partnership e attirare investimenti utili allo sviluppo locale."),
    t("Faire vivre Horizon Solidaire auprès des familles, des enfants et des communautés vulnérables.", "Bring Horizon Solidaire to families, children and vulnerable communities.", "Dar vida a Horizon Solidaire junto a las familias, los niños y las comunidades vulnerables.", "Dare vita a Horizon Solidaire accanto alle famiglie, ai bambini e alle comunità vulnerabili."),
    t("Rendre compte publiquement de l'utilisation des dons reçus.", "Report publicly on how donations received are used.", "Rendir cuentas públicamente del uso de las donaciones recibidas.", "Rendere conto pubblicamente dell'utilizzo delle donazioni ricevute."),
  ];
  return (
    <>
      <PageHero
        title={t("À propos de 1782 Agro Business", "About 1782 Agro Business", "Acerca de 1782 Agro Business", "Chi è 1782 Agro Business")}
        eyebrow={siteText(locale).motto}
        lead={t("Une entreprise individuelle sénégalaise engagée dans le développement économique et social du pays.", "A Senegalese sole proprietorship committed to the country's economic and social development.", "Una empresa individual senegalesa comprometida con el desarrollo económico y social del país.", "Un'impresa individuale senegalese impegnata nello sviluppo economico e sociale del Paese.")}
        crumbs={[{ label: t("À propos", "About", "Quiénes somos", "Chi siamo") }]}
      />

      <section className="section" aria-labelledby="presentation">
        <div className="container split">
          <div className="reveal">
            <p className="eyebrow">{t("Qui sommes-nous", "Who we are", "Quiénes somos", "Chi siamo")}</p>
            <h2 id="presentation">{t("Entreprendre, investir et agir", "Building, investing and acting", "Emprender, invertir y actuar", "Intraprendere, investire e agire")}</h2>
            <p>
              {t(
                "1782 Agro Business développe ses activités au Sénégal : cultures, maraîchage, élevage et vente de bétail, exportation de produits halieutiques, ainsi que les travaux du bâtiment (maçonnerie, électricité, menuiserie, plomberie). L'entreprise est ouverte aux partenariats et aux investissements qui créent de la valeur localement.",
                "1782 Agro Business operates in Senegal: crops, market gardening, livestock farming and sales, seafood exports, as well as building work (masonry, electrical, carpentry, plumbing). The company is open to partnerships and investment that create value locally.", "1782 Agro Business desarrolla sus actividades en Senegal: cultivos, horticultura, ganadería y venta de ganado, exportación de productos pesqueros, así como obras de construcción (albañilería, electricidad, carpintería, fontanería). La empresa está abierta a colaboraciones e inversiones que creen valor a nivel local.", "1782 Agro Business sviluppa le sue attività in Senegal: coltivazioni, orticoltura, allevamento e vendita di bestiame, esportazione di prodotti ittici, oltre ai lavori edili (muratura, impianti elettrici, falegnameria, idraulica). L'impresa è aperta a partnership e investimenti che creano valore sul territorio.",
              )}
            </p>
            <h3>{t("Notre vision", "Our vision", "Nuestra visión", "La nostra visione")}</h3>
            <p>
              {t(
                "Une entreprise moderne et responsable, qui contribue au développement du Sénégal par son activité économique comme par son engagement social.",
                "A modern, responsible company that contributes to Senegal's development through both its business and its social commitment.", "Una empresa moderna y responsable, que contribuye al desarrollo de Senegal tanto con su actividad económica como con su compromiso social.", "Un'impresa moderna e responsabile, che contribuisce allo sviluppo del Senegal sia con la sua attività economica sia con il suo impegno sociale.",
              )}
            </p>
            <h3>{t("Notre engagement", "Our commitment", "Nuestro compromiso", "Il nostro impegno")}</h3>
            <p>
              {t(
                "Avec Horizon Solidaire, son programme d'actions sociales, l'entreprise soutient les populations vulnérables. Horizon Solidaire est une initiative de 1782 Agro Business, pas une fondation enregistrée.",
                "Through Horizon Solidaire, its social action programme, the company supports vulnerable people. Horizon Solidaire is an initiative of 1782 Agro Business, not a registered foundation.", "Con Horizon Solidaire, su programa de acción social, la empresa apoya a las poblaciones vulnerables. Horizon Solidaire es una iniciativa de 1782 Agro Business, no una fundación registrada.", "Con Horizon Solidaire, il suo programma di azioni sociali, l'impresa sostiene le popolazioni vulnerabili. Horizon Solidaire è un'iniziativa di 1782 Agro Business, non una fondazione registrata.",
              )}
            </p>
            <p className="small muted">{t("Textes de présentation à valider par l'entreprise.", "Presentation texts to be approved by the company.", "Textos de presentación pendientes de validación por la empresa.", "Testi di presentazione da convalidare da parte dell'impresa.")}</p>
            <p className="row-wrap mt-3">
              <Link href="/nos-activites" className="btn">{t("Nos activités", "What we do", "Nuestras actividades", "Le nostre attività")}</Link>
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
          <SectionHead eyebrow={t("Nos valeurs", "Our values", "Nuestros valores", "I nostri valori")} title={t("Ce qui guide notre travail", "What guides our work", "Lo que guía nuestro trabajo", "Ciò che guida il nostro lavoro")} id="valeurs" />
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
          <SectionHead eyebrow={t("Nos objectifs", "Our goals", "Nuestros objetivos", "I nostri obiettivi")} title={t("Ce que nous voulons accomplir", "What we want to achieve", "Lo que queremos lograr", "Ciò che vogliamo realizzare")} id="objectifs" />
          <ul className="checklist reveal">{goals.map((g) => <li key={g}>{g}</li>)}</ul>
        </div>
      </section>

      {history.length > 0 ? (
        <section className="section" aria-labelledby="historique">
          <div className="container container-narrow">
            <SectionHead eyebrow={t("Historique", "History", "Trayectoria", "Storia")} title={t("Notre histoire", "Our story", "Nuestra historia", "La nostra storia")} id="historique" />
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
            <SectionHead eyebrow={t("L'équipe", "The team", "El equipo", "Il team")} title={t("Qui fait vivre l'entreprise", "The people behind the company", "Quién da vida a la empresa", "Chi fa vivere l'impresa")} id="equipe" />
            <div className="grid grid-4">
              {team.map((m) => (
                <div key={m.name} className="card center reveal">
                  {m.photo ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={m.photo} alt={t(`Portrait de ${m.name}`, `Portrait of ${m.name}`, `Retrato de ${m.name}`, `Ritratto di ${m.name}`)} width={160} height={160} style={{ borderRadius: "50%", margin: "0 auto", objectFit: "cover" }} loading="lazy" />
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
          <SectionHead eyebrow={t("Informations légales", "Legal information", "Información legal", "Informazioni legali")} title={t("Statut de l'entreprise", "Business status", "Estatuto de la empresa", "Forma dell'impresa")} id="statut" />
          <dl className="info-list reveal">
            <div><dt>{t("Dénomination", "Name", "Denominación", "Denominazione")}</dt><dd>{site.name}</dd></div>
            {legal.legalForm ? <div><dt>{t("Forme juridique", "Legal form", "Forma jurídica", "Forma giuridica")}</dt><dd>{t(legal.legalForm, "Sole proprietorship (entreprise individuelle)", "Empresa individual (entreprise individuelle)", "Impresa individuale (entreprise individuelle)")}</dd></div> : null}
            {legal.foundedOn ? <div><dt>{t("Date de création", "Date founded", "Fecha de creación", "Data di costituzione")}</dt><dd>{formatDate(legal.foundedOn, locale)}</dd></div> : null}
            {legal.headquarters ? <div><dt>{t("Localisation", "Location", "Ubicación", "Sede")}</dt><dd>{legal.headquarters}</dd></div> : null}
            {site.interventionZones.length ? <div><dt>{t("Zones d'activité", "Areas of activity", "Zonas de actividad", "Zone di attività")}</dt><dd>{site.interventionZones.join(", ")}</dd></div> : null}
            <div><dt>{t("Pays", "Country", "País", "Paese")}</dt><dd>{t(site.country, site.en.country, site.es.country, site.it.country)}</dd></div>
          </dl>
          <p className="small muted mt-3">
            {t(
              "Les dons faits à l'entreprise pour Horizon Solidaire ne donnent droit à aucun reçu fiscal : 1782 Agro Business n'est ni une association ni une fondation.",
              "Donations made to the business for Horizon Solidaire do not entitle you to a tax receipt: 1782 Agro Business is neither an association nor a foundation.", "Las donaciones hechas a la empresa para Horizon Solidaire no dan derecho a ningún recibo fiscal: 1782 Agro Business no es ni una asociación ni una fundación.", "Le donazioni fatte all'impresa per Horizon Solidaire non danno diritto ad alcuna ricevuta fiscale: 1782 Agro Business non è né un'associazione né una fondazione.",
            )}
          </p>
        </div>
      </section>

      {partners.length > 0 ? (
        <section className="section" aria-labelledby="partenaires">
          <div className="container">
            <SectionHead eyebrow={t("Ils travaillent avec nous", "They work with us", "Trabajan con nosotros", "Lavorano con noi")} title={t("Nos partenaires", "Our partners", "Nuestros socios", "I nostri partner")} id="partenaires" />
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
          <p className="center mt-3"><Link href="/engagez-vous" className="link-arrow">{t("Partenariats et bénévolat", "Partnerships and volunteering", "Colaboraciones y voluntariado", "Partnership e volontariato")}</Link></p>
        </div>
      </section>
    </>
  );
}
