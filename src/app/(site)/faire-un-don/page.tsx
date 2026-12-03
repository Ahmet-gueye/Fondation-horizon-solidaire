import Link from "next/link";
import { CopyButton } from "@/components/CopyButton";
import { DonationForm } from "@/components/DonationForm";
import { Icon } from "@/components/Icon";
import { EmailLinks, Notice } from "@/components/Markers";
import { PageHero } from "@/components/ui";
import { bankAccount, bankAccountReady, internationalTransfer, internationalTransferReady, mobileMoney, suggestedAmounts } from "@/config/donations";
import { site } from "@/config/site";
import { i18n } from "@/i18n/server";
import { availableMethods, publicAllocationOptions } from "@/lib/promesses/repo";
import { pageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export async function generateMetadata() {
  const { locale, t } = await i18n();
  return pageMetadata({
    title: t("Faire un don", "Donate"),
    description: t(
      "Soutenez Horizon Solidaire, le programme d'actions sociales de 1782 Agro Business : choisissez un montant et une campagne, puis faites votre don par virement.",
      "Support Horizon Solidaire, the social action programme of 1782 Agro Business: choose an amount and a campaign, then give by bank transfer.",
    ),
    path: "/faire-un-don",
    locale,
  });
}

/**
 * Faire un don. Le site n'encaisse rien et ne simule aucun paiement : il enregistre une intention de don et
 * indique les coordonnées (virement, ou Wave / Orange Money quand un numéro est configuré) et le motif.
 */
export default async function DonatePage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const { locale, t } = await i18n();
  const sp = await searchParams;
  const options = await publicAllocationOptions(locale);
  const wanted = typeof sp.campagne === "string" ? `campagne:${sp.campagne}` : typeof sp.domaine === "string" ? `programme:${sp.domaine}` : "general";
  const initialAllocation = options.some((o) => o.value === wanted) ? wanted : "general";
  const ready = bankAccountReady();
  const available = availableMethods();
  const methods = (["virement", "wave", "orange_money"] as const).map((key) => ({
    key,
    available: available.includes(key) && (key !== "virement" || ready),
    number: key === "virement" ? null : mobileMoney[key].number,
    accountName: key === "virement" ? null : mobileMoney[key].accountName,
  }));
  const bank = [
    { label: t("Titulaire du compte", "Account holder"), value: bankAccount.holder, copy: false },
    { label: t("Banque", "Bank"), value: bankAccount.bank, copy: false },
    { label: t("Agence", "Branch"), value: bankAccount.branch, copy: false },
    { label: "RIB", value: bankAccount.rib, copy: true },
    { label: "IBAN", value: bankAccount.iban, copy: true },
    { label: "BIC / SWIFT", value: bankAccount.bic, copy: true },
  ].filter((r): r is { label: string; value: string; copy: boolean } => Boolean(r.value));
  const phone = site.contact.phone;
  const swiftReady = ready && internationalTransferReady();
  const swift = [
    { label: t("Bénéficiaire", "Beneficiary"), value: bankAccount.holder, copy: true, compact: false },
    { label: t("Banque du bénéficiaire", "Beneficiary bank"), value: [bankAccount.bank, bankAccount.branch].filter(Boolean).join(", "), copy: false, compact: false },
    { label: "IBAN", value: bankAccount.iban, copy: true, compact: true },
    { label: "BIC / SWIFT", value: bankAccount.bic, copy: true, compact: true },
    { label: t("Devise du compte", "Account currency"), value: bankAccount.currency, copy: false, compact: false },
  ].filter((r): r is { label: string; value: string; copy: boolean; compact: boolean } => Boolean(r.value));
  const fees = internationalTransfer.receivingFees;

  return (
    <>
      <PageHero
        title={t("Faire un don", "Donate")}
        eyebrow="Horizon Solidaire"
        lead={t(
          "Votre don finance les actions sociales d'Horizon Solidaire, le programme de 1782 Agro Business. Choisissez un montant et la campagne à soutenir.",
          "Your donation funds the social actions of Horizon Solidaire, the programme run by 1782 Agro Business. Choose an amount and the campaign to support.",
        )}
        crumbs={[{ href: "/horizon-solidaire", label: "Horizon Solidaire" }, { label: t("Faire un don", "Donate") }]}
      />
      <section className="section">
        <div className="container split" style={{ alignItems: "start" }}>
          <div className="stack">
            {ready ? (
              <DonationForm
                locale={locale}
                amounts={suggestedAmounts}
                options={options}
                initialAllocation={initialAllocation}
                methods={methods}
                bank={bank}
                beneficiary={`${site.officialName} (${t("entreprise individuelle", "sole proprietorship")})`}
              />
            ) : (
              <div className="card">
                <h2 style={{ fontSize: "1.35rem" }}>{t("Les coordonnées de paiement arrivent bientôt", "Payment details coming soon")}</h2>
                <p>{t("Écrivez-nous pour nous faire part de votre souhait de soutien, et nous vous recontacterons.", "Write to us to let us know you would like to help, and we will get back to you.")}</p>
                <Link href="/contact?type=projet" className="btn"><Icon name="mail" />{t("Nous écrire", "Write to us")}</Link>
              </div>
            )}
          </div>

          <aside className="stack">
            <div className="summary">
              <h2 style={{ fontSize: "1.2rem" }}>{t("Bénéficiaire des dons", "Who receives donations")}</h2>
              <p className="small">
                {t(
                  `Les contributions sont reçues par ${site.officialName}, entreprise individuelle, qui porte le programme Horizon Solidaire. Horizon Solidaire n'est pas une fondation enregistrée.`,
                  `Contributions are received by ${site.officialName}, a sole proprietorship, which runs the Horizon Solidaire programme. Horizon Solidaire is not a registered foundation.`,
                )}
              </p>
              {ready ? (
                <dl className="info-list">
                  {bank.map((r) => (
                    <div key={r.label}>
                      <dt>{r.label}</dt>
                      <dd className="row-wrap" style={{ justifyContent: "space-between" }}>
                        <span style={{ fontFamily: r.copy ? "ui-monospace, monospace" : undefined, overflowWrap: "anywhere", fontWeight: r.copy ? 700 : undefined }}>{r.value}</span>
                        {r.copy ? <CopyButton value={r.value.replace(/\s/g, "")} label={t("Copier", "Copy")} copiedLabel={t("Copié", "Copied")} /> : null}
                      </dd>
                    </div>
                  ))}
                  <div><dt>{t("Devise", "Currency")}</dt><dd>{bankAccount.currency}</dd></div>
                </dl>
              ) : null}
            </div>

            {swiftReady ? (
              <section className="summary" id="virement-international" aria-labelledby="virement-international-titre">
                <h2 id="virement-international-titre" style={{ fontSize: "1.2rem" }}>{t("Virement international (SWIFT)", "International transfer (SWIFT)")}</h2>
                <p className="small">
                  {t(
                    "Vous donnez depuis l'étranger ? Demandez à votre banque un virement international (SWIFT) vers le compte ci-dessous.",
                    "Giving from abroad? Ask your bank for an international (SWIFT) transfer to the account below.",
                  )}
                </p>
                <dl className="info-list">
                  {swift.map((r) => (
                    <div key={r.label}>
                      <dt>{r.label}</dt>
                      <dd className="row-wrap" style={{ justifyContent: "space-between" }}>
                        <span style={{ fontFamily: r.copy ? "ui-monospace, monospace" : undefined, overflowWrap: "anywhere", fontWeight: r.copy ? 700 : undefined }}>{r.value}</span>
                        {r.copy ? <CopyButton value={r.compact ? r.value.replace(/\s/g, "") : r.value} label={t("Copier", "Copy")} copiedLabel={t("Copié", "Copied")} /> : null}
                      </dd>
                    </div>
                  ))}
                </dl>
                <ul className="small mt-2">
                  <li>{t("Délai : en général 1 à 5 jours ouvrés avant que le don arrive sur le compte.", "Timing: usually 1 to 5 business days before the donation reaches the account.")}</li>
                  <li>
                    {t(
                      "Frais : votre banque et les banques intermédiaires peuvent prélever des frais, et le montant est converti en francs CFA (XOF). Ce mode convient surtout aux dons importants.",
                      "Fees: your bank and intermediary banks may charge fees, and the amount is converted into CFA francs (XOF). This option is best suited to larger donations.",
                    )}
                    {fees ? ` ${t("Frais de réception de notre banque :", "Our bank's receiving fees:")} ${fees[locale]}.` : null}
                  </li>
                  <li>
                    {t(
                      "Référence du virement : indiquez le motif donné après le formulaire, ou à défaut votre nom, pour que votre don soit bien enregistré au registre des dons.",
                      "Transfer reference: give the reference shown after the form, or otherwise your name, so that your donation is properly recorded in the donation register.",
                    )}
                  </li>
                </ul>
              </section>
            ) : null}

            <Notice tone="info" title={t("Dons et ventes : séparés", "Donations and sales are kept apart")}>
              <p className="mb-0">{t("Les dons arrivent sur le compte de l'entreprise, mais chacun est enregistré à part dans le registre des dons et sert uniquement à Horizon Solidaire.", "Donations arrive in the business account, but each one is recorded separately in the donation register and is used only for Horizon Solidaire.")}</p>
            </Notice>
            <Notice tone="warn" title={t("Pas de reçu fiscal", "No tax receipt")}>
              <p className="mb-0">{t("Un don à une entreprise individuelle ne donne droit à aucun reçu fiscal ni avantage fiscal. Sur demande, une attestation de réception vous est remise.", "A donation to a sole proprietorship does not entitle you to a tax receipt or any tax benefit. On request, you receive a confirmation of receipt.")}</p>
            </Notice>
            <Notice tone="warn" title={t("Pour votre sécurité", "For your safety")}>
              <p className="mb-0">{t("Les seules coordonnées valables pour donner sont celles de cette page. Ce site ne vous demandera jamais de code secret ni de numéro de carte.", "The only valid details for giving are those on this page. This website will never ask for a PIN or a card number.")}</p>
            </Notice>
            <div className="summary">
              <h2 style={{ fontSize: "1.1rem" }}>{t("Une question ?", "A question?")}</h2>
              <ul className="contact-list">
                {phone ? <li><Icon name="phone" /><a href={`tel:${phone.replace(/\s/g, "")}`}>{phone}</a></li> : null}
                <li><Icon name="mail" /><EmailLinks emails={site.contact.emails} /></li>
              </ul>
              <Link href="/conditions-de-don" className="link-arrow mt-2">{t("Conditions de don", "Donation terms")}</Link>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
