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
export const documentCategories: { name: DocumentCategory; description: string; nameEn: string; descriptionEn: string }[] = [
  { name: "Bilans des dons", description: "Total des dons reçus sur une période et leur utilisation.", nameEn: "Donation reports", descriptionEn: "Total donations received over a period and how they were used." },
  { name: "Comptes rendus d'actions", description: "Ce qui a été fait, où, quand, et avec quel budget.", nameEn: "Action reports", descriptionEn: "What was done, where, when, and with what budget." },
];

export const documents: PublicDocument[] = [];

/** Date de dernière mise à jour de la page Transparence (AAAA-MM-JJ), ou null. */
export const transparencyUpdatedAt: string | null = null;
