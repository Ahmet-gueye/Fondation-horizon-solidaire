/**
 * Questions fréquentes. Les réponses restent générales et ne promettent rien
 * qui n'ait été vérifié (prix, délais, livraison). À relire par l'exploitant.
 */
export const faq: { question: string; answer: string }[] = [
  {
    question: "Comment acheter vos produits ou du bétail ?",
    answer:
      "Écrivez-nous via le formulaire de contact (choix « Commande ou demande de prix ») ou appelez-nous. Nous vous répondons avec les disponibilités du moment et les prix.",
  },
  {
    question: "Peut-on payer sur le site ?",
    answer:
      "Non. Le site ne propose aucun paiement en ligne et ne demande jamais vos coordonnées bancaires. Les ventes se règlent directement avec l'entreprise.",
  },
  {
    question: "Qu'est-ce qu'Horizon Solidaire ?",
    answer:
      "C'est le programme d'actions sociales de 1782 Agro Business : aide aux familles démunies, aux orphelins et aux enfants, distribution de denrées, actions éducatives et sanitaires. Ce n'est pas une fondation enregistrée. Chaque action est présentée sur la page « Horizon Solidaire » avec son lieu, ses dates et, une fois validé, son budget.",
  },
  {
    question: "Comment faire un don ?",
    answer:
      "Depuis la page « Faire un don » : choisissez un montant et une campagne, puis faites le virement sur le compte indiqué (Wave et Orange Money arriveront bientôt). Indiquez la référence donnée pour que votre don soit bien identifié. Le site n'encaisse rien lui-même.",
  },
  {
    question: "Mon don est-il mélangé avec les ventes ?",
    answer:
      "Non. Les dons arrivent sur le compte de l'entreprise, mais chacun est enregistré à part dans un registre des dons, avec sa référence. Ils servent uniquement aux actions d'Horizon Solidaire et ne sont jamais comptés comme des ventes.",
  },
  {
    question: "Vais-je recevoir un reçu fiscal ?",
    answer:
      "Non. Horizon Solidaire est une initiative de 1782 Agro Business, entreprise individuelle, et n'est ni une association ni une fondation enregistrée : un don ne donne droit à aucun reçu fiscal ni avantage fiscal. Sur demande, nous pouvons vous remettre une simple attestation de réception.",
  },
  {
    question: "Mon organisation souhaite travailler avec vous. Que faire ?",
    answer:
      "Présentez votre organisation et votre idée de collaboration via le formulaire de partenariat. Nous vous recontactons pour en discuter.",
  },
];

/** Version anglaise (même ordre que la version française). */
export const faqEn: { question: string; answer: string }[] = [
  {
    question: "How can I buy your produce or livestock?",
    answer:
      "Write to us through the contact form (choose “Order or price request”) or call us. We will reply with what is currently available and the prices.",
  },
  {
    question: "Can I pay on the website?",
    answer:
      "No. The website offers no online payment and never asks for your bank details. Purchases are paid directly to the business.",
  },
  {
    question: "What is Horizon Solidaire?",
    answer:
      "It is the social action programme of 1782 Agro Business: help for families in need, orphans and children, food distribution, education and health actions. It is not a registered foundation. Each action is presented on the “Horizon Solidaire” page with its place, its dates and, once validated, its budget.",
  },
  {
    question: "How can I donate?",
    answer:
      "From the “Donate” page: choose an amount and a campaign, then make the transfer to the account shown (Wave and Orange Money are coming soon). Use the reference given so your donation can be identified. The website itself collects no money.",
  },
  {
    question: "Is my donation mixed with sales?",
    answer:
      "No. Donations arrive in the business account, but each one is recorded separately in a donation register, with its own reference. They are used only for Horizon Solidaire actions and are never counted as sales.",
  },
  {
    question: "Will I receive a tax receipt?",
    answer:
      "No. 1782 Agro Business is a sole proprietorship, not an association or a foundation: a donation does not entitle you to a tax receipt or any tax benefit. On request, we can give you a simple confirmation that it was received.",
  },
  {
    question: "My organisation would like to work with you. What should we do?",
    answer:
      "Introduce your organisation and your idea for working together through the partnership form. We will get back to you to discuss it.",
  },
];

export function getFaq(locale: "fr" | "en") {
  return (locale === "en" ? faqEn : faq).map((q) => ({ ...q }));
}
