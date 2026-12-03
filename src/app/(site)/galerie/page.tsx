import { CategoryFilter } from "@/components/CategoryFilter";
import { ExampleBadge, EmptyState, MediaSlot, Notice } from "@/components/Markers";
import { PageHero } from "@/components/ui";
import { Picture } from "@/components/Picture";
import { galleryCategories, galleryCategoryLabel, getGalleryItems, type GalleryItem } from "@/content/galerie";
import type { Locale, T } from "@/i18n";
import { i18n } from "@/i18n/server";
import { formatDate } from "@/lib/format";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata() {
  const { locale, t } = await i18n();
  return pageMetadata({
    title: t("Galerie", "Gallery", "Galería", "Galleria"),
    description: t(
      "Photos et vidéos de l'exploitation 1782 Agro Business et de ses actions solidaires, publiées avec le consentement des personnes.",
      "Photos and videos of the 1782 Agro Business farm and its solidarity actions, published with the consent of the people shown.", "Fotos y vídeos de la explotación de 1782 Agro Business y de sus acciones solidarias, publicados con el consentimiento de las personas.", "Foto e video dell'azienda agricola 1782 Agro Business e delle sue azioni solidali, pubblicati con il consenso delle persone.",
    ),
    path: "/galerie",
    locale,
  });
}

function Item({ item, locale, t }: { item: GalleryItem; locale: Locale; t: T }) {
  return (
    <figure className="reveal">
      {item.src && item.type === "photo" ? (
        <Picture image={{ src: item.src, alt: item.alt, isIllustration: item.isIllustration }} ratio="4 / 3" caption={false} />
      ) : item.src && item.type === "video" && item.src.endsWith(".mp4") ? (
        <video controls preload="none" playsInline poster={item.poster} aria-label={item.alt} style={{ aspectRatio: "16 / 9", width: "100%", background: "#0b4228" }}>
          <source src={item.src} type="video/mp4" />
        </video>
      ) : item.src && item.type === "video" ? (
        <iframe src={item.src} title={item.alt} loading="lazy" allow="encrypted-media; picture-in-picture" allowFullScreen style={{ aspectRatio: "16 / 9", width: "100%", border: 0 }} />
      ) : (
        <MediaSlot label={item.type === "video" ? t("Vidéo à fournir", "Video to come", "Vídeo pendiente", "Video da fornire") : t("Photo à fournir", "Photo to come", "Foto pendiente", "Foto da fornire")} kind={item.type === "video" ? "video" : "image"} />
      )}
      <figcaption>
        <span className="row-wrap">
          {item.isExample && !item.src ? <ExampleBadge label={t("Emplacement", "Placeholder", "Espacio reservado", "Segnaposto")} /> : null}
          <span className="badge">{galleryCategoryLabel(item.category, locale)}</span>
          {item.isIllustration && !item.isExample ? <span className="badge badge-sun">{t("Illustration", "Illustration", "Ilustración", "Illustrazione")}</span> : null}
        </span>
        <span>{item.caption}</span>
        {item.author ? (
          <span className="muted small">
            {t("Photo :", "Photo:", "Foto:", "Foto:")} {item.page ? <a href={item.page} target="_blank" rel="noopener noreferrer">{item.author} / {item.source}</a> : item.author}.{" "}
            {t("Ne représente pas l'exploitation.", "Does not show the farm.", "No representa la explotación.", "Non rappresenta l'azienda agricola.")}
          </span>
        ) : null}
        {item.place || item.date ? (
          <span className="muted small">{[item.place, item.date ? formatDate(item.date, locale) : null].filter(Boolean).join(" · ")}</span>
        ) : null}
      </figcaption>
    </figure>
  );
}

