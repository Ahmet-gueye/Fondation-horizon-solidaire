import Link from "next/link";
import { notFound } from "next/navigation";
import { Icon } from "@/components/Icon";
import { Picture } from "@/components/Picture";
import { FicheCard, ProgrammeVisual, scheduleLabel } from "@/components/fiches";
import { PageHero } from "@/components/ui";
import { domainHref, getProgramme } from "@/content/programmes";
import { listPublicFiches } from "@/lib/fiches/repo";
import { publishedBudget, startDay, timing, type Fiche } from "@/lib/fiches/model";
import { formatFCFA } from "@/lib/format";
import { pageMetadata } from "@/lib/seo";
import { i18n } from "@/i18n/server";

type Kind = "metier" | "solidaire";

export async function domainMetadata(slug: string, kind: Kind) {
  const { locale } = await i18n();
  const p = getProgramme(slug, locale);
  if (!p || p.kind !== kind) return {};
  return pageMetadata({ title: p.title, description: p.summary, path: domainHref(p), locale });
}

/**
 * Chiffres du programme calculés à partir des fiches publiées par l'administration.
 * Rien n'est affiché tant qu'aucune donnée réelle n'existe : pas de mention « à compléter ».
 */
function overview(fiches: Fiche[]) {
  const active = fiches.filter((f) => ["a_venir", "en_cours"].includes(timing(f)));
  const regions = [...new Set(fiches.map((f) => f.zone.region.trim()).filter(Boolean))].sort((a, b) => a.localeCompare(b, "fr"));
  const next = fiches
    .filter((f) => timing(f) === "a_venir")
    .sort((a, b) => (startDay(a.schedule) ?? "").localeCompare(startDay(b.schedule) ?? ""))[0];
  const budgets = fiches.map((f) => publishedBudget(f.budget)).filter((b) => b !== null && b.planned !== null);
  const planned = budgets.length ? budgets.reduce((s, b) => s + (b!.planned ?? 0), 0) : null;
  return { active: active.length, regions, next, planned };
}

