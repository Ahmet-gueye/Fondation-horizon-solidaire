/**
 * Dons par virement bancaire.
 *
 * Le site n'encaisse rien et ne propose aucun paiement en ligne : il affiche le compte bancaire
 * de la fondation. Renseignez ici UNIQUEMENT les coordonnées officielles, recopiées depuis le
 * RIB fourni par la banque. Tant que `iban` ET `rib` sont vides (null), la page « Nous soutenir »
 * invite à contacter la fondation et n'affiche aucun numéro de compte.
 *
 * Attention : ces informations sont publiques. Ne mettez jamais de code secret, de mot de passe
 * de banque en ligne ou de numéro de carte.
 */
export const bankAccount = {
  /** Titulaire exact du compte, tel qu'il figure sur le RIB. */
  holder: null as string | null, // ex. "FONDATION HORIZON SOLIDAIRE"
  /** Nom de la banque. */
  bank: null as string | null,
  /** Agence (facultatif). */
  branch: null as string | null,
  /** RIB complet au format de la banque (code banque, guichet, numéro de compte, clé). */
  rib: null as string | null,
  /** IBAN (pour les virements depuis l'étranger). */
  iban: null as string | null,
  /** Code BIC / SWIFT (pour les virements depuis l'étranger). */
  bic: null as string | null,
  /** Devise du compte. */
  currency: "XOF (FCFA)",
};

/** Le compte est-il prêt à être affiché ? */
export function bankAccountReady() {
  return Boolean(bankAccount.holder && bankAccount.bank && (bankAccount.rib || bankAccount.iban));
}
