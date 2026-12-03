import Link from "next/link";
import { CategoryFilter } from "@/components/CategoryFilter";
import { EmptyState, Notice } from "@/components/Markers";
import { NewsCard, PageHero } from "@/components/ui";
import { getArticles, newsCategories, newsCategoryLabel } from "@/content/actualites";
import { i18n } from "@/i18n/server";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata() {
  const { locale, t } = await i18n();
  return pageMetadata({
    title: t("Actualités", "News", "Noticias", "Notizie"),
    description: t(
      "Les nouvelles de 1782 Agro Business : vie de l'exploitation, actions solidaires et annonces.",
      "News from 1782 Agro Business: life on the farm, solidarity actions and announcements.", "Las novedades de 1782 Agro Business: la vida de la explotación, las acciones solidarias y los anuncios.", "Le novità di 1782 Agro Business: vita dell'azienda agricola, azioni solidali e annunci.",
    ),
    path: "/actualites",
    locale,
  });
}

export default async function NewsPage() {
  const { locale, t } = await i18n();
  const articles = getArticles(locale);
  return (
    <>
      <PageHero
        title={t("Actualités", "News", "Noticias", "Notizie")}
        eyebrow={t("Nouvelles", "Updates", "Novedades", "Novità")}
        lead={t("Suivez la vie de l'exploitation et de nos actions solidaires.", "Follow life on the farm and our solidarity actions.", "Siga la vida de la explotación y de nuestras acciones solidarias.", "Segui la vita dell'azienda agricola e delle nostre azioni solidali.")}
        crumbs={[{ label: t("Actualités", "News", "Noticias", "Notizie") }]}
      />
      <section className="section">
        <div className="container">
          {articles.some((a) => a.isExample) ? (
            <div style={{ marginBottom: 24 }}>
              <Notice tone="warn" title={t("Articles de démonstration", "Sample articles", "Artículos de demostración", "Articoli dimostrativi")}>
                <p>{t("Les articles marqués « Exemple fictif » montrent la mise en page et ne relatent aucune action réelle.", "Articles marked “Fictional example” show the layout and do not describe any real action.", "Los artículos marcados como «Ejemplo ficticio» muestran el diseño de la página y no relatan ninguna acción real.", "Gli articoli contrassegnati come «Esempio fittizio» mostrano l'impaginazione e non raccontano alcuna azione reale.")}</p>
              </Notice>
            </div>
          ) : null}
          {articles.length > 0 ? (
            <CategoryFilter
              label={t("Filtrer par catégorie", "Filter by category", "Filtrar por categoría", "Filtra per categoria")}
              allLabel={t("Tout", "All", "Todo", "Tutto")}
              countLabel={t("élément(s) affiché(s)", "item(s) shown", "elemento(s) mostrado(s)", "elemento/i visualizzato/i")}
              categories={newsCategories.map((c) => ({ value: c, label: newsCategoryLabel(c, locale) }))}
              items={articles.map((a) => ({ key: a.slug, category: a.category, node: <NewsCard article={a} /> }))}
              emptyText={t("Aucune actualité dans cette catégorie pour le moment.", "No news in this category yet.", "Por el momento no hay noticias en esta categoría.", "Per il momento non ci sono notizie in questa categoria.")}
            />
          ) : (
            <EmptyState icon="calendar" title={t("Aucune actualité publiée pour le moment", "No news published yet", "Aún no se ha publicado ninguna noticia", "Nessuna notizia pubblicata per il momento")}>
              <p>
                {t("Les premières nouvelles seront publiées très prochainement. Une information à partager ?", "The first news will be published very soon. Something to share?", "Las primeras novedades se publicarán muy pronto. ¿Tiene alguna información que compartir?", "Le prime notizie saranno pubblicate a breve. Hai un'informazione da condividere?")}{" "}
                <Link href="/contact">{t("Écrivez-nous", "Write to us", "Escríbanos", "Scrivici")}</Link>.
              </p>
            </EmptyState>
          )}
        </div>
      </section>
    </>
  );
}
