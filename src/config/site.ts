/**
 * Configuration générale du site de 1782 Agro Business (entreprise individuelle : agriculture, élevage, bâtiment ; Sénégal).
 * Le dépôt s'appelle encore « Fondation Horizon Solidaire » : c'était le premier projet de site.
 *
 * RÈGLE D'OR : ne renseignez ici que des informations vérifiées.
 * Toute valeur laissée à `null` (ou tableau vide) est masquée.
 */

export type SocialLink = { label: string; url: string };

/** Réseaux sociaux affichés sur le site. `url: null` = non affiché (ne jamais inventer d'adresse). */
export type SocialNetwork = "facebook" | "instagram" | "tiktok" | "whatsapp";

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
  /** Nom officiel à afficher. */
  name: "1782 Agro Business",
  officialName: "1782 AGRO BUSINESS",
  shortName: "1782 Agro Business",
  /** Slogan officiel (figure sur le logo). */
  motto: "Entreprendre, investir et agir pour le développement",
  country: "Sénégal",
  description:
    "1782 Agro Business est une entreprise individuelle sénégalaise engagée dans le développement économique et social : agriculture, élevage, bâtiment et programme d'actions sociales Horizon Solidaire.",
  /** Versions anglaises de la devise et de la présentation. */
  en: {
    motto: "Building businesses, investing and acting for development",
    country: "Senegal",
    description:
      "1782 Agro Business is a Senegalese sole proprietorship committed to economic and social development: farming, livestock, building work and the Horizon Solidaire social action programme.",
  },

  /**
   * Programme d'actions sociales porté par l'entreprise. ATTENTION : Horizon Solidaire n'est PAS une fondation
   * enregistrée ; c'est une initiative de 1782 Agro Business. Ne jamais la présenter comme une fondation.
   */
  programme: {
    name: "Horizon Solidaire",
    tagline: "Agir ensemble pour un Sénégal plus solidaire",
    taglineEn: "Acting together for a more caring Senegal",
    emblem: { src: "/images/logo/embleme-horizon-solidaire.png", width: 256, height: 256 },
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
   * Logo officiel fourni par l'entreprise le 2026-12-01 (fichiers dans `public/images/logo/`) :
   * - `full` : le visuel complet (1782 Agro Business + Horizon Solidaire), tel que fourni ;
   * - `src` : l'emblème (carte du Sénégal, soleil, champs) recadré tel quel depuis ce visuel, pour l'en-tête.
   * Ne pas redessiner le logo. Indiquez toujours les dimensions RÉELLES des fichiers.
   */
  logo: {
    src: "/images/logo/embleme-1782.png" as string | null,
    width: 256,
    height: 256,
    alt: "Logo de 1782 Agro Business",
    full: { src: "/images/logo/logo-1782-agro-business.png", width: 1536, height: 1024 },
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

  /**
   * Réseaux sociaux officiels. Renseignez l'adresse exacte de chaque compte (laisser null tant qu'il n'est pas confirmé).
   * WhatsApp : lien du type https://wa.me/221XXXXXXXXX (numéro sans espace ni +).
   */
  socials: [
    { network: "facebook", label: "Facebook", url: null },
    { network: "instagram", label: "Instagram", url: null },
    { network: "tiktok", label: "TikTok", url: null },
    { network: "whatsapp", label: "WhatsApp", url: null },
  ] as { network: SocialNetwork; label: string; url: string | null }[],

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
  { href: "/qui-sommes-nous", label: "À propos", en: "About" },
  { href: "/nos-activites", label: "Nos activités", en: "What we do" },
  { href: "/horizon-solidaire", label: "Horizon Solidaire", en: "Horizon Solidaire" },
  { href: "/activites", label: "Réalisations", en: "Achievements" },
  { href: "/partenaires", label: "Partenaires", en: "Partners" },
  { href: "/contact", label: "Contact", en: "Contact" },
] as const;
