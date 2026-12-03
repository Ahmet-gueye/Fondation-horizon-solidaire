import Link from "next/link";
import { EmailLinks, ValueOr } from "@/components/Markers";
import { PageHero } from "@/components/ui";
import { site } from "@/config/site";
import { i18n } from "@/i18n/server";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata() {
  const { locale, t } = await i18n();
  return pageMetadata({ title: t("Mentions légales", "Legal notice", "Aviso legal", "Note legali"), description: t("Mentions légales du site de 1782 Agro Business.", "Legal notice of the 1782 Agro Business website.", "Aviso legal del sitio de 1782 Agro Business.", "Note legali del sito di 1782 Agro Business."), path: "/mentions-legales", locale });
}

/**
 * Mentions légales. Par décision de l'exploitant, le NINEA, le RCCM et l'adresse personnelle
 * ne sont jamais publiés sur le site : ils sont communiqués sur demande, par écrit.
 */
export default async function LegalPage() {
  const { t } = await i18n();
  const { legal, contact } = site;
  return (
    <>
      <PageHero title={t("Mentions légales", "Legal notice", "Aviso legal", "Note legali")} crumbs={[{ label: t("Mentions légales", "Legal notice", "Aviso legal", "Note legali") }]} />
      <section className="section">
        <div className="container prose">
          <h2>{t("Éditeur du site", "Website publisher", "Editor del sitio", "Editore del sito")}</h2>
          <dl className="info-list">
            <div><dt>{t("Dénomination", "Name", "Denominación", "Denominazione")}</dt><dd>{site.name}</dd></div>
            {legal.legalForm ? <div><dt>{t("Forme juridique", "Legal form", "Forma jurídica", "Forma giuridica")}</dt><dd>{t(legal.legalForm, "Sole proprietorship (entreprise individuelle)", "Empresa individual (entreprise individuelle)", "Impresa individuale (entreprise individuelle)")}</dd></div> : null}
            <div><dt>{t("Pays", "Country", "País", "Paese")}</dt><dd>{t(site.country, site.en.country, site.es.country, site.it.country)}</dd></div>
            {legal.headquarters ? <div><dt>{t("Localisation", "Location", "Ubicación", "Sede")}</dt><dd>{legal.headquarters}</dd></div> : null}
            <div><dt>{t("Contact", "Contact", "Contacto", "Contatti")}</dt><dd><EmailLinks emails={contact.emails} />{contact.phone ? <> · <a href={`tel:${contact.phone.replace(/\s/g, "")}`}>{contact.phone}</a></> : null}</dd></div>
            {legal.publicationDirector ? <div><dt>{t("Directeur de la publication", "Publication director", "Director de la publicación", "Direttore della pubblicazione")}</dt><dd>{legal.publicationDirector}</dd></div> : null}
          </dl>
          <p>
            {t(
              "Les informations d'immatriculation de l'entreprise sont communiquées sur demande écrite, via la page Contact.",
              "The business's registration details are provided on written request, through the Contact page.", "Los datos de inscripción registral de la empresa se facilitan previa solicitud por escrito a través de la página Contacto.", "I dati di registrazione dell'impresa sono comunicati su richiesta scritta, tramite la pagina Contatti.",
            )}{" "}
            <Link href="/contact">{t("Nous écrire", "Write to us", "Escribirnos", "Scrivici")}</Link>
          </p>
          <h2>{t("Hébergement", "Hosting", "Alojamiento", "Hosting")}</h2>
          <p><ValueOr value={legal.host} label={t("Nom et adresse de l'hébergeur à compléter", "Host name and address to be added", "Nombre y dirección del proveedor de alojamiento pendientes", "Nome e indirizzo del fornitore di hosting da completare")} /></p>
          <h2>{t("Propriété intellectuelle", "Intellectual property", "Propiedad intelectual", "Proprietà intellettuale")}</h2>
          <p>
            {t(
              `Les textes et éléments graphiques de ce site sont la propriété de ${site.name} ou utilisés avec autorisation. Toute reproduction sans accord préalable est interdite. Les images signalées « Image d'illustration » sont des photos libres de droits qui ne représentent pas l'exploitation ; les autres photos sont publiées avec l'accord des personnes concernées.`,
              `The texts and graphic elements of this website are the property of ${site.name} or used with permission. Any reproduction without prior consent is prohibited. Images marked “Illustrative image” are royalty-free photos that do not show the farm; other photos are published with the consent of the people concerned.`, `Los textos y elementos gráficos de este sitio son propiedad de ${site.name} o se utilizan con autorización. Queda prohibida cualquier reproducción sin consentimiento previo. Las imágenes marcadas como «Imagen ilustrativa» son fotos libres de derechos que no representan la explotación; las demás fotos se publican con el consentimiento de las personas afectadas.`, `I testi e gli elementi grafici di questo sito sono di proprietà di ${site.name} o utilizzati con autorizzazione. È vietata qualsiasi riproduzione senza previo consenso. Le immagini contrassegnate come «Immagine illustrativa» sono foto libere da diritti che non rappresentano l'azienda agricola; le altre foto sono pubblicate con il consenso delle persone interessate.`,
            )}
          </p>
          <h2>{t("Paiements et dons", "Payments and donations", "Pagos y donaciones", "Pagamenti e donazioni")}</h2>
          <p>
            {t(
              "Le site ne propose aucun paiement en ligne et ne collecte aucune donnée de carte bancaire ni code de paiement mobile. Les ventes se règlent directement avec l'entreprise. Les dons pour Horizon Solidaire, programme social de l'entreprise (qui n'est pas une fondation enregistrée), se font par virement sur le compte indiqué sur la page « Faire un don » ; le formulaire enregistre seulement une intention de don. Ils ne donnent droit à aucun reçu fiscal.",
              "The website offers no online payment and collects no bank card data or mobile payment code. Purchases are paid directly to the business. Donations for Horizon Solidaire, the business's social programme (which is not a registered foundation), are made by bank transfer to the account shown on the “Donate” page; the form only records an intention to give. They do not entitle you to a tax receipt.", "El sitio no ofrece ningún pago en línea ni recoge datos de tarjetas bancarias o códigos de pago móvil. Las ventas se abonan directamente a la empresa. Las donaciones para Horizon Solidaire, programa social de la empresa (que no es una fundación registrada), se realizan por transferencia a la cuenta indicada en la página «Hacer una donación»; el formulario solo registra una intención de donación. No dan derecho a ningún recibo fiscal.", "Il sito non offre alcun pagamento online e non raccoglie dati di carte di pagamento né codici di pagamento mobile. Le vendite si regolano direttamente con l'impresa. Le donazioni per Horizon Solidaire, programma sociale dell'impresa (che non è una fondazione registrata), si effettuano tramite bonifico sul conto indicato nella pagina «Fai una donazione»; il modulo registra solo un'intenzione di donazione. Non danno diritto ad alcuna ricevuta fiscale.",
            )}
          </p>
        </div>
      </section>
    </>
  );
}
