import { EmailLinks, Notice, ValueOr } from "@/components/Markers";
import { PageHero } from "@/components/ui";
import { site } from "@/config/site";
import { i18n } from "@/i18n/server";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata() {
  const { locale, t } = await i18n();
  return pageMetadata({ title: t("Politique de confidentialité", "Privacy policy", "Política de privacidad", "Informativa sulla privacy"), description: t("Comment 1782 Agro Business protège vos données personnelles.", "How 1782 Agro Business protects your personal data.", "Cómo protege 1782 Agro Business sus datos personales.", "Come 1782 Agro Business protegge i tuoi dati personali."), path: "/confidentialite", locale });
}

export default async function PrivacyPage() {
  const { t } = await i18n();
  return (
    <>
      <PageHero title={t("Politique de confidentialité", "Privacy policy", "Política de privacidad", "Informativa sulla privacy")} crumbs={[{ label: t("Confidentialité", "Privacy", "Privacidad", "Privacy") }]} />
      <section className="section">
        <div className="container prose">
          <Notice tone="warn" title={t("Projet à valider", "Draft to be approved", "Texto pendiente de validación", "Testo da convalidare")}>
            <p>
              {t(
                "Ce texte est une base de travail. Il doit être validé par l'entreprise au regard de la loi sénégalaise n° 2008-12 sur la protection des données à caractère personnel et, le cas échéant, des formalités auprès de la Commission de protection des données personnelles (CDP).",
                "This text is a working draft. It must be approved by the business in the light of Senegalese Law No. 2008-12 on the protection of personal data and, where applicable, the formalities with the Personal Data Protection Commission (CDP).", "Este texto es una base de trabajo. Debe ser validado por la empresa conforme a la ley senegalesa n.º 2008-12 sobre la protección de datos de carácter personal y, en su caso, a los trámites ante la Comisión de Protección de Datos Personales (CDP).", "Questo testo è una base di lavoro. Deve essere convalidato dall'impresa alla luce della legge senegalese n. 2008-12 sulla protezione dei dati personali e, se necessario, degli adempimenti presso la Commissione per la protezione dei dati personali (CDP).",
              )}
            </p>
          </Notice>
          <h2>{t("Responsable du traitement", "Data controller", "Responsable del tratamiento", "Titolare del trattamento")}</h2>
          <p>{site.name}. {t("Contact :", "Contact:", "Contacto:", "Contatto:")} <EmailLinks emails={site.contact.emails} /></p>
          <h2>{t("Données collectées", "Data collected", "Datos recogidos", "Dati raccolti")}</h2>
          <ul>
            <li>
              <strong>{t("Dons :", "Donations:", "Donaciones:", "Donazioni:")}</strong>{" "}
              {t(
                "si vous remplissez le formulaire « Faire un don » : prénom, nom, e-mail, téléphone, montant, moyen de versement, campagne choisie et message éventuel ; puis les informations figurant sur le versement reçu (nom, montant, date, motif). Le site n'effectue aucun paiement et ne collecte jamais de donnée de carte bancaire ni de code de paiement mobile.",
                "if you fill in the “Donate” form: first name, last name, email, phone, amount, payment method, chosen campaign and optional message; then the information shown on the payment received (name, amount, date, reference). The website makes no payment and never collects bank card data or mobile payment codes.", "si rellena el formulario «Hacer una donación»: nombre, apellidos, correo electrónico, teléfono, importe, forma de pago, campaña elegida y mensaje opcional; y después la información que figura en el ingreso recibido (nombre, importe, fecha, concepto). El sitio no realiza ningún pago y nunca recoge datos de tarjetas bancarias ni códigos de pago móvil.", "se compili il modulo «Fai una donazione»: nome, cognome, e-mail, telefono, importo, metodo di versamento, campagna scelta ed eventuale messaggio; poi le informazioni riportate sul versamento ricevuto (nome, importo, data, causale). Il sito non effettua alcun pagamento e non raccoglie mai dati di carte di pagamento né codici di pagamento mobile.",
              )}
            </li>
            <li>
              <strong>{t("Espace d'administration :", "Administration area:", "Espacio de administración:", "Area di amministrazione:")}</strong>{" "}
              {t(
                "nom, adresse e-mail et rôle des personnes habilitées, et un historique des modifications (auteur, date, action).",
                "name, email address and role of authorised people, and a history of changes (author, date, action).", "nombre, correo electrónico y función de las personas autorizadas, y un historial de modificaciones (autor, fecha, acción).", "nome, indirizzo e-mail e ruolo delle persone autorizzate, e uno storico delle modifiche (autore, data, azione).",
              )}
            </li>
            <li>
              <strong>{t("Formulaires de contact, commande, partenariat et bénévolat :", "Contact, order, partnership and volunteering forms:", "Formularios de contacto, pedido, colaboración y voluntariado:", "Moduli di contatto, ordine, partnership e volontariato:")}</strong>{" "}
              {t("nom, e-mail, téléphone facultatif, organisation, message.", "name, email, optional phone number, organisation, message.", "nombre, correo electrónico, teléfono opcional, organización, mensaje.", "nome, e-mail, telefono facoltativo, organizzazione, messaggio.")}
            </li>
          </ul>
          <h2>{t("Finalités", "Purposes", "Finalidades", "Finalità")}</h2>
          <p>
            {t(
              "Traiter les dons et en assurer le suivi comptable, répondre à vos demandes, organiser le bénévolat et les partenariats. Vos données ne sont ni vendues ni cédées à des tiers à des fins commerciales.",
              "Processing donations and keeping their accounts, answering your requests, organising volunteering and partnerships. Your data is never sold or passed on to third parties for commercial purposes.", "Gestionar las donaciones y llevar su seguimiento contable, responder a sus solicitudes, organizar el voluntariado y las colaboraciones. Sus datos no se venden ni se ceden a terceros con fines comerciales.", "Gestire le donazioni e assicurarne il monitoraggio contabile, rispondere alle tue richieste, organizzare il volontariato e le partnership. I tuoi dati non vengono né venduti né ceduti a terzi per fini commerciali.",
            )}
          </p>
          <h2>{t("Destinataires", "Recipients", "Destinatarios", "Destinatari")}</h2>
          <p>
            {t(
              "Les personnes habilitées de l'entreprise, la banque qui tient le compte de réception des dons et, techniquement, les hébergeurs du site (site, base de données, stockage des fichiers).",
              "Authorised people at the business, the bank holding the account that receives donations and, technically, the website's hosting providers (website, database, file storage).", "Las personas autorizadas de la empresa, el banco que gestiona la cuenta de recepción de las donaciones y, a nivel técnico, los proveedores de alojamiento del sitio (sitio, base de datos, almacenamiento de archivos).", "Le persone autorizzate dell'impresa, la banca che gestisce il conto di ricevimento delle donazioni e, dal punto di vista tecnico, i fornitori di hosting del sito (sito, database, archiviazione dei file).",
            )}
          </p>
          <h2>{t("Durée de conservation", "Retention period", "Plazo de conservación", "Periodo di conservazione")}</h2>
          <p><ValueOr value={null} label={t("Durées de conservation à définir", "Retention periods to be defined", "Plazos de conservación por definir", "Periodi di conservazione da definire")} /></p>
          <h2>{t("Cookies et mesure d'audience", "Cookies and audience measurement", "Cookies y medición de audiencia", "Cookie e misurazione del pubblico")}</h2>
          <p>
            {t(
              "Ce site n'utilise aucun cookie publicitaire, aucun traceur de réseau social et aucun outil de mesure d'audience. Seul un petit cookie technique mémorise la langue choisie (français, anglais, espagnol ou italien) si vous en changez. Les polices de caractères sont hébergées sur le site lui-même. Aucun bandeau de consentement n'est donc nécessaire. Si des outils de ce type étaient ajoutés, cette page serait mise à jour et votre consentement serait demandé au préalable.",
              "This website uses no advertising cookies, no social media trackers and no audience measurement tools. A small technical cookie only remembers the language you chose (French, English, Spanish or Italian) if you change it. Fonts are hosted on the website itself. No consent banner is therefore needed. If such tools were ever added, this page would be updated and your consent would be asked first.", "Este sitio no utiliza ninguna cookie publicitaria, ningún rastreador de redes sociales ni ninguna herramienta de medición de audiencia. Solo una pequeña cookie técnica guarda el idioma elegido (francés, inglés, español o italiano) si lo cambia. Las fuentes tipográficas están alojadas en el propio sitio. Por eso no se necesita ningún aviso de consentimiento. Si se añadieran herramientas de este tipo, esta página se actualizaría y se le pediría su consentimiento previamente.", "Questo sito non utilizza alcun cookie pubblicitario, alcun tracciante dei social network né alcuno strumento di misurazione del pubblico. Solo un piccolo cookie tecnico memorizza la lingua scelta (francese, inglese, spagnolo o italiano) se la cambi. I caratteri tipografici sono ospitati sul sito stesso. Non è quindi necessario alcun banner di consenso. Se venissero aggiunti strumenti di questo tipo, questa pagina verrebbe aggiornata e ti verrebbe chiesto prima il consenso.",
            )}
          </p>
          <h2>{t("Vos droits", "Your rights", "Sus derechos", "I tuoi diritti")}</h2>
          <p>
            {t(
              "Vous pouvez demander l'accès, la rectification ou la suppression de vos données, ou vous opposer à leur traitement, en nous écrivant.",
              "You can ask to access, correct or delete your data, or object to its processing, by writing to us.", "Puede solicitar el acceso, la rectificación o la supresión de sus datos, u oponerse a su tratamiento, escribiéndonos.", "Puoi chiedere l'accesso, la rettifica o la cancellazione dei tuoi dati, oppure opporti al loro trattamento, scrivendoci.",
            )}
          </p>
        </div>
      </section>
    </>
  );
}
