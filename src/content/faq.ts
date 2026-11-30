/**
 * Questions fréquentes. Les réponses restent générales et ne promettent rien
 * qui n'ait été vérifié (fiscalité, reçus, délais). À relire par la fondation.
 */
export const faq: { question: string; answer: string }[] = [
  {
    question: "Comment mon don est-il utilisé ?",
    answer:
      "Chaque don est enregistré, affecté au projet choisi ou aux besoins prioritaires de la fondation s'il n'est pas affecté, puis suivi jusqu'à son utilisation. La page Transparence détaille ces étapes et regroupe les rapports publiés.",
  },
  {
    question: "Comment faire un don ?",
    answer:
      "Par virement bancaire, sur le compte de la fondation indiqué sur la page « Nous soutenir ». Indiquez le motif proposé sur cette page pour que votre don soit bien affecté. Le site ne propose pas de paiement en ligne : il ne demande ni ne conserve jamais vos coordonnées bancaires ou votre numéro de carte.",
  },
  {
    question: "Puis-je choisir le projet que je soutiens ?",
    answer:
      "Oui. Depuis la page d'un programme ou d'une campagne, le bouton de soutien vous indique le motif à porter sur votre virement. Vous pouvez aussi contacter la fondation pour en parler.",
  },
  {
    question: "Vais-je recevoir un reçu fiscal ?",
    answer:
      "La délivrance d'un reçu et les éventuels avantages fiscaux dépendent du statut juridique de la fondation et de la législation applicable. Ces informations seront précisées par la fondation. ",
  },
  {
    question: "Comment devenir bénévole ?",
    answer:
      "Remplissez le formulaire de la page « Engagez-vous » en indiquant vos disponibilités et vos compétences. L'équipe vous recontacte pour échanger sur les missions possibles.",
  },
  {
    question: "Mon organisation souhaite devenir partenaire. Que faire ?",
    answer:
      "Présentez votre organisation et votre idée de collaboration via le formulaire de partenariat. Nous étudions chaque proposition au regard de nos programmes et de nos valeurs.",
  },
];

/** Version anglaise (même ordre que la version française). */
export const faqEn: { question: string; answer: string }[] = [
  {
    question: "How is my donation used?",
    answer:
      "Every donation is recorded, allocated to the chosen project (or to the foundation's priority needs if no project is chosen), and then tracked until it is spent. The Transparency page explains these steps and gathers the published reports.",
  },
  {
    question: "How can I donate?",
    answer:
      "By bank transfer, to the foundation's account shown on the “Support us” page. Use the payment reference suggested on that page so your donation is allocated correctly. The website does not offer online payment: it never asks for or stores your bank details or card number.",
  },
  {
    question: "Can I choose the project I support?",
    answer:
      "Yes. From a programme or campaign page, the support button shows you the reference to put on your transfer. You can also contact the foundation to discuss it.",
  },
  {
    question: "Will I receive a tax receipt?",
    answer:
      "Whether a receipt can be issued, and any tax benefit, depends on the foundation's legal status and on the applicable law. The foundation will provide this information.",
  },
  {
    question: "How can I become a volunteer?",
    answer:
      "Fill in the form on the “Get involved” page, telling us when you are available and what your skills are. The team will get back to you to discuss possible missions.",
  },
  {
    question: "My organisation would like to become a partner. What should we do?",
    answer:
      "Introduce your organisation and your idea for working together through the partnership form. We look at every proposal in the light of our programmes and our values.",
  },
];

export function getFaq(locale: "fr" | "en") {
  return (locale === "en" ? faqEn : faq).map((q) => ({ ...q }));
}
