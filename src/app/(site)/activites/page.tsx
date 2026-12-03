import Link from "next/link";
import { FicheCard } from "@/components/fiches";
import { EmptyState } from "@/components/Markers";
import { DonateBand, PageHero, ProgrammeCard } from "@/components/ui";
import { getPublicProgrammes } from "@/content/programmes";
import { listPublicFiches } from "@/lib/fiches/repo";
import { ficheTypes, ficheTypesByLocale, timing, type FicheType } from "@/lib/fiches/model";
import { pageMetadata } from "@/lib/seo";
import { i18n } from "@/i18n/server";

export const dynamic = "force-dynamic";

export async function generateMetadata() {
  const { locale, t } = await i18n();
  return pageMetadata({
    title: t("Réalisations", "Achievements", "Realizaciones", "Realizzazioni"),
    description: t(
      "Travaux, récoltes, événements et actions solidaires de 1782 Agro Business au Sénégal : lieux, dates et calendrier.",
      "Work, harvests, events and solidarity actions of 1782 Agro Business in Senegal: places, dates and schedule.", "Obras, cosechas, eventos y acciones solidarias de 1782 Agro Business en Senegal: lugares, fechas y calendario.", "Lavori, raccolti, eventi e azioni solidali di 1782 Agro Business in Senegal: luoghi, date e calendario.",
    ),
    path: "/activites",
    locale,
  });
}

type SP = Record<string, string | string[] | undefined>;
const one = (v: string | string[] | undefined) => (typeof v === "string" ? v : "");

