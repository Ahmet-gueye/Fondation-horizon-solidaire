import type { Locale } from "@/i18n";
import { localizeImage, stock, type StockImage } from "./images";

/**
 * Domaines d'activité de 1782 Agro Business, plus le domaine « Actions solidaires ».
 *
 * Ce sont aussi les « domaines » proposés dans l'administration pour classer les fiches
 * (activités, événements, projets, campagnes) : changer un `slug` détache les fiches existantes.
 *
 * Les textes restent volontairement généraux : aucun chiffre, aucune culture précise, aucun lieu
 * n'est affiché tant que l'exploitant ne les a pas fournis. Les détails réels (zones, calendrier,
 * budget, résultats) se remplissent à partir des fiches publiées dans l'administration.
 *
 * `kind: "metier"` = activité commerciale (page « Nos activités ») ;
 * `kind: "solidaire"` = actions solidaires financées par des dons (page « Actions solidaires »).
 * `confirmed: false` = domaine masqué du site public.
 */

export type Programme = {
  slug: string;
  kind: "metier" | "solidaire";
  title: string;
  shortTitle: string;
  icon: "culture" | "elevage" | "maraichage" | "panier" | "solidarite";
  accent: "green" | "sun" | "blue" | "red" | "teal";
  summary: string;
  objective: string;
  audiences: string[];
  zones: string[];
  activities: string[];
  timeline: string | null;
  budget: number | null; // en FCFA
  verifiedResults: string[];
  photos: { src: string; alt: string; caption?: string; consent: boolean }[];
  /** Image d'illustration libre de droits (pas une photo de l'exploitation). */
  cover: StockImage | null;
  confirmed: boolean;
};

const empty = { audiences: [], zones: [], activities: [], timeline: null, budget: null, verifiedResults: [], photos: [] };

export const programmes: Programme[] = [
  {
    slug: "cultures",
    kind: "metier",
    title: "Cultures",
    shortTitle: "Cultures",
    icon: "culture",
    accent: "green",
    summary: "Des cultures de saison, travaillées au champ puis récoltées et proposées à la vente.",
    objective:
      "Produire et vendre des récoltes de qualité, au rythme des saisons. Les cultures pratiquées, les surfaces et les périodes de récolte seront précisées ici à partir des informations de l'exploitation.",
    ...empty,
    cover: stock.agricultrices,
    confirmed: true,
  },
  {
    slug: "maraichage",
    kind: "metier",
    title: "Culture maraîchère",
    shortTitle: "Maraîchage",
    icon: "maraichage",
    accent: "sun",
    summary: "Des légumes cultivés en maraîchage, récoltés frais pour les particuliers et les revendeurs.",
    objective:
      "Fournir des légumes frais, récoltés au bon moment. Les légumes disponibles et les saisons de vente seront précisés ici à partir des informations de l'exploitation.",
    ...empty,
    // Pas de photo libre de droits de maraîchage sénégalais vérifiée pour l'instant : visuel à icône.
    cover: null,
    confirmed: true,
  },
  {
    slug: "elevage",
    kind: "metier",
    title: "Élevage et vente de bétail",
    shortTitle: "Bétail",
    icon: "elevage",
    accent: "red",
    summary: "Un élevage suivi au quotidien et la vente de bétail, sur demande ou selon les disponibilités.",
    objective:
      "Élever et vendre du bétail en bonne santé. Les espèces, les disponibilités et les conditions de vente sont communiquées sur demande : contactez-nous pour connaître les animaux disponibles.",
    ...empty,
    cover: null,
    confirmed: true,
  },
  {
    slug: "autres-activites",
    kind: "metier",
    title: "Autres activités agricoles",
    shortTitle: "Autres activités",
    icon: "panier",
    accent: "teal",
    summary: "Des activités complémentaires de l'exploitation, présentées ici au fil de leur lancement.",
    objective:
      "Diversifier l'exploitation avec d'autres activités agricoles. Chacune sera présentée ici dès qu'elle sera lancée.",
    ...empty,
    cover: null,
    confirmed: true,
  },
  {
    slug: "actions-solidaires",
    kind: "solidaire",
    title: "Actions solidaires",
    shortTitle: "Solidarité",
    icon: "solidarite",
    accent: "blue",
    summary: "Des actions d'entraide menées autour de l'exploitation, financées par des dons suivis à part des ventes.",
    objective:
      "Mettre une partie de l'activité au service de la communauté. Chaque action est présentée avec son lieu, ses dates et, une fois validé, son budget ; les dons reçus sont enregistrés un par un.",
    ...empty,
    cover: stock.reunion,
    confirmed: true,
  },
];

/** Traductions anglaises des textes de présentation. */
const programmesEn: Record<string, Pick<Programme, "title" | "shortTitle" | "summary" | "objective" | "audiences">> = {
  cultures: {
    title: "Crops",
    shortTitle: "Crops",
    summary: "Seasonal crops, grown in the field, then harvested and offered for sale.",
    objective:
      "Growing and selling quality harvests, following the seasons. The crops grown, the areas farmed and the harvest periods will be listed here from the farm's own information.",
    audiences: [],
  },
  maraichage: {
    title: "Market gardening",
    shortTitle: "Vegetables",
    summary: "Vegetables grown in market gardens, harvested fresh for households and resellers.",
    objective:
      "Supplying fresh vegetables, harvested at the right time. The vegetables available and the selling seasons will be listed here from the farm's own information.",
    audiences: [],
  },
  elevage: {
    title: "Livestock farming and sales",
    shortTitle: "Livestock",
    summary: "Livestock cared for every day, and livestock sales on request or depending on availability.",
    objective:
      "Raising and selling healthy livestock. Species, availability and terms of sale are given on request: contact us to find out which animals are available.",
    audiences: [],
  },
  "autres-activites": {
    title: "Other farming activities",
    shortTitle: "Other activities",
    summary: "Additional activities of the farm, presented here as they are launched.",
    objective: "Diversifying the farm with other agricultural activities. Each one will be presented here once it is launched.",
    audiences: [],
  },
  "actions-solidaires": {
    title: "Solidarity actions",
    shortTitle: "Solidarity",
    summary: "Mutual-aid actions carried out around the farm, funded by donations tracked separately from sales.",
    objective:
      "Putting part of the business at the service of the community. Each action is presented with its place, its dates and, once validated, its budget; every donation received is recorded individually.",
    audiences: [],
  },
};

function localize(p: Programme, locale: Locale): Programme {
  if (locale !== "en") return p;
  const en = programmesEn[p.slug];
  return { ...p, ...(en ?? {}), cover: p.cover ? localizeImage(p.cover, locale) : null };
}

/** Tous les domaines publics (activités + actions solidaires), utilisés pour classer les fiches. */
export function getPublicProgrammes(locale: Locale = "fr") {
  return programmes.filter((p) => p.confirmed).map((p) => localize(p, locale));
}

/** Les seules activités commerciales (page « Nos activités »). */
export function getBusinessActivities(locale: Locale = "fr") {
  return getPublicProgrammes(locale).filter((p) => p.kind === "metier");
}

export const SOLIDARITY_DOMAIN = "actions-solidaires";

export function getProgramme(slug: string, locale: Locale = "fr") {
  return getPublicProgrammes(locale).find((p) => p.slug === slug);
}
