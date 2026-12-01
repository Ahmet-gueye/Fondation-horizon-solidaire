import Link from "next/link";
import { PageHero } from "@/components/ui";
import { bankAccount, bankAccountReady } from "@/config/donations";
import { site } from "@/config/site";
import { i18n } from "@/i18n/server";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata() {
  const { locale, t } = await i18n();
  return pageMetadata({ title: t("Conditions de don", "Donation terms"), description: t("Conditions applicables aux dons faits à 1782 Agro Business pour ses actions solidaires.", "Terms applying to donations made to 1782 Agro Business for its solidarity actions."), path: "/conditions-de-don", locale });
}

export default async function DonationTermsPage() {
  const { t } = await i18n();
  const ready = bankAccountReady();
  return (
    <>
      <PageHero title={t("Conditions de don", "Donation terms")} crumbs={[{ href: "/actions-solidaires", label: t("Actions solidaires", "Solidarity actions") }, { label: t("Conditions de don", "Donation terms") }]} />
      <section className="section">
        <div className="container prose">
          <h2>{t("Objet", "Purpose")}</h2>
          <p>
            {t(
              `Les présentes conditions encadrent les dons faits à ${site.name}, entreprise individuelle, pour financer ses actions solidaires. Elles ne concernent pas les ventes de l'entreprise.`,
              `These terms govern donations made to ${site.name}, a sole proprietorship, to fund its solidarity actions. They do not cover the business's sales.`,
            )}
          </p>
          <h2>{t("Mode de don", "How to give")}</h2>
          <p>
            {t(
              `Les dons se font par virement bancaire sur le compte de l'entreprise (titulaire : ${bankAccount.holder ?? site.name} ; devise : ${bankAccount.currency}), dont les coordonnées figurent sur la page « Actions solidaires ». Le site ne propose aucun paiement en ligne. Un don n'est considéré comme reçu qu'une fois le virement constaté sur le relevé du compte.`,
              `Donations are made by bank transfer to the business's account (holder: ${bankAccount.holder ?? site.name}; currency: ${bankAccount.currency}), whose details are shown on the “Solidarity actions” page. The website offers no online payment. A donation is only considered received once the transfer appears on the account statement.`,
            )}
            {ready ? null : t(" Les coordonnées bancaires seront publiées prochainement.", " The bank details will be published soon.")}
          </p>
          <h2>{t("Séparation des dons et des ventes", "Donations kept apart from sales")}</h2>
          <p>
            {t(
              "Le compte de réception des dons est aussi celui de l'activité commerciale. Pour cette raison, chaque don est enregistré individuellement dans un registre des dons, avec sa référence et le justificatif du virement. Un don n'est jamais compté comme une vente et ne finance jamais l'activité agricole ou commerciale.",
              "The account that receives donations is also the business account. For this reason, each donation is recorded individually in a donation register, with its reference and the transfer record. A donation is never counted as a sale and never funds the farming or commercial business.",
            )}
          </p>
          <h2>{t("Affectation", "Allocation")}</h2>
          <p>
            {t(
              "Le motif du virement permet d'affecter le don à l'action ou à la campagne choisie. Sans motif précis, le don est affecté aux actions solidaires prioritaires.",
              "The transfer reference lets the donation be allocated to the chosen action or campaign. Without a clear reference, the donation goes to the priority solidarity actions.",
            )}
          </p>
          <h2>{t("Reçus et fiscalité", "Receipts and tax")}</h2>
          <p>
            {t(
              `${site.name} est une entreprise individuelle, ni une association ni une fondation : un don ne donne droit à aucun reçu fiscal ni à aucun avantage fiscal. Sur demande, une simple attestation de réception du don peut être remise.`,
              `${site.name} is a sole proprietorship, not an association or a foundation: a donation does not entitle you to a tax receipt or any tax benefit. On request, a simple confirmation that the donation was received can be provided.`,
            )}
          </p>
          <h2>{t("Sécurité", "Security")}</h2>
          <p>{t("Le site ne demande et ne conserve jamais vos coordonnées bancaires ni votre numéro de carte. Les seules coordonnées bancaires valables pour donner sont celles de la page « Actions solidaires » : méfiez-vous de tout message vous en communiquant d'autres.", "The website never asks for or stores your bank details or card number. The only valid bank details for giving are those on the “Solidarity actions” page: be wary of any message giving you different ones.")}</p>
          <h2>{t("Questions et remboursement", "Questions and refunds")}</h2>
          <p>
            <Link href="/contact?type=projet">{t("Contactez-nous", "Contact us")}</Link>{" "}
            {t("en indiquant la date, le montant et le motif de votre virement pour toute question ou demande de remboursement.", "with the date, amount and reference of your transfer for any question or refund request.")}
          </p>
          <h2>{t("Données personnelles", "Personal data")}</h2>
          <p>{t("Voir la", "See the")} <Link href="/confidentialite">{t("politique de confidentialité", "privacy policy")}</Link>.</p>
        </div>
      </section>
    </>
  );
}
