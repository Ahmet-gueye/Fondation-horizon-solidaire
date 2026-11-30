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
  holder: "1782 AGRO BUSINESS" as string | null,
  /** Nom de la banque. */
  bank: "Coris Bank International" as string | null,
  /** Agence (facultatif). */
  branch: "Dakar" as string | null,
  /** RIB complet au format de la banque (code banque, guichet, numéro de compte, clé). */
  rib: "SN213 01023 009924524101 88" as string | null,
  /**
   * IBAN (pour les virements depuis l'étranger). Laissé vide : l'« IBAN » imprimé sur le RIB
   * (SN21 3010 2300 9924 5241 0188) ne passe pas le contrôle IBAN ; IBAN complet à confirmer par la banque.
   */
  iban: null as string | null,
  /** Code BIC / SWIFT (pour les virements depuis l'étranger). */
  bic: "CORISNDA" as string | null,
  /**
   * true : le compte n'est pas au nom de la fondation (fondation en cours de création) mais à celui de
   * l'entreprise de son fondateur. La page « Nous soutenir » le dit clairement. Passer à false et changer
   * les coordonnées dès qu'un compte au nom de la fondation est ouvert.
   */
  foundersAccount: true,
  /** Devise du compte. */
  currency: "XOF (FCFA)",
};

/** Le compte est-il prêt à être affiché ? */
export function bankAccountReady() {
  return Boolean(bankAccount.holder && bankAccount.bank && (bankAccount.rib || bankAccount.iban));
}