export default async function ActivitiesPage({ searchParams }: { searchParams: Promise<SP> }) {
  const sp = await searchParams;
  const { locale, t } = await i18n();
  const all = await listPublicFiches();
  const programmes = getPublicProgrammes(locale);
  const types = ficheTypesByLocale[locale];
  const type = one(sp.type);
  const domaine = one(sp.domaine);
  const region = one(sp.region);
  const statut = one(sp.statut);

  const fiches = all.filter((f) => {
    if (type && f.type !== type) return false;
    if (domaine && f.domain !== domaine) return false;
    if (region && f.zone.region !== region) return false;
    if (statut === "a_venir" && timing(f) !== "a_venir") return false;
    if (statut === "en_cours" && timing(f) !== "en_cours") return false;
    if (statut === "passe" && timing(f) !== "passe") return false;
    return true;
  });
  // Les régions proposées sont celles des fiches publiées (aucune zone inventée).
  const regions = [...new Set(all.map((f) => f.zone.region).filter(Boolean))].sort((a, b) => a.localeCompare(b, "fr"));
  const filtered = Boolean(type || domaine || region || statut);

  return (
    <>
      <PageHero
        title={t("Nos réalisations", "Our achievements", "Nuestras realizaciones", "Le nostre realizzazioni")}
        eyebrow={t("Réalisations", "Achievements", "Realizaciones", "Realizzazioni")}
        lead={t(
          "Travaux, récoltes, événements, campagnes et actions d'Horizon Solidaire : où, quand, avec leurs photos, vidéos et comptes rendus. Voir aussi la galerie.",
          "Work, harvests, events, campaigns and Horizon Solidaire actions: where, when, with their photos, videos and reports. See also the gallery.", "Obras, cosechas, eventos, campañas y acciones de Horizon Solidaire: dónde, cuándo, con sus fotos, vídeos e informes. Consulte también la galería.", "Lavori, raccolti, eventi, campagne e azioni di Horizon Solidaire: dove, quando, con foto, video e resoconti. Guarda anche la galleria.",
        )}
        crumbs={[{ label: t("Réalisations", "Achievements", "Realizaciones", "Realizzazioni") }]}
      >
        <div className="hero-actions"><Link href="/galerie" className="btn btn-outline">{t("Voir la galerie photos et vidéos", "See the photo and video gallery", "Ver la galería de fotos y vídeos", "Guarda la galleria di foto e video")}</Link></div>
      </PageHero>
      <section className="section">
        <div className="container">
          {all.length > 0 ? (
            <form className="filters filters-4" method="get" role="search" aria-label={t("Filtrer les activités et campagnes", "Filter activities and campaigns", "Filtrar las actividades y campañas", "Filtra le attività e le campagne")}>
              <div className="field">
                <label htmlFor="f-type">{t("Type", "Type", "Tipo", "Tipo")}</label>
                <select id="f-type" name="type" defaultValue={type}>
                  <option value="">{t("Tous", "All", "Todos", "Tutti")}</option>
                  {(Object.entries(types) as [FicheType, string][]).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
                </select>
              </div>
              <div className="field">
                <label htmlFor="f-domaine">{t("Domaine", "Area", "Ámbito", "Ambito")}</label>
                <select id="f-domaine" name="domaine" defaultValue={domaine}>
                  <option value="">{t("Tous", "All", "Todos", "Tutti")}</option>
                  {programmes.map((p) => <option key={p.slug} value={p.slug}>{p.shortTitle}</option>)}
                </select>
              </div>
              <div className="field">
                <label htmlFor="f-region">{t("Zone", "Region", "Zona", "Zona")}</label>
                <select id="f-region" name="region" defaultValue={region}>
                  <option value="">{t("Toutes", "All", "Todas", "Tutte")}</option>
                  {regions.map((r) => <option key={r} value={r}>{r}</option>)}
                </select>
              </div>
              <div className="field">
                <label htmlFor="f-statut">{t("Statut", "Status", "Estado", "Stato")}</label>
                <select id="f-statut" name="statut" defaultValue={statut}>
                  <option value="">{t("Tous", "All", "Todos", "Tutti")}</option>
                  <option value="a_venir">{t("À venir", "Upcoming", "Próximamente", "In programma")}</option>
                  <option value="en_cours">{t("En cours", "In progress", "En curso", "In corso")}</option>
                  <option value="passe">{t("Terminés ou passés", "Completed or past", "Terminados o pasados", "Conclusi o passati")}</option>
                </select>
              </div>
              <div className="row-wrap filters-actions">
                <button type="submit" className="btn btn-sm">{t("Filtrer", "Filter", "Filtrar", "Filtra")}</button>
                {filtered ? <Link href="/activites" className="btn btn-outline btn-sm">{t("Tout afficher", "Show all", "Mostrar todo", "Mostra tutto")}</Link> : null}
              </div>
            </form>
          ) : null}

          {fiches.length > 0 ? (
            <>
              <p className="muted" role="status">{fiches.length} {fiches.length > 1 ? t("résultats", "results", "resultados", "risultati") : t("résultat", "result", "resultado", "risultato")}</p>
              <div className="grid grid-3">
                {fiches.map((f) => <FicheCard key={f.id} fiche={f} />)}
              </div>
            </>
          ) : filtered ? (
            <EmptyState icon="calendar" title={t("Aucun résultat pour ces filtres", "No results for these filters", "Ningún resultado para estos filtros", "Nessun risultato per questi filtri")}>
              <p>{t("Essayez d'élargir votre recherche.", "Try widening your search.", "Pruebe a ampliar su búsqueda.", "Prova ad ampliare la ricerca.")}</p>
            </EmptyState>
          ) : (
            <>
              <p className="lead">{t("Découvrez nos activités : chaque nouvelle du terrain y sera rattachée.", "Discover what we do: each update from the field will be linked to one of these areas.", "Descubra nuestras actividades: cada novedad sobre el terreno se vinculará a ellas.", "Scopri le nostre attività: ogni notizia dal campo verrà collegata qui.")}</p>
              <div className="grid grid-3 mt-3">
                {programmes.map((p) => <ProgrammeCard key={p.slug} programme={p} />)}
              </div>
            </>
          )}
        </div>
      </section>
      <section className="section-tight">
        <div className="container"><DonateBand /></div>
      </section>
    </>
  );
}
