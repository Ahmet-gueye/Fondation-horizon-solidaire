/**
 * Configuration générale de la Fondation Horizon Solidaire.
 *
 * RÈGLE D'OR : ne renseignez ici que des informations vérifiées.
 * Toute valeur laissée à `null` (ou tableau vide) est automatiquement
 * masquée ou remplacée par la mention « À compléter par la fondation ».
 */

export type SocialLink = { label: string; url: string };

export type ImpactIndicator = {
  /** Libellé affiché, ex. « Élèves accompagnés » */
  label: string;
  /** Libellé en anglais */
  labelEn?: string;
  /** Valeur vérifiée (nombre). `null` = « Données à renseigner ». */
  value: number | null;
  /** Suffixe éventuel, ex. « + » ou « % » */
  suffix?: string;
  /** Source ou période de référence, ex. « Rapport annuel 2025 » */
  source?: string;
};

function publicUrl() {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit) return explicit.replace(/\/$/, "");
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (vercel) return `https://${vercel.replace(/^https?:\/\//, "").replace(/\/$/, "")}`;
  return "http://localhost:3000";
}

export const site = {
  name: "Fondation Horizon Solidaire",
  shortName: "Horizon Solidaire",
  motto: "Ensemble, construisons un avenir durable",
  country: "Sénégal",
  description:
    "La Fondation Horizon Solidaire agit au Sénégal pour l'éducation, la santé, l'aide humanitaire, la solidarité et le développement durable des communautés.",
  /** Versions anglaises de la devise et de la présentation. */
  en: {
    motto: "Together, let's build a sustainable future",
    country: "Senegal",
    description:
      "Fondation Horizon Solidaire works in Senegal for education, health, humanitarian aid, solidarity and the sustainable development of communities.",
  },

  /** Nom de domaine officiel de la fondation (à relier au projet dans Vercel, voir README « Nom de domaine »). */
  domain: "fondationhorizonsolidaire.com",

  /**
   * URL publique du site (SEO, sitemap, liens de partage). Ordre de priorité :
   * NEXT_PUBLIC_SITE_URL, puis le domaine de production déclaré dans Vercel (qui devient
   * automatiquement fondationhorizonsolidaire.com une fois le domaine relié), puis localhost.
   */
  url: publicUrl(),

  /**
   * Logo officiel fourni par la fondation (fichiers dans `public/images/logo/`).
   * - `emblem` : l'emblème (mains, soleil, personnes) recadré tel quel depuis le
   *   visuel officiel, utilisé dans l'en-tête, le pied de page et l'icône du site ;
   * - `full` : le visuel officiel complet, recadré sans les bandes noires.
   * Indiquez toujours les dimensions RÉELLES des fichiers pour préserver les proportions.
   */
  logo: {
    src: "/images/logo/logo-embleme.png" as string | null,
    width: 294,
    height: 294,
    alt: "Logo de la Fondation Horizon Solidaire",
    full: { src: "/images/logo/logo-fondation-complet.png", width: 695, height: 703 },
  },

  /**
   * Image de partage personnalisée (1200 × 630 px conseillé), placée dans `public/`.
   * `null` = image générée automatiquement par `src/app/opengraph-image.tsx`.
   */
  shareImage: null as string | null, // ex. "/images/partage.jpg"

  /** Coordonnées officielles. `null` = non affiché, mention « À compléter ». */
  contact: {
    /** Adresses e-mail de contact (la première est l'adresse principale). */
    emails: ["seydigaye9@gmail.com", "gayetapha1@gmail.com"] as string[],
    phone: "+221 77 755 39 99" as string | null,
    whatsapp: null as string | null,
    address: null as string | null,
    openingHours: null as string | null,
  },

  /** Réseaux sociaux officiels. Laisser vide tant que les comptes ne sont pas confirmés. */
  socials: [] as SocialLink[],
  // Exemple de format : { label: "Facebook", url: "https://facebook.com/votre-page" }

  /** Statut juridique : à remplir UNIQUEMENT à partir de documents officiels. */
  legal: {
    /**
     * true tant que la fondation n'est pas légalement constituée : le site l'indique (« fondation en cours
     * de création ») et n'affiche aucun numéro. Passer à false seulement avec les documents officiels.
     */
    inCreation: true,
    legalForm: null as string | null, // ex. forme juridique exacte
    registrationNumber: null as string | null, // n° d'enregistrement / récépissé
    registrationAuthority: null as string | null,
    ninea: null as string | null,
    foundedOn: null as string | null, // date de création (AAAA-MM-JJ)
    headquarters: null as string | null,
    publicationDirector: null as string | null,
    host: null as string | null, // hébergeur du site (nom, adresse)
  },

  /** Zones d'intervention confirmées (régions/communes). Vide = « À compléter ». */
  interventionZones: [] as string[],

  /**
   * Indicateurs d'impact. Mettez `value` à un nombre vérifié pour l'afficher.
   * Si `showImpactWhenEmpty` vaut false, la section est masquée tant qu'aucun chiffre n'est renseigné.
   */
  showImpactWhenEmpty: true,
  impact: [
    { label: "Personnes accompagnées", labelEn: "People supported", value: null },
    { label: "Projets menés", labelEn: "Projects carried out", value: null },
    { label: "Communes ou quartiers touchés", labelEn: "Towns or neighbourhoods reached", value: null },
    { label: "Bénévoles mobilisés", labelEn: "Volunteers involved", value: null },
  ] as ImpactIndicator[],

  /**
   * Afficher les contenus de démonstration (projets, actualités, galerie)
   * marqués « Exemple à remplacer ». Passez à `false` avant la mise en production
   * ou dès que vos vrais contenus sont saisis.
   */
  showExamples: true,
} as const;

export const navigation = [
  { href: "/", label: "Accueil", en: "Home" },
  { href: "/qui-sommes-nous", label: "Qui sommes-nous ?", en: "About us" },
  { href: "/programmes", label: "Nos programmes", en: "Programmes" },
  { href: "/activites", label: "Activités", en: "Activities" },
  { href: "/transparence", label: "Transparence", en: "Transparency" },
  { href: "/actualites", label: "Actualités", en: "News" },
  { href: "/galerie", label: "Galerie", en: "Gallery" },
  { href: "/contact", label: "Contact", en: "Contact" },
] as const;
