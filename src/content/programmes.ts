import type { Locale } from "@/i18n";
import { localizeImage, stock, visuels, type StockImage } from "./images";

/**
 * Domaines d'activité de 1782 Agro Business (`kind: "metier"`) et domaines d'intervention du programme
 * social Horizon Solidaire (`kind: "solidaire"`).
 *
 * Ce sont aussi les « domaines » proposés dans l'administration pour classer les fiches
 * (activités, événements, projets, campagnes) : changer un `slug` détache les fiches existantes.
 *
 * Les textes restent volontairement généraux : aucun chiffre, aucune culture précise, aucun lieu
 * n'est affiché tant que l'exploitant ne les a pas fournis. Les détails réels (zones, calendrier,
 * budget, résultats) se remplissent à partir des fiches publiées dans l'administration.
 *
 * `kind: "metier"` = activité de l'entreprise (page « Nos activités ») ;
 * `kind: "solidaire"` = domaine d'Horizon Solidaire, financé par des dons (page « Horizon Solidaire »).
 * Les slugs `education` et `sante` reprennent ceux de l'ancien site : les fiches qui les utilisaient y sont rattachées.
 * `confirmed: false` = domaine masqué du site public.
 */

export type Programme = {
  slug: string;
  kind: "metier" | "solidaire";
  title: string;
  shortTitle: string;
  /** Nom d'une icône de `src/components/Icon.tsx`. */
  icon: string;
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
  /** Image d'illustration (pas une photo de l'exploitation). */
  cover: StockImage | null;
  /** Autres images d'illustration montrées en bas de la page de l'activité (jamais comme réalisations). */
  illustrations: StockImage[];
  /** Prestations proposées (ex. corps de métier du bâtiment). */
  services: string[];
  confirmed: boolean;
};

const empty = { audiences: [], zones: [], activities: [], timeline: null, budget: null, verifiedResults: [], photos: [], illustrations: [] as StockImage[], services: [] as string[] };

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
    illustrations: [visuels.culturesChamp, visuels.culturesSerre, visuels.culturesPlants, visuels.culturesHorsSol],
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
    cover: visuels.maraichageSalades,
    illustrations: [visuels.maraichagePanier, visuels.fermeVue],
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
    cover: visuels.elevageChevresMoutons,
    illustrations: [visuels.elevageChevres, visuels.elevageVaches, visuels.elevagePoule],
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
    cover: visuels.fermeVue,
    confirmed: true,
  },
  {
    slug: "batiment",
    kind: "metier",
    title: "Bâtiment et travaux",
    shortTitle: "Bâtiment",
    icon: "batiment",
    accent: "blue",
    summary: "Maçonnerie, électricité, menuiserie, plomberie et autres travaux du bâtiment, sur devis.",
    objective:
      "Réaliser des travaux de construction, de rénovation et d'entretien pour les particuliers et les professionnels. Les zones d'intervention et les références de chantiers seront présentées ici à partir des informations de l'entreprise. Pour tout projet, demandez un devis.",
    ...empty,
    services: ["Maçonnerie", "Électricité", "Menuiserie", "Plomberie", "Autres travaux du bâtiment"],
    // Pas encore de photo de chantier : visuel à icône.
    cover: null,
    confirmed: true,
  },
  {
    slug: "aide-familles",
    kind: "solidaire",
    title: "Aide aux familles démunies",
    shortTitle: "Familles démunies",
    icon: "users",
    accent: "green",
    summary: "Soutenir les familles qui manquent de l'essentiel, en lien avec les relais locaux.",
    objective: "Apporter une aide concrète et digne aux ménages en difficulté, selon les besoins identifiés sur place.",
    ...empty,
    cover: null,
    confirmed: true,
  },
  {
    slug: "orphelins",
    kind: "solidaire",
    title: "Assistance aux orphelins",
    shortTitle: "Orphelins",
    icon: "heart",
    accent: "red",
    summary: "Accompagner les orphelins et les familles ou structures qui les accueillent.",
    objective: "Contribuer aux besoins essentiels des orphelins, en lien avec les familles d'accueil et les structures qui s'en occupent.",
    ...empty,
    cover: null,
    confirmed: true,
  },
  {
    slug: "enfance",
    kind: "solidaire",
    title: "Soutien aux enfants",
    shortTitle: "Enfants",
    icon: "solidarite",
    accent: "sun",
    summary: "Contribuer au bien-être des enfants : besoins de base, scolarité, loisirs.",
    objective: "Aider les enfants à grandir dans de bonnes conditions, en respectant leur dignité et leur vie privée.",
    ...empty,
    cover: null,
    confirmed: true,
  },
  {
    slug: "denrees-alimentaires",
    kind: "solidaire",
    title: "Distribution de denrées alimentaires",
    shortTitle: "Denrées alimentaires",
    icon: "panier",
    accent: "sun",
    summary: "Distribuer des denrées alimentaires aux ménages qui en ont besoin, notamment en période difficile.",
    objective: "Organiser des distributions de denrées, préparées et suivies avec les relais locaux.",
    ...empty,
    cover: stock.marche,
    confirmed: true,
  },
  {
    slug: "personnes-en-difficulte",
    kind: "solidaire",
    title: "Soutien aux personnes en difficulté",
    shortTitle: "Personnes en difficulté",
    icon: "handshake",
    accent: "teal",
    summary: "Épauler les personnes isolées, malades, âgées ou en situation de handicap.",
    objective: "Apporter une aide adaptée aux personnes traversant une période difficile.",
    ...empty,
    cover: null,
    confirmed: true,
  },
  {
    slug: "education",
    kind: "solidaire",
    title: "Actions éducatives",
    shortTitle: "Éducation",
    icon: "education",
    accent: "blue",
    summary: "Favoriser l'accès à l'école et à la formation : fournitures, soutien scolaire, sensibilisation.",
    objective: "Aider les enfants et les jeunes à apprendre dans de meilleures conditions.",
    ...empty,
    cover: stock.formation,
    confirmed: true,
  },
  {
    slug: "sante",
    kind: "solidaire",
    title: "Actions sanitaires",
    shortTitle: "Santé",
    icon: "sante",
    accent: "red",
    summary: "Rapprocher les soins et la prévention des familles, avec les structures de santé.",
    objective: "Contribuer à l'accès aux soins de base et à l'information sanitaire, en lien avec les professionnels de santé.",
    ...empty,
    cover: stock.soignant,
    confirmed: true,
  },
  {
    slug: "communautes-vulnerables",
    kind: "solidaire",
    title: "Accompagnement des communautés vulnérables",
    shortTitle: "Communautés",
    icon: "developpement",
    accent: "green",
    summary: "Soutenir des projets utiles portés avec les communautés elles-mêmes.",
    objective: "Accompagner les communautés vulnérables dans des projets conçus et suivis avec leurs habitants.",
    ...empty,
    cover: stock.reunion,
    confirmed: true,
  },
];