/** Page d'un domaine : activité de l'entreprise ou domaine d'intervention d'Horizon Solidaire. */
export async function DomainPage({ slug, kind }: { slug: string; kind: Kind }) {
  const { locale, t } = await i18n();
  const p = getProgramme(slug, locale);
  if (!p || p.kind !== kind) notFound();
  const social = kind === "solidaire";
  const parent = social ? { href: "/horizon-solidaire", label: "Horizon Solidaire" } : { href: "/nos-activites", label: t("Nos activités", "What we do", "Nuestras actividades", "Le nostre attività") };
  // Le bâtiment se traite sur devis ; les activités agricoles par commande ou demande de prix.
  const quote = p.slug === "batiment";
  const requestHref = `/contact?type=${quote ? "devis" : "commande"}&sujet=${encodeURIComponent(p.title)}`;
  const requestLabel = quote ? t("Demander un devis", "Request a quote", "Pedir un presupuesto", "Richiedi un preventivo") : t("Commande ou demande de prix", "Order or price request", "Pedido o consulta de precio", "Ordine o richiesta di prezzo");
  const primary = social
    ? { href: `/faire-un-don?domaine=${p.slug}`, icon: "heart", label: t("Soutenir ce domaine", "Support this area", "Apoyar este ámbito", "Sostieni questo ambito") }
    : { href: requestHref, icon: "mail", label: quote ? t("Demander un devis", "Request a quote", "Pedir un presupuesto", "Richiedi un preventivo") : t("Demander les disponibilités", "Ask what is available", "Consultar la disponibilidad", "Chiedi le disponibilità") };
  const fiches = (await listPublicFiches()).filter((f) => f.domain === p.slug);
  const o = overview(fiches);
  const zones = p.zones.length ? p.zones : o.regions;
  const photos = p.photos.filter((ph) => ph.consent);

  return (
    <>
      <PageHero title={p.title} eyebrow={parent.label} lead={p.summary} crumbs={[parent, { label: p.shortTitle }]}>
        <div className="hero-actions">
          <Link href={primary.href} className="btn btn-sun"><Icon name={primary.icon} />{primary.label}</Link>
        </div>
      </PageHero>

      <section className="section">
        <div className="container split" style={{ alignItems: "start" }}>
          <div className="prose">
            <h2>{social ? t("Notre objectif", "Our goal", "Nuestro objetivo", "Il nostro obiettivo") : t("Ce que nous faisons", "What we do", "Lo que hacemos", "Cosa facciamo")}</h2>
            <p>{p.objective}</p>
            {p.audiences.length ? (
              <>
                <h2>{t("Pour qui ?", "Who is it for?", "¿Para quién?", "Per chi?")}</h2>
                <ul className="chip-list">{p.audiences.map((a) => <li key={a}><Icon name="users" />{a}</li>)}</ul>
              </>
            ) : null}

            {p.services.length ? (
              <>
                <h2>{t("Nos prestations", "Our services", "Nuestros servicios", "I nostri servizi")}</h2>
                <ul className="chip-list">{p.services.map((a) => <li key={a}><Icon name={p.icon} />{a}</li>)}</ul>
              </>
            ) : null}

            <h2>{t("Réalisations", "Achievements", "Realizaciones", "Realizzazioni")}</h2>
            {p.activities.length ? (
              <ul lang="fr">{p.activities.map((a) => <li key={a}>{a}</li>)}</ul>
            ) : fiches.length ? (
              <ul className="action-list">
                {fiches.slice(0, 6).map((f) => (
                  <li key={f.id}>
                    <Link href={`/activites/${f.slug}`}>{f.title}</Link>
                    <span className="small muted">{f.schedule.kind !== "a_definir" ? scheduleLabel(f.schedule, locale) : f.summary}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p>
                {t(
                  social ? "Les actions et campagnes de ce domaine seront présentées ici avec leurs dates, leur lieu, leurs photos et, une fois validés, leurs objectifs de collecte et leurs résultats." : quote ? "Les chantiers réalisés seront présentés ici avec leurs dates, leur lieu et leurs photos, dès leur publication." : "Les travaux, récoltes et événements de cette activité seront présentés ici avec leurs dates, leur lieu et leurs photos, dès leur publication.",
                  social ? "The actions and campaigns in this area will be shown here with their dates, place, photos and, once validated, their fundraising goals and results." : quote ? "Completed projects will be shown here with their dates, place and photos, as soon as they are published." : "The work, harvests and events of this activity will be shown here with their dates, place and photos, as soon as they are published.", social ? "Las acciones y campañas de este ámbito se presentarán aquí con sus fechas, su lugar, sus fotos y, una vez validados, sus objetivos de recaudación y sus resultados." : quote ? "Las obras realizadas se presentarán aquí con sus fechas, su lugar y sus fotos, en cuanto se publiquen." : "Las labores, cosechas y eventos de esta actividad se presentarán aquí con sus fechas, su lugar y sus fotos, en cuanto se publiquen.", social ? "Le azioni e le campagne di questo ambito saranno presentate qui con date, luogo, foto e, una volta convalidati, obiettivi di raccolta e risultati." : quote ? "I cantieri realizzati saranno presentati qui con date, luogo e foto, non appena pubblicati." : "I lavori, i raccolti e gli eventi di questa attività saranno presentati qui con date, luogo e foto, non appena pubblicati.",
                )}
              </p>
            )}

            {p.verifiedResults.length ? (
              <>
                <h2>{t("Résultats vérifiés", "Verified results", "Resultados verificados", "Risultati verificati")}</h2>
                <ul lang="fr">{p.verifiedResults.map((r) => <li key={r}>{r}</li>)}</ul>
              </>
            ) : null}
          </div>

          <aside className="stack">
            {photos.length ? (
              photos.map((ph) => (
                <figure key={ph.src} className="mt-0">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={ph.src} alt={ph.alt} loading="lazy" style={{ borderRadius: 14 }} />
                  {ph.caption ? <figcaption className="small muted">{ph.caption}</figcaption> : null}
                </figure>
              ))
            ) : p.cover ? (
              <div className="rounded-media"><Picture image={{ ...p.cover, isIllustration: true }} ratio="4 / 3" /></div>
            ) : (
              <ProgrammeVisual programme={p} ratio="4 / 3" />
            )}

            <div className="summary">
              <div className="row-wrap" style={{ gap: 12, marginBottom: 14, flexWrap: "nowrap" }}>
                <div className={`icon-tile accent-${p.accent}`}><Icon name={p.icon} /></div>
                <h2 style={{ fontSize: "1.2rem", margin: 0 }}>{fiches.length ? t("En bref", "At a glance", "En resumen", "In breve") : social ? t("Agir avec nous", "Get involved", "Actuar con nosotros", "Agisci con noi") : quote ? t("Votre projet", "Your project", "Su proyecto", "Il tuo progetto") : t("Acheter ou s'informer", "Buy or ask", "Comprar o informarse", "Acquistare o informarsi")}</h2>
              </div>
              {fiches.length ? (
                <dl>
                  <div><dt>{t("Fiches publiées", "Published pages", "Fichas publicadas", "Schede pubblicate")}</dt><dd>{fiches.length}</dd></div>
                  {o.active ? <div><dt>{t("En cours ou à venir", "In progress or upcoming", "En curso o próximamente", "In corso o in programma")}</dt><dd>{o.active}</dd></div> : null}
                  {zones.length ? <div><dt>{zones.length > 1 ? t("Régions", "Regions", "Regiones", "Regioni") : t("Région", "Region", "Región", "Regione")}</dt><dd>{zones.join(", ")}</dd></div> : null}
                  {o.next ? <div><dt>{t("Prochaine date", "Next date", "Próxima fecha", "Prossima data")}</dt><dd>{scheduleLabel(o.next.schedule, locale)}</dd></div> : null}
                  {p.timeline ? <div><dt>{t("Calendrier", "Timeline", "Calendario", "Calendario")}</dt><dd>{p.timeline}</dd></div> : null}
                  {p.budget !== null ? <div><dt>{t("Budget", "Budget", "Presupuesto", "Budget")}</dt><dd>{formatFCFA(p.budget, locale)}</dd></div> : o.planned !== null ? <div><dt>{t("Budget prévisionnel validé", "Validated planned budget", "Presupuesto previsto validado", "Budget previsionale convalidato")}</dt><dd>{formatFCFA(o.planned, locale)}</dd></div> : null}
                </dl>
              ) : (
                <p className="small">
                  {t(
                    social ? "Vous souhaitez soutenir ce domaine, signaler un besoin ou proposer un partenariat ? Écrivez-nous ou appelez-nous." : quote ? "Un projet de construction, de rénovation ou de dépannage ? Décrivez-le-nous pour recevoir un devis." : "Vous souhaitez connaître les disponibilités, passer commande ou proposer un partenariat ? Écrivez-nous ou appelez-nous.",
                    social ? "Would you like to support this area, report a need or suggest a partnership? Write to us or call us." : quote ? "A construction, renovation or repair project? Describe it to us to receive a quote." : "Would you like to know what is available, place an order or suggest a partnership? Write to us or call us.", social ? "¿Desea apoyar este ámbito, informar de una necesidad o proponer una colaboración? Escríbanos o llámenos." : quote ? "¿Un proyecto de construcción, reforma o reparación? Descríbanoslo para recibir un presupuesto." : "¿Desea conocer la disponibilidad, hacer un pedido o proponer una colaboración? Escríbanos o llámenos.", social ? "Vuoi sostenere questo ambito, segnalare un bisogno o proporre una partnership? Scrivici o chiamaci." : quote ? "Un progetto di costruzione, ristrutturazione o riparazione? Descrivicelo per ricevere un preventivo." : "Vuoi conoscere le disponibilità, fare un ordine o proporre una partnership? Scrivici o chiamaci.",
                  )}
                </p>
              )}
              <div className="stack" style={{ gap: 8 }}>
                {social ? (
                  <Link href={`/faire-un-don?domaine=${p.slug}`} className="btn btn-outline btn-block"><Icon name="heart" />{t("Faire un don", "Donate", "Hacer una donación", "Fai una donazione")}</Link>
                ) : (
                  <Link href={requestHref} className="btn btn-outline btn-block"><Icon name="mail" />{requestLabel}</Link>
                )}
                <Link href={`/contact?type=partenariat&sujet=${encodeURIComponent(p.title)}`} className="btn btn-outline btn-block"><Icon name="handshake" />{t("Proposer un partenariat", "Suggest a partnership", "Proponer una colaboración", "Proporre una partnership")}</Link>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {p.illustrations.length > 0 ? (
        <section className="section" aria-labelledby="en-images">
          <div className="container">
            <h2 id="en-images">{t("En images", "In pictures", "En imágenes", "In immagini")}</h2>
            <p className="muted">{t("Images d'illustration de l'activité : elles ne montrent pas l'exploitation ni des réalisations de l'entreprise.", "Illustrative images of this activity: they do not show the farm or the company's own work.", "Imágenes ilustrativas de la actividad: no muestran la explotación ni trabajos realizados por la empresa.", "Immagini illustrative dell'attività: non mostrano l'azienda agricola né lavori realizzati dall'impresa.")}</p>
            <div className={`grid ${p.illustrations.length > 3 ? "grid-4" : "grid-3"} mt-3`}>
              {p.illustrations.map((img) => <div key={img.src} className="rounded-media"><Picture image={{ ...img, isIllustration: true }} ratio="4 / 3" /></div>)}
            </div>
          </div>
        </section>
      ) : null}

      {fiches.length > 0 ? (
        <section className="section section-warm" aria-labelledby="projets-programme">
          <div className="container">
            <h2 id="projets-programme">{social ? t("Actions et campagnes", "Actions and campaigns", "Acciones y campañas", "Azioni e campagne") : t("Réalisations de cette activité", "Achievements in this activity", "Realizaciones de esta actividad", "Realizzazioni di questa attività")}</h2>
            <div className="grid grid-3 mt-3">
              {fiches.map((f) => <FicheCard key={f.id} fiche={f} />)}
            </div>
            <p className="mt-4 row-wrap">
              <Link href={`/activites?domaine=${p.slug}`} className="btn btn-outline">{t("Tout voir", "See all", "Ver todo", "Vedi tutto")}</Link>
            </p>
          </div>
        </section>
      ) : null}
    </>
  );
}
