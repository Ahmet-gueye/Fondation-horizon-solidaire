import { EmailLinks, Notice, ValueOr } from "@/components/Markers";
import { PageHero } from "@/components/ui";
import { site } from "@/config/site";
import { i18n } from "@/i18n/server";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata() {
  const { locale, t } = await i18n();
  return pageMetadata({ title: t("Politique de confidentialité", "Privacy policy"), description: t("Comment 1782 Agro Business protège vos données personnelles.", "How 1782 Agro Business protects your personal data."), path: "/confidentialite", locale });
}

export default async function PrivacyPage() {
  const { t } = await i18n();
  return (
    <>
      <PageHero title={t("Politique de confidentialité", "Privacy policy")} crumbs={[{ label: t("Confidentialité", "Privacy") }]} />
      <section className="section">
        <div className="container prose">
          <Notice tone="warn" title={t("Projet à valider", "Draft to be approved")}>
            <p>
              {t(
                "Ce texte est une base de travail. Il doit être validé par l'entreprise au regard de la loi sénégalaise n° 2008-12 sur la protection des données à caractère personnel et, le cas échéant, des formalités auprès de la Commission de protection des données personnelles (CDP).",
                "This text is a working draft. It must be approved by the business in the light of Senegalese Law No. 2008-12 on the protection of personal data and, where applicable, the formalities with the Personal Data Protection Commission (CDP).",
              )}
            </p>
          </Notice>
          <h2>{t("Responsable du traitement", "Data controller")}</h2>
          <p>{site.name}. {t("Contact :", "Contact:")} <EmailLinks emails={site.contact.emails} /></p>
          <h2>{t("Données collectées", "Data collected")}</h2>
          <ul>
            <li>
              <strong>{t("Dons :", "Donations:")}</strong>{" "}
              {t(
                "si vous remplissez le formulaire « Faire un don » : prénom, nom, e-mail, téléphone, montant, moyen de versement, campagne choisie et message éventuel ; puis les informations figurant sur le versement reçu (nom, montant, date, motif). Le site n'effectue aucun paiement et ne collecte jamais de donnée de carte bancaire ni de code de paiement mobile.",
                "if you fill in the “Donate” form: first name, last name, email, phone, amount, payment method, chosen campaign and optional message; then the information shown on the payment received (name, amount, date, reference). The website makes no payment and never collects bank card data or mobile payment codes.",
              )}
            </li>
            <li>
              <strong>{t("Espace d'administration :", "Administration area:")}</strong>{" "}
              {t(
                "nom, adresse e-mail et rôle des personnes habilitées, et un historique des modifications (auteur, date, action).",
                "name, email address and role of authorised people, and a history of changes (author, date, action).",
              )}
            </li>
            <li>
              <strong>{t("Formulaires de contact, commande, partenariat et bénévolat :", "Contact, order, partnership and volunteering forms:")}</strong>{" "}
              {t("nom, e-mail, téléphone facultatif, organisation, message.", "name, email, optional phone number, organisation, message.")}
            </li>
          </ul>
          <h2>{t("Finalités", "Purposes")}</h2>
          <p>
            {t(
              "Traiter les dons et en assurer le suivi comptable, répondre à vos demandes, organiser le bénévolat et les partenariats. Vos données ne sont ni vendues ni cédées à des tiers à des fins commerciales.",
              "Processing donations and keeping their accounts, answering your requests, organising volunteering and partnerships. Your data is never sold or passed on to third parties for commercial purposes.",
            )}
          </p>
          <h2>{t("Destinataires", "Recipients")}</h2>
          <p>
            {t(
              "Les personnes habilitées de l'entreprise, la banque qui tient le compte de réception des dons et, techniquement, les hébergeurs du site (site, base de données, stockage des fichiers).",
              "Authorised people at the business, the bank holding the account that receives donations and, technically, the website's hosting providers (website, database, file storage).",
            )}
          </p>
          <h2>{t("Durée de conservation", "Retention period")}</h2>
          <p><ValueOr value={null} label={t("Durées de conservation à définir", "Retention periods to be defined")} /></p>
          <h2>{t("Cookies et mesure d'audience", "Cookies and audience measurement")}</h2>
          <p>
            {t(
              "Ce site n'utilise aucun cookie publicitaire, aucun traceur de réseau social et aucun outil de mesure d'audience. Seul un petit cookie technique mémorise la langue choisie (français ou anglais) si vous en changez. Les polices de caractères sont hébergées sur le site lui-même. Aucun bandeau de consentement n'est donc nécessaire. Si des outils de ce type étaient ajoutés, cette page serait mise à jour et votre consentement serait demandé au préalable.",
              "This website uses no advertising cookies, no social media trackers and no audience measurement tools. A small technical cookie only remembers the language you chose (French or English) if you change it. Fonts are hosted on the website itself. No consent banner is therefore needed. If such tools were ever added, this page would be updated and your consent would be asked first.",
            )}
          </p>
          <h2>{t("Vos droits", "Your rights")}</h2>
          <p>
            {t(
              "Vous pouvez demander l'accès, la rectification ou la suppression de vos données, ou vous opposer à leur traitement, en nous écrivant.",
              "You can ask to access, correct or delete your data, or object to its processing, by writing to us.",
            )}
          </p>
        </div>
      </section>
    </>
  );
}
