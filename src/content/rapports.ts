import type { Bi } from "@/i18n";
/**
 * Documents de transparence. Ne publiez QUE des documents réels et validés.
 * Placez les fichiers PDF dans `public/documents/` et référencez-les ici.
 */

export type DocumentCategory = "Bilans des dons" | "Comptes rendus d'actions";

export type PublicDocument = {
  title: string;
  category: DocumentCategory;
  file: string; // ex. "/documents/rapport-annuel-2025.pdf"
  sizeLabel?: string; // ex. "PDF, 1,2 Mo"
  publishedAt: string; // AAAA-MM-JJ
  updatedAt?: string; // AAAA-MM-JJ
  description?: string;
};

/** Documents sur les dons et les actions solidaires uniquement (jamais les comptes de l'activité commerciale). */
export const documentCategories: { name: DocumentCategory; label: Bi; description: Bi }[] = [
  {
    name: "Bilans des dons",
    label: { fr: "Bilans des dons", en: "Donation reports", es: "Balances de las donaciones", it: "Bilanci delle donazioni" },
    description: {
      fr: "Total des dons reçus sur une période et leur utilisation.",
      en: "Total donations received over a period and how they were used.",
      es: "Total de las donaciones recibidas durante un periodo y su uso.",
      it: "Totale delle donazioni ricevute in un periodo e il loro utilizzo.",
    },
  },
  {
    name: "Comptes rendus d'actions",
    label: { fr: "Comptes rendus d'actions", en: "Action reports", es: "Informes de las acciones", it: "Resoconti delle azioni" },
    description: {
      fr: "Ce qui a été fait, où, quand, et avec quel budget.",
      en: "What was done, where, when, and with what budget.",
      es: "Qué se ha hecho, dónde, cuándo y con qué presupuesto.",
      it: "Cosa è stato fatto, dove, quando e con quale budget.",
    },
  },
];

export const documents: PublicDocument[] = [];

/** Date de dernière mise à jour de la page Transparence (AAAA-MM-JJ), ou null. */
export const transparencyUpdatedAt: string | null = null;
