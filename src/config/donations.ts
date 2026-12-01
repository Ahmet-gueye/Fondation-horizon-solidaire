/**
 * Dons pour les actions solidaires, par virement bancaire.
 *
 * Le site n'encaisse rien et ne propose aucun paiement en ligne : il affiche le compte bancaire
 * de 1782 Agro Business. Renseignez ici UNIQUEMENT les coordonnées officielles, recopiées depuis le
 * RIB fourni par la banque. Tant que `iban` ET `rib` sont vides (null), la page « Actions solidaires »
 * invite à prendre contact et n'affiche aucun numéro de compte.
 *
 * Les dons arrivent sur le même compte que les ventes : ils sont donc enregistrés un par un dans le
 * registre « Dons reçus » de l'administration et affectés uniquement aux actions solidaires.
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
  /** IBAN (pour les virements depuis l'étranger), confirmé par l'exploitant le 2026-11-30. */
  iban: "SN08 SN21 3010 2300 9924 5241 0188" as string | null,
  /** Code BIC / SWIFT (pour les virements depuis l'étranger). */
  bic: "CORISNDA" as string | null,
  /** Devise du compte. */
  currency: "XOF (FCFA)",
};

/** Le compte est-il prêt à être affiché ? */
export function bankAccountReady() {
  return Boolean(bankAccount.holder && bankAccount.bank && (bankAccount.rib || bankAccount.iban));
}
