import Link from "next/link";
import { Notice } from "@/components/Markers";
import { PageHero } from "@/components/ui";
import { bankAccount, bankAccountReady } from "@/config/donations";
import { site } from "@/config/site";
import { i18n } from "@/i18n/server";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata() {
  const { locale, t } = await i18n();
  return pageMetadata({ title: t("Conditions de don", "Donation terms"), description: t("Conditions applicables aux dons faits à la Fondation Horizon Solidaire.", "Terms applying to donations made to Fondation Horizon Solidaire."), path: "/conditions-de-don", locale });
}

export default async function DonationTermsPage() {
  const { t } = await i18n();
  const ready = bankAccountReady();
  return (
    <>
      <PageHero title={t("Conditions de don", "Donation terms")} crumbs={[{ label: t("Conditions de don", "Donation terms") }]} />
      <section className="section">
        <div className="container prose">
          <Notice tone="warn" title={t("Texte à faire valider", "Text to be approved")}>
            <p>{t("Ces conditions sont une base de travail à faire valider par la fondation.", "These terms are a working draft to be approved by the foundation.")}</p>
          </Notice>
          <h2>{t("Objet", "Purpose")}</h2>
          <p>{t(`Les présentes conditions encadrent les dons faits au profit de la ${site.name}.`, `These terms govern donations made to ${site.name}.`)}</p>
          <h2>{t("Mode de don", "How to give")}</h2>
          <p>
            {t(
              `Les dons se font par virement bancaire sur le compte indiqué (devise : ${bankAccount.currency}), dont les coordonnées figurent sur la page « Nous soutenir ». Le site ne propose aucun paiement en ligne. Un don n'est considéré comme reçu qu'une fois le virement constaté sur le relevé du compte.`,
              `Donations are made by bank transfer to the account given (currency: ${bankAccount.currency}), whose details are shown on the “Support us” page. The website offers no online payment. A donation is only considered received once the transfer appears on the account statement.`,
            )}
            {ready ? null : t(" Les coordonnées bancaires seront publiées prochainement.", " The bank details will be published soon.")}
            {ready && bankAccount.foundersAccount
              ? t(
                  ` La fondation étant en cours de création, ce compte est celui de l'entreprise de son fondateur (${bankAccount.holder}). Chaque don reçu y est enregistré individuellement dans le registre des dons de la fondation.`,
                  ` As the foundation is still being set up, this account belongs to its founder's company (${bankAccount.holder}). Every donation received is recorded individually in the foundation's donation register.`,
                )
              : null}
          </p>
          <h2>{t("Affectation", "Allocation")}</h2>
          <p>
            {t(
              "Le motif du virement permet d'affecter le don au programme ou à la campagne choisi. Sans motif précis, le don est affecté aux besoins prioritaires de la fondation.",
              "The transfer reference lets the donation be allocated to the chosen programme or campaign. Without a clear reference, the donation goes to the foundation's priority needs.",
            )}
          </p>
          <h2>{t("Sécurité", "Security")}</h2>
          <p>{t("Le site ne demande et ne conserve jamais vos coordonnées bancaires ni votre numéro de carte. Les seules coordonnées bancaires valables pour donner sont celles de la page « Nous soutenir » : méfiez-vous de tout message vous en communiquant d'autres.", "The website never asks for or stores your bank details or card number. The only valid bank details for giving are those on the “Support us” page: be wary of any message giving you different ones.")}</p>
          <h2>{t("Reçus et fiscalité", "Receipts and tax")}</h2>
          <p>
            {t(
              "La délivrance de reçus et les éventuels avantages fiscaux dépendent du statut juridique réel de la fondation et de la législation applicable. Aucun avantage fiscal n'est garanti à ce stade.",
              "Whether receipts can be issued, and any tax benefit, depends on the foundation's actual legal status and on the applicable law. No tax benefit is guaranteed at this stage.",
            )}
          </p>
          <h2>{t("Questions et remboursement", "Questions and refunds")}</h2>
          <p>
            <Link href="/contact?type=projet">{t("Contactez la fondation", "Contact the foundation")}</Link>{" "}
            {t("en indiquant la date, le montant et le motif de votre virement pour toute question ou demande de remboursement.", "with the date, amount and reference of your transfer for any question or refund request.")}
          </p>
          <h2>{t("Données personnelles", "Personal data")}</h2>
          <p>{t("Voir la", "See the")} <Link href="/confidentialite">{t("politique de confidentialité", "privacy policy")}</Link>.</p>
        </div>
      </section>
    </>
  );
}
