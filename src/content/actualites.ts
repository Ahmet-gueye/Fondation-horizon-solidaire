import { site } from "@/config/site";
import type { Locale } from "@/i18n";
import { localizeImage, stock } from "./images";

/**
 * Actualités.
 * Les articles `isExample: true` sont des démonstrations fictives,
 * affichées avec la mention « Exemple fictif » si `site.showExamples` vaut true.
 * Ajoutez vos articles réels avec `isExample: false`.
 */

export type NewsCategory = "Vie de l'exploitation" | "Projets" | "Appels" | "Rapports";

export type Article = {
  slug: string;
  title: string;
  category: NewsCategory;
  date: string; // AAAA-MM-JJ
  summary: string;
  body: string[]; // paragraphes
  image: { src: string; alt: string; isIllustration: boolean; author?: string; source?: string; page?: string } | null;
  isExample: boolean;
  /** Traductions facultatives (titre, résumé, paragraphes). Sans traduction, l'article reste en français. */
  translations?: Partial<Record<Exclude<Locale, "fr">, { title: string; summary: string; body: string[] }>>;
  /** Libellé de la catégorie dans la langue affichée (calculé). */
  categoryLabel?: string;
};

const categoryLabels: Record<Exclude<Locale, "fr">, Record<NewsCategory, string>> = {
  en: { "Vie de l'exploitation": "Life on the farm", Projets: "Projects", Appels: "Calls for support", Rapports: "Reports" },
  es: { "Vie de l'exploitation": "Vida de la explotación", Projets: "Proyectos", Appels: "Llamamientos", Rapports: "Informes" },
  it: { "Vie de l'exploitation": "Vita dell'azienda agricola", Projets: "Progetti", Appels: "Appelli", Rapports: "Resoconti" },
};

const articles: Article[] = [
  {
    slug: "exemple-lancement-du-site",
    title: "Exemple d'article : présentation d'un nouveau programme",
    category: "Vie de l'exploitation",
    date: "2026-11-01",
    summary:
      "Cet article fictif montre la mise en page d'une actualité. Remplacez-le par une information réelle et datée.",
    body: [
      "Ce texte est un exemple de démonstration. Il ne relate aucune action réelle de 1782 Agro Business.",
      "Une actualité efficace répond à quelques questions simples : que s'est-il passé, où, quand, avec qui, et quel en est le résultat vérifiable ? Ajoutez si possible une photo dont vous avez le droit d'usage et le consentement des personnes reconnaissables.",
    ],
    image: { ...stock.celebration, isIllustration: true },
    isExample: true,
    translations: {
      en: {
        title: "Sample article: presenting a new programme",
        summary: "This fictional article shows how a news item is laid out. Replace it with real, dated news.",
        body: [
          "This text is a demonstration example. It does not describe any real action of 1782 Agro Business.",
          "A good news item answers a few simple questions: what happened, where, when, with whom, and what is the verifiable result? If possible, add a photo you have the right to use, with the consent of anyone who can be recognised.",
        ],
      },
      es: {
        title: "Artículo de ejemplo: presentación de un nuevo programa",
        summary: "Este artículo ficticio muestra el diseño de una noticia. Sustitúyalo por una información real y con fecha.",
        body: [
          "Este texto es un ejemplo de demostración. No relata ninguna acción real de 1782 Agro Business.",
          "Una buena noticia responde a unas preguntas sencillas: qué ha pasado, dónde, cuándo, con quién y cuál es el resultado verificable. Si es posible, añada una foto que tenga derecho a usar, con el consentimiento de las personas reconocibles.",
        ],
      },
      it: {
        title: "Articolo di esempio: presentazione di un nuovo programma",
        summary: "Questo articolo fittizio mostra l'impaginazione di una notizia. Sostituiscilo con un'informazione reale e datata.",
        body: [
          "Questo testo è un esempio dimostrativo. Non racconta alcuna azione reale di 1782 Agro Business.",
          "Una buona notizia risponde ad alcune semplici domande: cosa è successo, dove, quando, con chi e qual è il risultato verificabile? Se possibile, aggiungi una foto che hai il diritto di usare, con il consenso delle persone riconoscibili.",
        ],
      },
    },
  },
  {
    slug: "exemple-appel-benevoles",
    title: "Exemple d'article : appel à bénévoles",
    category: "Appels",
    date: "2026-10-15",
    summary:
      "Exemple fictif d'appel à mobilisation. Il illustre comment relayer un besoin de bénévoles ou de compétences.",
    body: [
      "Ce texte est un exemple de démonstration et ne correspond à aucun appel réel.",
      "Précisez la mission, la durée, le lieu, les compétences recherchées et la manière de se porter volontaire.",
    ],
    image: { ...stock.pecheurs, isIllustration: true },
    isExample: true,
    translations: {
      en: {
        title: "Sample article: call for volunteers",
        summary: "Fictional example of a call for support. It shows how to share a need for volunteers or skills.",
        body: [
          "This text is a demonstration example and does not correspond to any real call.",
          "Describe the mission, its length, the place, the skills needed and how to volunteer.",
        ],
      },
      es: {
        title: "Artículo de ejemplo: llamamiento a voluntarios",
        summary: "Ejemplo ficticio de llamamiento a la movilización. Muestra cómo difundir una necesidad de voluntarios o de competencias.",
        body: [
          "Este texto es un ejemplo de demostración y no corresponde a ningún llamamiento real.",
          "Precise la misión, la duración, el lugar, las competencias buscadas y la forma de presentarse como voluntario.",
        ],
      },
      it: {
        title: "Articolo di esempio: appello ai volontari",
        summary: "Esempio fittizio di appello alla mobilitazione. Mostra come diffondere un bisogno di volontari o di competenze.",
        body: [
          "Questo testo è un esempio dimostrativo e non corrisponde ad alcun appello reale.",
          "Indica la missione, la durata, il luogo, le competenze richieste e come candidarsi come volontari.",
        ],
      },
    },
  },
];

function localize(a: Article, locale: Locale): Article {
  if (locale === "fr") return { ...a, categoryLabel: a.category };
  return {
    ...a,
    ...(a.translations?.[locale] ?? {}),
    categoryLabel: categoryLabels[locale][a.category],
    image: a.image ? localizeImage(a.image, locale) : null,
  };
}

export function getArticles(locale: Locale = "fr") {
  return articles
    .filter((a) => !a.isExample || site.showExamples)
    .sort((a, b) => b.date.localeCompare(a.date))
    .map((a) => localize(a, locale));
}

export function getArticle(slug: string, locale: Locale = "fr") {
  return getArticles(locale).find((a) => a.slug === slug);
}

export const newsCategories: NewsCategory[] = ["Vie de l'exploitation", "Projets", "Appels", "Rapports"];
export function newsCategoryLabel(c: NewsCategory, locale: Locale) {
  return locale === "fr" ? c : categoryLabels[locale][c];
}
