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

/**
 * Virement international (SWIFT), pour les donateurs à l'étranger. Le bloc « Virement international » de la page
 * « Faire un don » réutilise `bankAccount` (titulaire, banque, IBAN, BIC, devise) et ne s'affiche que si l'IBAN
 * ET le code BIC/SWIFT sont renseignés. Aucun champ vide n'est montré.
 */
export const internationalTransfer = {
  /**
   * Devise demandée aux donateurs de l'étranger : dollar américain. Le donateur envoie le virement en USD.
   * Tant que `usdAccount` est vide, les fonds arrivent sur le compte en XOF ci-dessus et la banque les convertit
   * en francs CFA à la réception (le registre garde alors le montant en USD + le montant crédité en FCFA).
   */
  currency: "USD" as const,
  /**
   * Compte en dollars ouvert chez la banque, s'il existe. À remplir UNIQUEMENT avec les coordonnées écrites
   * fournies par la banque (jamais devinées). Quand `iban` et `bic` sont renseignés, le bloc « Virement
   * international » affiche ce compte à la place du compte en XOF et n'annonce plus de conversion.
   */
  usdAccount: {
    holder: null as string | null,
    bank: null as string | null,
    iban: null as string | null,
    bic: null as string | null,
  },
  /**
   * Frais prélevés par Coris Bank à la réception d'un virement venant de l'étranger, tels que communiqués par la
   * banque, dans les quatre langues du site (ex. { fr: "Environ 5 000 FCFA par virement reçu",
   * en: "About 5,000 FCFA per transfer received", es: "Unos 5 000 FCFA por transferencia recibida",
   * it: "Circa 5 000 FCFA per bonifico ricevuto" }).
   * Tant que la valeur est null, le site indique seulement que des frais peuvent s'appliquer, sans montant.
   */
  receivingFees: null as { fr: string; en: string; es: string; it: string } | null,
};

/** Le bloc « Virement international (SWIFT) » peut-il être affiché ? */
export function internationalTransferReady() {
  const a = internationalAccount();
  return Boolean(a.holder && a.bank && a.iban && a.bic);
}

/** Le compte en dollars est-il renseigné ? Sinon les virements en USD arrivent sur le compte en XOF (conversion). */
export function usdAccountReady() {
  const u = internationalTransfer.usdAccount;
  return Boolean(u.iban && u.bic);
}

/** Compte affiché pour les virements internationaux : le compte en USD s'il existe, sinon le compte en XOF. */
export function internationalAccount() {
  const u = internationalTransfer.usdAccount;
  if (usdAccountReady()) {
    return { holder: u.holder ?? bankAccount.holder, bank: u.bank ?? bankAccount.bank, branch: bankAccount.branch, iban: u.iban, bic: u.bic, accountCurrency: "USD" };
  }
  return { holder: bankAccount.holder, bank: bankAccount.bank, branch: bankAccount.branch, iban: bankAccount.iban, bic: bankAccount.bic, accountCurrency: bankAccount.currency };
}


/** Le compte est-il prêt à être affiché ? */
export function bankAccountReady() {
  return Boolean(bankAccount.holder && bankAccount.bank && (bankAccount.rib || bankAccount.iban));
}

/**
 * Paiement mobile (Wave, Orange Money). AUCUNE intégration d'API n'est faite et aucun paiement n'est simulé.
 * Tant que `number` vaut null, le moyen apparaît « bientôt disponible » et ne peut pas être choisi.
 * Renseignez seulement un numéro (ou compte marchand) au nom de 1782 Agro Business, confirmé par l'exploitant :
 * le site affichera alors ce numéro et le motif à indiquer, le donateur fait l'envoi depuis son application.
 * L'intégration automatique (API Wave Business, Orange Money Web Payment) se fera après obtention des identifiants.
 */
export const mobileMoney = {
  wave: { label: "Wave", number: null as string | null, accountName: "1782 Agro Business" },
  orange_money: { label: "Orange Money", number: null as string | null, accountName: "1782 Agro Business" },
};

/**
 * Motif de virement à indiquer par chaque donateur : « DON HS » (Horizon Solidaire) suivi de son nom.
 * C'est ce motif, recopié dans le registre « Dons reçus », qui distingue un don d'un paiement de vente sur le relevé.
 * Court exprès : certaines banques limitent la référence d'un virement international à 35 caractères.
 */
export const donationReferencePrefix = "DON HS";

/** Montants proposés sur la page « Faire un don » (FCFA). */
export const suggestedAmounts = [1000, 2500, 5000, 10000, 25000];