export default async function GalleryPage() {
  const { locale, t } = await i18n();
  const items = getGalleryItems(locale);
  return (
    <>
      <PageHero
        title={t("Galerie", "Gallery", "Galería", "Galleria")}
        eyebrow={t("En images", "In pictures", "En imágenes", "In immagini")}
        lead={t(
          "Photos et vidéos de nos actions. Nous publions uniquement des images dont nous avons les droits et, pour toute personne reconnaissable, son consentement.",
          "Photos and videos of our work. We only publish images we have the rights to and, for anyone who can be recognised, their consent.", "Fotos y vídeos de nuestras acciones. Solo publicamos imágenes sobre las que tenemos los derechos y, para cualquier persona reconocible, con su consentimiento.", "Foto e video delle nostre azioni. Pubblichiamo solo immagini di cui abbiamo i diritti e, per ogni persona riconoscibile, con il suo consenso.",
        )}
        crumbs={[{ label: t("Galerie", "Gallery", "Galería", "Galleria") }]}
      />
      <section className="section">
        <div className="container">
          <div style={{ marginBottom: 24 }}>
            <Notice tone="info" title={t("Notre engagement sur l'image", "Our commitment on images", "Nuestro compromiso con la imagen", "Il nostro impegno sull'immagine")}>
              <p>
                {t(
                  "Aucune photo identifiable d'un mineur ou d'un bénéficiaire n'est publiée sans consentement approprié (et celui des parents ou tuteurs pour les mineurs). Lieux et dates ne sont indiqués que lorsqu'ils sont connus.",
                  "No identifiable photo of a minor or of a person we support is published without proper consent (and that of parents or guardians for minors). Places and dates are only given when they are known.", "No se publica ninguna foto en la que se pueda identificar a un menor o a un beneficiario sin el consentimiento adecuado (y el de los padres o tutores en el caso de los menores). Los lugares y las fechas solo se indican cuando se conocen.", "Nessuna foto in cui sia identificabile un minore o un beneficiario viene pubblicata senza un consenso adeguato (e quello dei genitori o tutori per i minori). Luoghi e date sono indicati solo quando sono noti.",
                )}
              </p>
              <p>
                {t(
                  "Les images actuellement affichées sont des illustrations libres de droits (Unsplash, Pexels) : elles ne montrent pas l'exploitation et seront remplacées par ses propres photos.",
                  "The images currently shown are royalty-free illustrations (Unsplash, Pexels): they do not show the farm and will be replaced by its own photos.", "Las imágenes que se muestran actualmente son ilustraciones libres de derechos (Unsplash, Pexels): no muestran la explotación y se sustituirán por sus propias fotos.", "Le immagini attualmente visualizzate sono illustrazioni libere da diritti (Unsplash, Pexels): non mostrano l'azienda agricola e saranno sostituite dalle sue foto.",
                )}
              </p>
            </Notice>
          </div>
          {items.length > 0 ? (
            <CategoryFilter
              label={t("Filtrer la galerie", "Filter the gallery", "Filtrar la galería", "Filtra la galleria")}
              allLabel={t("Tout", "All", "Todo", "Tutto")}
              countLabel={t("élément(s) affiché(s)", "item(s) shown", "elemento(s) mostrado(s)", "elemento/i visualizzato/i")}
              categories={galleryCategories.map((c) => ({ value: c, label: galleryCategoryLabel(c, locale) }))}
              gridClass="gallery"
              emptyText={t("Aucun élément dans cette catégorie pour le moment.", "Nothing in this category yet.", "Por el momento no hay ningún elemento en esta categoría.", "Per il momento non ci sono elementi in questa categoria.")}
              items={items.map((i) => ({ key: i.id, category: i.category, node: <Item item={i} locale={locale} t={t} /> }))}
            />
          ) : (
            <EmptyState icon="image" title={t("La galerie sera bientôt enrichie", "The gallery will be filled soon", "La galería se ampliará pronto", "La galleria sarà presto arricchita")}>
              <p>{t("Les premières photos et vidéos seront publiées après validation des droits et consentements.", "The first photos and videos will be published once rights and consents have been checked.", "Las primeras fotos y vídeos se publicarán tras validar los derechos y los consentimientos.", "Le prime foto e i primi video saranno pubblicati dopo la verifica dei diritti e dei consensi.")}</p>
            </EmptyState>
          )}
        </div>
      </section>
    </>
  );
}
