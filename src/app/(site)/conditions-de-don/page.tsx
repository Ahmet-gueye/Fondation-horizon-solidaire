import Link from "next/link";
import { PageHero } from "@/components/ui";
import { bankAccount, bankAccountReady } from "@/config/donations";
import { site } from "@/config/site";
import { i18n } from "@/i18n/server";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata() {
  const { locale, t } = await i18n();
  return pageMetadata({ title: t("Conditions de don", "Donation terms", "Condiciones de donación", "Condizioni di donazione"), description: t("Conditions applicables aux dons faits à 1782 Agro Business pour ses actions solidaires.", "Terms applying to donations made to 1782 Agro Business for its solidarity actions.", "Condiciones aplicables a las donaciones realizadas a 1782 Agro Business para sus acciones solidarias.", "Condizioni applicabili alle donazioni fatte a 1782 Agro Business per le sue azioni solidali."), path: "/conditions-de-don", locale });
}

export default async function DonationTermsPage() {
  const { t } = await i18n();
  const ready = bankAccountReady();
  return (
    <>
      <PageHero title={t("Conditions de don", "Donation terms", "Condiciones de donación", "Condizioni di donazione")} crumbs={[{ href: "/horizon-solidaire", label: "Horizon Solidaire" }, { label: t("Conditions de don", "Donation terms", "Condiciones de donación", "Condizioni di donazione") }]} />
      <section className="section">
        <div className="container prose">
          <h2>{t("Objet", "Purpose", "Objeto", "Oggetto")}</h2>
          <p>
            {t(
              `Les présentes conditions encadrent les dons faits à ${site.name}, entreprise individuelle, pour financer les actions de son programme social Horizon Solidaire. Elles ne concernent pas les ventes de l'entreprise.`,
              `These terms govern donations made to ${site.name}, a sole proprietorship, to fund the actions of its social programme, Horizon Solidaire. They do not cover the business's sales.`, `Las presentes condiciones regulan las donaciones realizadas a ${site.name}, empresa individual, para financiar las acciones de su programa social Horizon Solidaire. No se aplican a las ventas de la empresa.`, `Le presenti condizioni disciplinano le donazioni fatte a ${site.name}, impresa individuale, per finanziare le azioni del suo programma sociale Horizon Solidaire. Non riguardano le vendite dell'impresa.`,
            )}
          </p>
          <h2>{t("Mode de don", "How to give", "Forma de donación", "Modalità di donazione")}</h2>
          <p>
            {t(
              `Les dons se font par virement bancaire sur le compte de l'entreprise (titulaire : ${bankAccount.holder ?? site.name} ; devise : ${bankAccount.currency}), dont les coordonnées figurent sur la page « Faire un don ». Wave et Orange Money seront proposés dès que les numéros de l'entreprise seront publiés. Le formulaire du site enregistre seulement votre intention de don et vous donne une référence à indiquer en motif : il n'effectue aucun paiement. Un don n'est considéré comme reçu qu'une fois le versement constaté sur le relevé.`,
              `Donations are made by bank transfer to the business's account (holder: ${bankAccount.holder ?? site.name}; currency: ${bankAccount.currency}), whose details are shown on the “Donate” page. Wave and Orange Money will be offered once the business's numbers are published. The website form only records your intention to give and gives you a reference to use as the payment reference: it makes no payment. A donation is only considered received once the payment appears on the statement.`, `Las donaciones se realizan por transferencia bancaria a la cuenta de la empresa (titular: ${bankAccount.holder ?? site.name}; moneda: ${bankAccount.currency}), cuyos datos figuran en la página «Hacer una donación». Wave y Orange Money se ofrecerán en cuanto se publiquen los números de la empresa. El formulario del sitio solo registra su intención de donar y le da una referencia que debe indicar como concepto: no realiza ningún pago. Una donación solo se considera recibida una vez que el ingreso aparece en el extracto.`, `Le donazioni si effettuano tramite bonifico bancario sul conto dell'impresa (intestatario: ${bankAccount.holder ?? site.name}; valuta: ${bankAccount.currency}), i cui estremi sono riportati nella pagina «Fai una donazione». Wave e Orange Money saranno proposti non appena saranno pubblicati i numeri dell'impresa. Il modulo del sito registra solo la tua intenzione di donare e ti fornisce un riferimento da indicare come causale: non effettua alcun pagamento. Una donazione è considerata ricevuta solo quando il versamento compare sull'estratto conto.`,
            )}
            {ready ? null : t(" Les coordonnées bancaires seront publiées prochainement.", " The bank details will be published soon.", " Los datos bancarios se publicarán próximamente.", " Le coordinate bancarie saranno pubblicate a breve.")}
          </p>
          <h2>{t("Séparation des dons et des ventes", "Donations kept apart from sales", "Separación entre donaciones y ventas", "Separazione tra donazioni e vendite")}</h2>
          <p>
            {t(
              "Le compte de réception des dons est aussi celui de l'activité commerciale. Pour cette raison, chaque don est enregistré individuellement dans un registre des dons, avec sa référence et le justificatif du virement. Un don n'est jamais compté comme une vente et ne finance jamais l'activité agricole ou commerciale.",
              "The account that receives donations is also the business account. For this reason, each donation is recorded individually in a donation register, with its reference and the transfer record. A donation is never counted as a sale and never funds the farming or commercial business.", "La cuenta en la que se reciben las donaciones es también la de la actividad comercial. Por eso, cada donación se anota individualmente en un registro de donaciones, con su referencia y el justificante de la transferencia. Una donación nunca se contabiliza como venta ni financia nunca la actividad agrícola o comercial.", "Il conto su cui si ricevono le donazioni è anche quello dell'attività commerciale. Per questo motivo ogni donazione viene annotata singolarmente in un registro delle donazioni, con il suo riferimento e la ricevuta del bonifico. Una donazione non viene mai conteggiata come vendita e non finanzia mai l'attività agricola o commerciale.",
            )}
          </p>
          <h2>{t("Affectation", "Allocation", "Destino", "Destinazione")}</h2>
          <p>
            {t(
              "Le motif du virement permet d'affecter le don à l'action ou à la campagne choisie. Sans motif précis, le don est affecté aux besoins prioritaires d'Horizon Solidaire.",
              "The transfer reference lets the donation be allocated to the chosen action or campaign. Without a clear reference, the donation goes to Horizon Solidaire's most pressing needs.", "El concepto de la transferencia permite destinar la donación a la acción o campaña elegida. Sin un concepto preciso, la donación se destina a las necesidades prioritarias de Horizon Solidaire.", "La causale del bonifico permette di destinare la donazione all'azione o alla campagna scelta. In assenza di una causale precisa, la donazione è destinata ai bisogni prioritari di Horizon Solidaire.",
            )}
          </p>
          <h2>{t("Reçus et fiscalité", "Receipts and tax", "Recibos y fiscalidad", "Ricevute e fiscalità")}</h2>
          <p>
            {t(
              `Horizon Solidaire est une initiative de ${site.name}, entreprise individuelle, et n'est ni une association ni une fondation enregistrée : un don ne donne droit à aucun reçu fiscal ni à aucun avantage fiscal. Sur demande, une simple attestation de réception du don peut être remise.`,
              `Horizon Solidaire is an initiative of ${site.name}, a sole proprietorship, and is neither an association nor a registered foundation: a donation does not entitle you to a tax receipt or any tax benefit. On request, a simple confirmation that the donation was received can be provided.`, `Horizon Solidaire es una iniciativa de ${site.name}, empresa individual, y no es ni una asociación ni una fundación registrada: una donación no da derecho a ningún recibo fiscal ni a ninguna ventaja fiscal. Previa solicitud, se puede entregar un simple certificado de recepción de la donación.`, `Horizon Solidaire è un'iniziativa di ${site.name}, impresa individuale, e non è né un'associazione né una fondazione registrata: una donazione non dà diritto ad alcuna ricevuta fiscale né ad alcun beneficio fiscale. Su richiesta può essere rilasciata una semplice attestazione di ricevimento della donazione.`,
            )}
          </p>
          <h2>{t("Sécurité", "Security", "Seguridad", "Sicurezza")}</h2>
          <p>{t("Le site ne demande et ne conserve jamais vos coordonnées bancaires ni votre numéro de carte. Les seules coordonnées bancaires valables pour donner sont celles de la page « Faire un don » : méfiez-vous de tout message vous en communiquant d'autres.", "The website never asks for or stores your bank details or card number. The only valid bank details for giving are those on the “Donate” page: be wary of any message giving you different ones.", "El sitio nunca le pide ni guarda sus datos bancarios ni el número de su tarjeta. Los únicos datos bancarios válidos para donar son los de la página «Hacer una donación»: desconfíe de cualquier mensaje que le comunique otros.", "Il sito non ti chiede né conserva mai le tue coordinate bancarie o il numero della tua carta. Le uniche coordinate bancarie valide per donare sono quelle della pagina «Fai una donazione»: diffida di qualsiasi messaggio che te ne comunichi altre.")}</p>
          <h2>{t("Questions et remboursement", "Questions and refunds", "Preguntas y reembolsos", "Domande e rimborsi")}</h2>
          <p>
            <Link href="/contact?type=projet">{t("Contactez-nous", "Contact us", "Contáctenos", "Contattaci")}</Link>{" "}
            {t("en indiquant la date, le montant et le motif de votre virement pour toute question ou demande de remboursement.", "with the date, amount and reference of your transfer for any question or refund request.", "indicando la fecha, el importe y el concepto de su transferencia para cualquier pregunta o solicitud de reembolso.", "indicando la data, l'importo e la causale del bonifico per qualsiasi domanda o richiesta di rimborso.")}
          </p>
          <h2>{t("Données personnelles", "Personal data", "Datos personales", "Dati personali")}</h2>
          <p>{t("Voir la", "See the", "Consulte la", "Consulta la nostra")} <Link href="/confidentialite">{t("politique de confidentialité", "privacy policy", "política de privacidad", "informativa sulla privacy")}</Link>.</p>
        </div>
      </section>
    </>
  );
}
