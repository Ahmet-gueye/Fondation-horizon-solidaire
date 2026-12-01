/**
 * Configuration générale du site de 1782 Agro Business (entreprise individuelle agricole, Sénégal).
 * Le dépôt s'appelle encore « Fondation Horizon Solidaire » : c'était le premier projet de site.
 *
 * RÈGLE D'OR : ne renseignez ici que des informations vérifiées.
 * Toute valeur laissée à `null` (ou tableau vide) est masquée.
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
  name: "1782 Agro Business",
  shortName: "1782 Agro Business",
  motto: "Cultiver, élever, partager",
  country: "Sénégal",
  description:
    "1782 Agro Business est une entreprise individuelle agricole au Sénégal : cultures, maraîchage, élevage et vente de bétail. Elle mène aussi des actions solidaires, financées par des dons suivis à part.",
  /** Versions anglaises de la devise et de la présentation. */
  en: {
    motto: "Grow, raise, share",
    country: "Senegal",
    description:
      "1782 Agro Business is an agricultural sole proprietorship in Senegal: crops, market gardening, livestock farming and sales. It also runs solidarity actions, funded by donations that are tracked separately.",
  },

  /** Nom de domaine du site (relié au projet dans Vercel, voir README « Nom de domaine »). Ancien nom conservé pour l'instant. */
  domain: "fondationhorizonsolidaire.com",

  /**
   * URL publique du site (SEO, sitemap, liens de partage). Ordre de priorité :
   * NEXT_PUBLIC_SITE_URL, puis le domaine de production déclaré dans Vercel (qui devient
   * automatiquement le domaine relié), puis localhost.
   */
  url: publicUrl(),

  /**
   * Logo de l'entreprise (fichiers dans `public/images/logo/`). Aucun logo de 1782 Agro Business n'a encore été
   * fourni : tant que `src` vaut null, le nom s'affiche en toutes lettres avec un simple badge « 1782 ».
   * Le logo de la Fondation Horizon Solidaire n'est plus affiché. Indiquez les dimensions RÉELLES du fichier.
   */
  logo: {
    src: null as string | null,
    width: 0,
    height: 0,
    alt: "Logo de 1782 Agro Business",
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
    /** Adresse professionnelle (lieu d'exploitation) seulement, jamais l'adresse personnelle de l'exploitant. */
    address: null as string | null,
    openingHours: null as string | null,
  },

  /** Réseaux sociaux officiels. Laisser vide tant que les comptes ne sont pas confirmés. */
  socials: [] as SocialLink[],
  // Exemple de format : { label: "Facebook", url: "https://facebook.com/votre-page" }

  /**
   * Statut juridique : à remplir UNIQUEMENT à partir de documents officiels.
   * Ne JAMAIS publier ici le NINEA, le RCCM ni l'adresse personnelle de l'exploitant (décision de l'exploitant) :
   * ces champs restent à null et ne sont pas affichés.
   */
  legal: {
    legalForm: "Entreprise individuelle" as string | null,
    foundedOn: null as string | null, // date de création (AAAA-MM-JJ)
    /** Ville ou région seulement (ex. « Thiès »), jamais l'adresse personnelle de l'exploitant. */
    headquarters: null as string | null,
    publicationDirector: null as string | null,
    host: "Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis (vercel.com)" as string | null, // hébergeur du site
  },

  /** Zones d'activité confirmées (régions/communes). Vide = non affiché. */
  interventionZones: [] as string[],

  /**
   * Indicateurs d'impact. Mettez `value` à un nombre vérifié pour l'afficher.
   * Si `showImpactWhenEmpty` vaut false, la section est masquée tant qu'aucun chiffre n'est renseigné.
   */
  showImpactWhenEmpty: false,
  impact: [
    { label: "Hectares cultivés", labelEn: "Hectares farmed", value: null },
    { label: "Têtes de bétail", labelEn: "Head of livestock", value: null },
    { label: "Actions solidaires menées", labelEn: "Solidarity actions carried out", value: null },
  ] as ImpactIndicator[],

  /**
   * Afficher les contenus de démonstration (projets, actualités, galerie)
   * marqués « Exemple à remplacer ». Passez à `false` avant la mise en production
   * ou dès que vos vrais contenus sont saisis.
   */
  showExamples: false,
} as const;

export const navigation = [
  { href: "/", label: "Accueil", en: "Home" },
  { href: "/qui-sommes-nous", label: "Qui sommes-nous ?", en: "About us" },
  { href: "/nos-activites", label: "Nos activités", en: "What we do" },
  { href: "/activites", label: "Sur le terrain", en: "On the ground" },
  { href: "/actions-solidaires", label: "Actions solidaires", en: "Solidarity actions" },
  { href: "/galerie", label: "Galerie", en: "Gallery" },
  { href: "/contact", label: "Contact", en: "Contact" },
] as const;
