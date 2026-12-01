import Link from "next/link";
import { Icon } from "@/components/Icon";
import { PageHero, ProgrammeCard } from "@/components/ui";
import { getBusinessActivities } from "@/content/programmes";
import { i18n } from "@/i18n/server";
import { pageMetadata } from "@/lib/seo";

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
