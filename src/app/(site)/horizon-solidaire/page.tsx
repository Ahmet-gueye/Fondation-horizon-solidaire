import Image from "next/image";
import Link from "next/link";
import { FicheCard } from "@/components/fiches";
import { Icon } from "@/components/Icon";
import { EmptyState, Notice } from "@/components/Markers";
import { DonateBand, PageHero, ProgrammeCard, SectionHead } from "@/components/ui";
import { site } from "@/config/site";
import { getSolidarityDomains, isSolidarityDomain } from "@/content/programmes";
import { i18n } from "@/i18n/server";
import { listPublicFiches } from "@/lib/fiches/repo";
import { timing } from "@/lib/fiches/model";
import { pageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export async function generateMetadata() {
  const { locale, t } = await i18n();
  return pageMetadata({
    title: t("Horizon Solidaire, nos actions sociales", "Horizon Solidaire, our social actions"),
    description: t(
      "Horizon Solidaire, le programme d'actions sociales de 1782 Agro Business au Sénégal : domaines d'intervention, campagnes en cours, objectifs et résultats.",
      "Horizon Solidaire, the social action programme of 1782 Agro Business in Senegal: areas of action, current campaigns, goals and results.",
    ),
    path: "/horizon-solidaire",
    locale,
  });
}

/** Vitrine du programme social Horizon Solidaire (initiative de l'entreprise, pas une fondation enregistrée). */
export default async function HorizonSolidairePage() {
  const { locale, t } = await i18n();
  const en = locale === "en";
  const domains = getSolidarityDomains(locale);
  const fiches = (await listPublicFiches()).filter((f) => isSolidarityDomain(f.domain) || f.type === "campagne");
  const current = fiches.filter((f) => f.type === "campagne" && timing(f) !== "passe");
  const done = fiches.filter((f) => !current.includes(f));

  return (
    <>
      <PageHero
        title={t("Nos actions sociales : Horizon Solidaire", "Our social actions: Horizon Solidaire")}
        eyebrow={en ? site.programme.taglineEn : site.programme.tagline}
        lead={t(
          "Horizon Solidaire est le programme d'actions sociales porté par 1782 Agro Business pour soutenir les populations vulnérables au Sénégal.",
          "Horizon Solidaire is the social action programme run by 1782 Agro Business to support vulnerable people in Senegal.",
        )}
        crumbs={[{ label: "Horizon Solidaire" }]}
      >
        <div className="hero-actions">
          <Link href="/faire-un-don" className="btn btn-sun"><Icon name="heart" />{t("Soutenir nos actions", "Support our actions")}</Link>
          <a href="#campagnes" className="btn btn-outline">{t("Campagnes en cours", "Current campaigns")}</a>
        </div>
      </PageHero>

      <section className="section" aria-labelledby="programme">
        <div className="container split">
          <div className="reveal">
            <p className="eyebrow">{t("Le programme", "The programme")}</p>
            <h2 id="programme">{t("Une initiative sociale de 1782 Agro Business", "A social initiative of 1782 Agro Business")}</h2>
            <p>
              {t(
                "Une entreprise peut aussi agir pour les personnes qui l'entourent. Avec Horizon Solidaire, 1782 Agro Business consacre du temps, des moyens et les dons reçus à des actions concrètes auprès des familles, des enfants et des communautés vulnérables.",
                "A business can also act for the people around it. Through Horizon Solidaire, 1782 Agro Business devotes time, resources and the donations it receives to practical actions for families, children and vulnerable communities.",
              )}
            </p>
            <Notice tone="info" title={t("À savoir", "Please note")}>
              <p className="mb-0">
                {t(
                  "Horizon Solidaire n'est pas une fondation enregistrée : c'est une initiative de l'entreprise individuelle 1782 Agro Business, qui reçoit les contributions. Les dons ne donnent droit à aucun reçu fiscal.",
                  "Horizon Solidaire is not a registered foundation: it is an initiative of the sole proprietorship 1782 Agro Business, which receives the contributions. Donations do not entitle you to a tax receipt.",
                )}
              </p>
            </Notice>
          </div>
          <div className="center reveal">
            <Image src={site.programme.emblem.src} alt={t("Emblème d'Horizon Solidaire, tiré du logo officiel", "Horizon Solidaire emblem, taken from the official logo")} width={220} height={220} className="emblem-round" />
          </div>
        </div>
      </section>

      <section className="section section-warm" aria-labelledby="domaines">
        <div className="container">
          <SectionHead
            eyebrow={t("Domaines d'intervention", "Areas of action")}
            title={t(`${domains.length} domaines pour agir là où c'est utile`, `${domains.length} areas where help is needed`)}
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
            eyebrow={t("Campagnes", "Campaigns")}
            title={t("Campagnes en cours", "Current campaigns")}
            id="campagnes-title"
            lead={t("Chaque campagne indique son objectif de collecte et les montants déjà réunis, une fois vérifiés.", "Each campaign shows its fundraising goal and the amounts raised so far, once checked.")}
          />
          {current.length > 0 ? (
            <div className="grid grid-3">{current.map((f) => <FicheCard key={f.id} fiche={f} />)}</div>
          ) : (
            <EmptyState icon="heart" title={t("Aucune campagne en cours pour le moment", "No campaign under way at the moment")}>
              <p>{t("Les campagnes apparaîtront ici dès leur lancement. Vous pouvez déjà soutenir le programme dans son ensemble.", "Campaigns will appear here as soon as they are launched. You can already support the programme as a whole.")}</p>
              <Link href="/faire-un-don" className="btn btn-sun mt-2"><Icon name="heart" />{t("Faire un don", "Donate")}</Link>
            </EmptyState>
          )}
        </div>
      </section>

      {done.length > 0 ? (
        <section className="section section-warm" aria-labelledby="realisees">
          <div className="container">
            <SectionHead eyebrow={t("Résultats", "Results")} title={t("Actions menées", "Actions carried out")} id="realisees" />
            <div className="grid grid-3">{done.map((f) => <FicheCard key={f.id} fiche={f} />)}</div>
          </div>
        </section>
      ) : null}

      <section className="section" aria-labelledby="suivi-title">
        <div className="container container-narrow">
          <SectionHead eyebrow={t("Transparence", "Transparency")} title={t("Comment les dons sont suivis", "How donations are tracked")} id="suivi-title" />
          <ol className="steps reveal">
            <li><h3>{t("Réception", "Receipt")}</h3><p>{t("Un don n'est compté qu'une fois le versement constaté sur le compte de l'entreprise.", "A donation only counts once the payment appears in the business account.")}</p></li>
            <li><h3>{t("Registre à part", "Separate register")}</h3><p>{t("Chaque don reçoit une référence dans un registre tenu à part des ventes, avec son justificatif. Il n'est jamais effacé.", "Each donation gets a reference in a register kept apart from sales, with its supporting record. It is never deleted.")}</p></li>
            <li><h3>{t("Utilisation", "Use")}</h3><p>{t("Les dons servent uniquement aux actions d'Horizon Solidaire : la campagne choisie, ou à défaut les besoins prioritaires.", "Donations are used only for Horizon Solidaire actions: the chosen campaign, or otherwise the most pressing needs.")}</p></li>
            <li><h3>{t("Compte rendu", "Reporting")}</h3><p>{t("Les montants collectés, les dépenses et les résultats sont publiés sur la page Transparence.", "Amounts raised, spending and results are published on the Transparency page.")}</p></li>
          </ol>
          <p className="center mt-3"><Link href="/transparence" className="link-arrow">{t("Voir la transparence financière", "See financial transparency")}</Link></p>
        </div>
      </section>

      <section className="section-tight"><div className="container"><DonateBand /></div></section>
    </>
  );
}
