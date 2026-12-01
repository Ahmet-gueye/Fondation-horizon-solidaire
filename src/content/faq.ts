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
    question: "Que sont vos actions solidaires ?",
    answer:
      "En plus de son activité agricole, l'entreprise mène des actions d'entraide. Chacune est présentée sur la page « Actions solidaires » avec son lieu, ses dates et, une fois validé, son budget.",
  },
  {
    question: "Comment faire un don ?",
    answer:
      "Par virement bancaire, sur le compte indiqué sur la page « Actions solidaires ». Indiquez le motif proposé sur cette page pour que votre don soit bien identifié.",
  },
  {
    question: "Mon don est-il mélangé avec les ventes ?",
    answer:
      "Non. Les dons arrivent sur le compte de l'entreprise, mais chacun est enregistré à part dans un registre des dons, avec sa référence. Ils servent uniquement aux actions solidaires et ne sont jamais comptés comme des ventes.",
  },
  {
    question: "Vais-je recevoir un reçu fiscal ?",
    answer:
      "Non. 1782 Agro Business est une entreprise individuelle, ni une association ni une fondation : un don ne donne droit à aucun reçu fiscal ni avantage fiscal. Sur demande, nous pouvons vous remettre une simple attestation de réception.",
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
    question: "What are your solidarity actions?",
    answer:
      "Alongside its farming business, the company carries out mutual-aid actions. Each one is presented on the “Solidarity actions” page with its place, its dates and, once validated, its budget.",
  },
  {
    question: "How can I donate?",
    answer:
      "By bank transfer, to the account shown on the “Solidarity actions” page. Use the reference suggested on that page so your donation can be identified.",
  },
  {
    question: "Is my donation mixed with sales?",
    answer:
      "No. Donations arrive in the business account, but each one is recorded separately in a donation register, with its own reference. They are used only for solidarity actions and are never counted as sales.",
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
