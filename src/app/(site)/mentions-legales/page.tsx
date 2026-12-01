import Link from "next/link";
import { EmailLinks, ValueOr } from "@/components/Markers";
import { PageHero } from "@/components/ui";
import { site } from "@/config/site";
import { i18n } from "@/i18n/server";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata() {
  const { locale, t } = await i18n();
  return pageMetadata({ title: t("Mentions légales", "Legal notice"), description: t("Mentions légales du site de 1782 Agro Business.", "Legal notice of the 1782 Agro Business website."), path: "/mentions-legales", locale });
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
      <PageHero title={t("Mentions légales", "Legal notice")} crumbs={[{ label: t("Mentions légales", "Legal notice") }]} />
      <section className="section">
        <div className="container prose">
          <h2>{t("Éditeur du site", "Website publisher")}</h2>
          <dl className="info-list">
            <div><dt>{t("Dénomination", "Name")}</dt><dd>{site.name}</dd></div>
            {legal.legalForm ? <div><dt>{t("Forme juridique", "Legal form")}</dt><dd>{t(legal.legalForm, "Sole proprietorship (entreprise individuelle)")}</dd></div> : null}
            <div><dt>{t("Pays", "Country")}</dt><dd>{t(site.country, site.en.country)}</dd></div>
            {legal.headquarters ? <div><dt>{t("Localisation", "Location")}</dt><dd>{legal.headquarters}</dd></div> : null}
            <div><dt>{t("Contact", "Contact")}</dt><dd><EmailLinks emails={contact.emails} />{contact.phone ? <> · <a href={`tel:${contact.phone.replace(/\s/g, "")}`}>{contact.phone}</a></> : null}</dd></div>
            {legal.publicationDirector ? <div><dt>{t("Directeur de la publication", "Publication director")}</dt><dd>{legal.publicationDirector}</dd></div> : null}
          </dl>
          <p>
            {t(
              "Les informations d'immatriculation de l'entreprise sont communiquées sur demande écrite, via la page Contact.",
              "The business's registration details are provided on written request, through the Contact page.",
            )}{" "}
            <Link href="/contact">{t("Nous écrire", "Write to us")}</Link>
          </p>
          <h2>{t("Hébergement", "Hosting")}</h2>
          <p><ValueOr value={legal.host} label={t("Nom et adresse de l'hébergeur à compléter", "Host name and address to be added")} /></p>
          <h2>{t("Propriété intellectuelle", "Intellectual property")}</h2>
          <p>
            {t(
              `Les textes et éléments graphiques de ce site sont la propriété de ${site.name} ou utilisés avec autorisation. Toute reproduction sans accord préalable est interdite. Les images signalées « Image d'illustration » sont des photos libres de droits qui ne représentent pas l'exploitation ; les autres photos sont publiées avec l'accord des personnes concernées.`,
              `The texts and graphic elements of this website are the property of ${site.name} or used with permission. Any reproduction without prior consent is prohibited. Images marked “Illustrative image” are royalty-free photos that do not show the farm; other photos are published with the consent of the people concerned.`,
            )}
          </p>
          <h2>{t("Paiements et dons", "Payments and donations")}</h2>
          <p>
            {t(
              "Le site ne propose aucun paiement en ligne et ne collecte aucune donnée de carte bancaire ni code de paiement mobile. Les ventes se règlent directement avec l'entreprise. Les dons pour Horizon Solidaire, programme social de l'entreprise (qui n'est pas une fondation enregistrée), se font par virement sur le compte indiqué sur la page « Faire un don » ; le formulaire enregistre seulement une intention de don. Ils ne donnent droit à aucun reçu fiscal.",
              "The website offers no online payment and collects no bank card data or mobile payment code. Purchases are paid directly to the business. Donations for Horizon Solidaire, the business's social programme (which is not a registered foundation), are made by bank transfer to the account shown on the “Donate” page; the form only records an intention to give. They do not entitle you to a tax receipt.",
            )}
          </p>
        </div>
      </section>
    </>
  );
}
