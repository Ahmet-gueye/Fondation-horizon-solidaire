import type { Locale } from "@/i18n";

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
      "Par virement bancaire sur le compte indiqué sur la page « Faire un don », depuis le Sénégal ou depuis l'étranger (virement SWIFT en dollars américains, USD). Indiquez votre nom et, si vous le souhaitez, la campagne soutenue dans le motif du virement pour que votre don soit bien identifié. Le site n'encaisse rien lui-même.",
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
      "By bank transfer to the account shown on the “Donate” page, from Senegal or from abroad (SWIFT transfer in US dollars, USD). Put your name and, if you wish, the campaign you are supporting in the transfer reference so your donation can be identified. The website itself collects no money.",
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

/** Version espagnole (même ordre que la version française). */
export const faqEs: { question: string; answer: string }[] = [
  {
    question: "¿Cómo puedo comprar sus productos o ganado?",
    answer:
      "Escríbanos mediante el formulario de contacto (opción «Pedido o consulta de precio») o llámenos. Le responderemos con la disponibilidad del momento y los precios.",
  },
  {
    question: "¿Se puede pagar en el sitio?",
    answer:
      "No. El sitio no ofrece ningún pago en línea y nunca le pide sus datos bancarios. Las ventas se abonan directamente a la empresa.",
  },
  {
    question: "¿Qué es Horizon Solidaire?",
    answer:
      "Es el programa de acción social de 1782 Agro Business: ayuda a familias necesitadas, a huérfanos y a niños, reparto de alimentos, acciones educativas y sanitarias. No es una fundación registrada. Cada acción se presenta en la página «Horizon Solidaire» con su lugar, sus fechas y, una vez validado, su presupuesto.",
  },
  {
    question: "¿Cómo puedo hacer una donación?",
    answer:
      "Por transferencia bancaria a la cuenta indicada en la página «Hacer una donación», desde Senegal o desde el extranjero (transferencia SWIFT en dólares estadounidenses, USD). Indique su nombre y, si lo desea, la campaña que apoya en el concepto de la transferencia para que su donación quede bien identificada. El propio sitio no cobra nada.",
  },
  {
    question: "¿Se mezcla mi donación con las ventas?",
    answer:
      "No. Las donaciones llegan a la cuenta de la empresa, pero cada una se anota aparte en un registro de donaciones, con su referencia. Se destinan únicamente a las acciones de Horizon Solidaire y nunca se contabilizan como ventas.",
  },
  {
    question: "¿Recibiré un recibo fiscal?",
    answer:
      "No. Horizon Solidaire es una iniciativa de 1782 Agro Business, empresa individual, y no es ni una asociación ni una fundación registrada: una donación no da derecho a ningún recibo fiscal ni ventaja fiscal. Previa solicitud, podemos entregarle un simple certificado de recepción.",
  },
  {
    question: "Mi organización desea colaborar con ustedes. ¿Qué debo hacer?",
    answer:
      "Preséntenos su organización y su idea de colaboración mediante el formulario de colaboración. Nos pondremos en contacto con usted para hablarlo.",
  },
];

/** Version italienne (même ordre que la version française). */
export const faqIt: { question: string; answer: string }[] = [
  {
    question: "Come posso acquistare i vostri prodotti o il bestiame?",
    answer:
      "Scrivici tramite il modulo di contatto (scegli «Ordine o richiesta di prezzo») oppure chiamaci. Ti risponderemo con le disponibilità del momento e i prezzi.",
  },
  {
    question: "Si può pagare sul sito?",
    answer:
      "No. Il sito non offre alcun pagamento online e non chiede mai le tue coordinate bancarie. Le vendite si regolano direttamente con l'impresa.",
  },
  {
    question: "Che cos'è Horizon Solidaire?",
    answer:
      "È il programma di azioni sociali di 1782 Agro Business: aiuto alle famiglie bisognose, agli orfani e ai bambini, distribuzione di generi alimentari, azioni educative e sanitarie. Non è una fondazione registrata. Ogni azione è presentata nella pagina «Horizon Solidaire» con il luogo, le date e, una volta convalidato, il budget.",
  },
  {
    question: "Come posso fare una donazione?",
    answer:
      "Con un bonifico bancario sul conto indicato nella pagina «Fai una donazione», dal Senegal o dall'estero (bonifico SWIFT in dollari statunitensi, USD). Indica il tuo nome e, se vuoi, la campagna che sostieni nella causale del bonifico affinché la tua donazione sia identificata correttamente. Il sito non incassa nulla direttamente.",
  },
  {
    question: "La mia donazione viene mescolata con le vendite?",
    answer:
      "No. Le donazioni arrivano sul conto dell'impresa, ma ognuna è registrata a parte in un registro delle donazioni, con il suo riferimento. Servono unicamente alle azioni di Horizon Solidaire e non sono mai conteggiate come vendite.",
  },
  {
    question: "Riceverò una ricevuta fiscale?",
    answer:
      "No. Horizon Solidaire è un'iniziativa di 1782 Agro Business, impresa individuale, e non è né un'associazione né una fondazione registrata: una donazione non dà diritto ad alcuna ricevuta fiscale né ad alcun beneficio fiscale. Su richiesta possiamo rilasciarti una semplice attestazione di ricevimento.",
  },
  {
    question: "La mia organizzazione vorrebbe lavorare con voi. Cosa fare?",
    answer:
      "Presentaci la tua organizzazione e la tua idea di collaborazione tramite il modulo di partnership. Ti ricontatteremo per parlarne.",
  },
];

const faqByLocale: Record<Locale, { question: string; answer: string }[]> = { fr: faq, en: faqEn, es: faqEs, it: faqIt };

export function getFaq(locale: Locale) {
  return faqByLocale[locale].map((q) => ({ ...q }));
}
