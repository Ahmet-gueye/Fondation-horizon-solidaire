import Link from "next/link";
import { CopyButton } from "@/components/CopyButton";
import { Icon } from "@/components/Icon";
import { EmailLinks, Notice } from "@/components/Markers";
import { PageHero } from "@/components/ui";
import { bankAccount, bankAccountReady } from "@/config/donations";
import { site } from "@/config/site";
import { getPublicProgrammes } from "@/content/programmes";
import { i18n } from "@/i18n/server";
import { getPublicFicheBySlug } from "@/lib/fiches/repo";
import { pageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export async function generateMetadata() {
  const { locale, t } = await i18n();
  return pageMetadata({
    title: t("Soutenir la fondation", "Support the foundation"),
    description: t(
      "Faites un don à la Fondation Horizon Solidaire par virement bancaire, ou contactez-nous pour d'autres formes de soutien.",
      "Donate to Fondation Horizon Solidaire by bank transfer, or contact us about other ways to help.",
    ),
    path: "/faire-un-don",
    locale,
  });
}

/**
 * Don par virement bancaire. Le site n'encaisse rien : il affiche le compte de réception des dons
 * (src/config/donations.ts). Aucun numéro n'est affiché tant qu'il n'a pas été renseigné.
 */
export default async function DonatePage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const { locale, t } = await i18n();
  const sp = await searchParams;
  const phone = site.contact.phone;
  const ready = bankAccountReady();
  const programme = typeof sp.programme === "string" ? getPublicProgrammes(locale).find((p) => p.slug === sp.programme) : undefined;
  const fiche = typeof sp.campagne === "string" && /^[a-z0-9-]{1,80}$/.test(sp.campagne) ? await getPublicFicheBySlug(sp.campagne) : null;
  const target = fiche?.title ?? programme?.shortTitle ?? null;
  const motif = `DON${target ? ` ${target.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toUpperCase().slice(0, 40)}` : ""} - ${t("VOTRE NOM", "YOUR NAME")}`;
  const notifyHref = `/contact?type=projet&sujet=${encodeURIComponent(t("Virement effectué", "Transfer made") + (target ? ` : ${target}` : ""))}`;

  const rows: [string, string | null, boolean][] = [
    [t("Titulaire du compte", "Account holder"), bankAccount.holder, false],
    [t("Banque", "Bank"), bankAccount.bank, false],
    [t("Agence", "Branch"), bankAccount.branch, false],
    ["RIB", bankAccount.rib, true],
    ["IBAN", bankAccount.iban, true],
    ["BIC / SWIFT", bankAccount.bic, true],
    [t("Devise du compte", "Account currency"), bankAccount.currency, false],
  ];

  return (
    <>
      <PageHero
        title={t("Soutenir la fondation", "Support the foundation")}
        eyebrow={t("Faire un don", "Donate")}
        lead={t(
          "Merci de soutenir nos actions au Sénégal. Vous pouvez faire un don par virement bancaire.",
          "Thank you for supporting our work in Senegal. You can donate by bank transfer.",
        )}
        crumbs={[{ label: t("Soutenir la fondation", "Support the foundation") }]}
      />
      <section className="section">
        <div className="container split" style={{ alignItems: "start" }}>
          <div className="stack">
            {target ? (
              <Notice tone="info" title={t("Vous soutenez", "You are supporting")}>
                <p className="mb-0">{target}</p>
              </Notice>
            ) : null}

            {ready && bankAccount.foundersAccount ? (
              <Notice tone="info" title={t("Fondation en cours de création", "Foundation being set up")}>
                <p className="mb-0">
                  {t(
                    `En attendant l'ouverture d'un compte au nom de la fondation, les dons sont reçus sur le compte de l'entreprise de son fondateur, ${bankAccount.holder}. Chaque don reçu est enregistré individuellement dans le registre des dons de la fondation, pour en assurer le suivi.`,
                    `Until an account is opened in the foundation's name, donations are received on the account of its founder's company, ${bankAccount.holder}. Every donation received is recorded individually in the foundation's donation register, so that it can be tracked.`,
                  )}
                </p>
              </Notice>
            ) : null}

            {ready ? (
              <div className="card">
                <div className="row-wrap" style={{ marginBottom: 12 }}>
                  <div className="icon-tile accent-green"><Icon name="shield" /></div>
                  <h2 style={{ fontSize: "1.35rem", margin: 0 }}>{t("Faire un virement", "Make a bank transfer")}</h2>
                </div>
                <dl className="info-list">
                  {rows.filter(([, v]) => v).map(([label, value, copy]) => (
                    <div key={label}>
                      <dt>{label}</dt>
                      <dd className="row-wrap" style={{ justifyContent: "space-between" }}>
                        <span style={{ fontFamily: copy ? "ui-monospace, monospace" : undefined, overflowWrap: "anywhere", fontWeight: copy ? 700 : undefined }}>{value}</span>
                        {copy ? <CopyButton value={value!.replace(/\s/g, "")} label={t("Copier", "Copy")} copiedLabel={t("Copié", "Copied")} /> : null}
                      </dd>
                    </div>
                  ))}
                  <div>
                    <dt>{t("Motif à indiquer", "Reference to give")}</dt>
                    <dd className="row-wrap" style={{ justifyContent: "space-between" }}>
                      <span style={{ fontFamily: "ui-monospace, monospace", fontWeight: 700 }}>{motif}</span>
                      <CopyButton value={motif} label={t("Copier", "Copy")} copiedLabel={t("Copié", "Copied")} />
                    </dd>
                  </div>
                </dl>
                <ol className="small mt-3" style={{ paddingLeft: 20 }}>
                  <li>{t("Faites le virement depuis votre banque (application, site ou guichet).", "Make the transfer from your bank (app, website or branch).")}</li>
                  <li>{t("Indiquez le motif ci-dessus pour que nous puissions identifier votre don.", "Use the reference above so we can identify your donation.")}</li>
                  <li>{t("Prévenez-nous si vous souhaitez un remerciement ou un justificatif.", "Let us know if you would like a thank-you or a receipt.")}</li>
                </ol>
                <div className="row-wrap">
                  <Link href={notifyHref} className="btn btn-sun"><Icon name="mail" />{t("J'ai fait un virement", "I have made a transfer")}</Link>
                </div>
              </div>
            ) : (
              <div className="card">
                <div className="icon-tile accent-green"><Icon name="mail" /></div>
                <h2 style={{ fontSize: "1.35rem" }}>{t("Les coordonnées bancaires arrivent bientôt", "Bank details coming soon")}</h2>
                <p>
                  {t(
                    "La fondation est en cours de création : son compte bancaire sera publié sur cette page dès son ouverture. En attendant, écrivez-nous pour nous faire part de votre souhait de soutien, et nous vous recontacterons.",
                    "The foundation is currently being set up: its bank account will be published on this page as soon as it is opened. In the meantime, write to us to let us know you would like to help, and we will get back to you.",
                  )}
                </p>
                <Link href={`/contact?type=projet${target ? `&sujet=${encodeURIComponent(target)}` : ""}`} className="btn"><Icon name="mail" />{t("Écrire à la fondation", "Write to the foundation")}</Link>
              </div>
            )}

            <Notice tone="warn" title={t("Pour votre sécurité", "For your safety")}>
              <p className="mb-0">
                {t(
                  "Les seules coordonnées bancaires valables pour donner sont celles publiées sur cette page. Méfiez-vous de tout autre numéro de compte qui vous serait communiqué par message ou par téléphone, et vérifiez auprès des contacts officiels en cas de doute.",
                  "The only valid bank details for giving are the ones published on this page. Be wary of any other account number sent to you by message or phone, and check with the official contacts if in doubt.",
                )}
              </p>
            </Notice>
          </div>

          <aside className="stack">
            <div className="summary">
              <h2 style={{ fontSize: "1.2rem" }}>{t("Autres façons d'aider", "Other ways to help")}</h2>
              <ul className="checklist">
                <li>{t("Dons en nature", "In-kind donations")}</li>
                <li>{t("Mécénat de compétences", "Skills sponsorship")}</li>
                <li>{t("Bénévolat", "Volunteering")}</li>
                <li>{t("Partenariat d'entreprise ou d'association", "Partnership with a company or association")}</li>
              </ul>
              <Link href="/engagez-vous" className="link-arrow">{t("Donner de son temps", "Give your time")}</Link>
            </div>
            <div className="summary">
              <h2 style={{ fontSize: "1.1rem" }}>{t("Une question ?", "A question?")}</h2>
              <ul className="contact-list">
                {phone ? <li><Icon name="phone" /><a href={`tel:${phone.replace(/\s/g, "")}`}>{phone}</a></li> : null}
                <li><Icon name="mail" /><EmailLinks emails={site.contact.emails} /></li>
              </ul>
              <Link href="/transparence" className="link-arrow mt-2">{t("Comment les dons sont utilisés", "How donations are used")}</Link>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