/** Traductions anglaises des textes de présentation. */
const programmesEn: Record<string, Pick<Programme, "title" | "shortTitle" | "summary" | "objective" | "audiences"> & { services?: string[] }> = {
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
  batiment: {
    title: "Building and construction work",
    shortTitle: "Building",
    summary: "Masonry, electrical work, carpentry, plumbing and other building work, on quotation.",
    objective:
      "Carrying out construction, renovation and maintenance work for households and businesses. Service areas and project references will be presented here from the company's own information. For any project, ask for a quote.",
    audiences: [],
    services: ["Masonry", "Electrical work", "Carpentry and joinery", "Plumbing", "Other building work"],
  },
  "aide-familles": {
    title: "Help for families in need",
    shortTitle: "Families in need",
    summary: "Supporting families who lack the basics, working with local contacts.",
    objective: "Providing practical, dignified help to struggling households, based on needs identified locally.",
    audiences: [],
  },
  "orphelins": {
    title: "Support for orphans",
    shortTitle: "Orphans",
    summary: "Supporting orphans and the families or organisations who care for them.",
    objective: "Helping to meet the essential needs of orphans, working with foster families and the organisations that look after them.",
    audiences: [],
  },
  "enfance": {
    title: "Support for children",
    shortTitle: "Children",
    summary: "Contributing to children's well-being: basic needs, schooling, leisure.",
    objective: "Helping children grow up in good conditions, respecting their dignity and privacy.",
    audiences: [],
  },
  "denrees-alimentaires": {
    title: "Food distribution",
    shortTitle: "Food",
    summary: "Distributing food to households in need, especially in hard times.",
    objective: "Organising food distributions, prepared and monitored with local contacts.",
    audiences: [],
  },
  "personnes-en-difficulte": {
    title: "Support for people in difficulty",
    shortTitle: "People in difficulty",
    summary: "Standing by people who are isolated, ill, elderly or living with a disability.",
    objective: "Providing suitable help to people going through a difficult time.",
    audiences: [],
  },
  "education": {
    title: "Education",
    shortTitle: "Education",
    summary: "Improving access to school and training: supplies, tutoring, awareness-raising.",
    objective: "Helping children and young people learn in better conditions.",
    audiences: [],
  },
  "sante": {
    title: "Health",
    shortTitle: "Health",
    summary: "Bringing care and prevention closer to families, working with health facilities.",
    objective: "Contributing to access to basic care and health information, working with health professionals.",
    audiences: [],
  },
  "communautes-vulnerables": {
    title: "Support for vulnerable communities",
    shortTitle: "Communities",
    summary: "Supporting useful projects carried out with communities themselves.",
    objective: "Supporting vulnerable communities in projects designed and monitored with their residents.",
    audiences: [],
  },
};

function localize(p: Programme, locale: Locale): Programme {
  if (locale !== "en") return p;
  const en = programmesEn[p.slug];
  return { ...p, ...(en ?? {}), cover: p.cover ? localizeImage(p.cover, locale) : null, illustrations: p.illustrations.map((i) => localizeImage(i, locale)) };
}

/** Tous les domaines publics (activités + actions solidaires), utilisés pour classer les fiches. */
export function getPublicProgrammes(locale: Locale = "fr") {
  return programmes.filter((p) => p.confirmed).map((p) => localize(p, locale));
}

/** Les activités de l'entreprise (page « Nos activités »). */
export function getBusinessActivities(locale: Locale = "fr") {
  return getPublicProgrammes(locale).filter((p) => p.kind === "metier");
}

/** Les domaines d'intervention d'Horizon Solidaire. */
export function getSolidarityDomains(locale: Locale = "fr") {
  return getPublicProgrammes(locale).filter((p) => p.kind === "solidaire");
}

export function isSolidarityDomain(slug: string) {
  return programmes.some((p) => p.slug === slug && p.kind === "solidaire");
}

/** Adresse publique d'un domaine. */
export function domainHref(p: Pick<Programme, "kind" | "slug">) {
  return p.kind === "solidaire" ? `/horizon-solidaire/${p.slug}` : `/nos-activites/${p.slug}`;
}

export function getProgramme(slug: string, locale: Locale = "fr") {
  return getPublicProgrammes(locale).find((p) => p.slug === slug);
}
