import Link from "next/link";
import { CopyButton } from "@/components/CopyButton";
import { Icon } from "@/components/Icon";
import { EmailLinks, EmptyState, Notice } from "@/components/Markers";
import { PageHero, SectionHead } from "@/components/ui";
import { bankAccount, bankAccountReady } from "@/config/donations";
import { site } from "@/config/site";
import { getPublicProgrammes, SOLIDARITY_DOMAIN } from "@/content/programmes";
import { FicheCard } from "@/components/fiches";
import { i18n } from "@/i18n/server";
import { getPublicFicheBySlug, listPublicFiches } from "@/lib/fiches/repo";
import { pageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export async function generateMetadata() {
  const { locale, t } = await i18n();
  return pageMetadata({
    title: t("Actions solidaires", "Solidarity actions"),
    description: t(
      "Les actions solidaires de 1782 Agro Business et comment les soutenir par un don, par virement bancaire. Les dons sont suivis à part des ventes.",
      "The solidarity actions of 1782 Agro Business and how to support them with a donation by bank transfer. Donations are tracked separately from sales.",
    ),
    path: "/actions-solidaires",
    locale,
  });
}

/**
 * Actions solidaires et dons par virement bancaire. Le site n'encaisse rien : il affiche le compte de
 * réception des dons (src/config/donations.ts). Aucun numéro n'est affiché tant qu'il n'a pas été renseigné.
 * Les dons ne financent que les actions solidaires : ils sont enregistrés à part, jamais comptés comme des ventes.
 */
export default async function SolidarityPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const { locale, t } = await i18n();
  const sp = await searchParams;
  const phone = site.contact.phone;
  const ready = bankAccountReady();
  const programme = typeof sp.programme === "string" ? getPublicProgrammes(locale).find((p) => p.slug === sp.programme && p.kind === "solidaire") : undefined;
  const actions = (await listPublicFiches()).filter((f) => f.domain === SOLIDARITY_DOMAIN || f.type === "campagne");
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
        title={t("Actions solidaires", "Solidarity actions")}
        eyebrow={t("Solidarité", "Solidarity")}
        lead={t(
          "En plus de son activité agricole, 1782 Agro Business mène des actions d'entraide. Vous pouvez les soutenir par un don, par virement bancaire.",
          "Alongside its farming business, 1782 Agro Business carries out mutual-aid actions. You can support them with a donation by bank transfer.",
        )}
        crumbs={[{ label: t("Actions solidaires", "Solidarity actions") }]}
      >
        <div className="hero-actions">
          <a href="#don" className="btn btn-sun"><Icon name="heart" />{t("Faire un don", "Donate")}</a>
          <a href="#suivi" className="btn btn-outline">{t("Comment les dons sont suivis", "How donations are tracked")}</a>
        </div>
      </PageHero>

      <section className="section" aria-labelledby="nos-actions">
        <div className="container">
          <SectionHead
            eyebrow={t("Sur le terrain", "On the ground")}
            title={t("Nos actions solidaires", "Our solidarity actions")}
            id="nos-actions"
            lead={t(
              "Chaque action est présentée avec son lieu, ses dates et, une fois validé, son budget.",
              "Each action is presented with its place, its dates and, once validated, its budget.",
            )}
          />
          {actions.length > 0 ? (
            <div className="grid grid-3">
              {actions.map((f) => <FicheCard key={f.id} fiche={f} />)}
            </div>
          ) : (
            <EmptyState icon="handshake" title={t("Les premières actions seront bientôt publiées", "The first actions will be published soon")}>
              <p>{t("Les actions solidaires apparaîtront ici dès leur publication. Vous pouvez déjà nous écrire pour en savoir plus.", "Solidarity actions will appear here as soon as they are published. You can already write to us to find out more.")}</p>
            </EmptyState>
          )}
        </div>
      </section>

      <section className="section section-warm" id="don" aria-labelledby="don-title">
        <div className="container">
          <SectionHead eyebrow={t("Faire un don", "Donate")} title={t("Soutenir nos actions solidaires", "Support our solidarity actions")} id="don-title" />
        </div>
        <div className="container split" style={{ alignItems: "start" }}>
          <div className="stack">
            {target ? (
              <Notice tone="info" title={t("Vous soutenez", "You are supporting")}>
                <p className="mb-0">{target}</p>
              </Notice>
            ) : null}

            <Notice tone="info" title={t("Dons et ventes : deux choses séparées", "Donations and sales are kept apart")}>
              <p className="mb-0">
                {t(
                  `Les dons arrivent sur le compte bancaire de ${site.name}, mais ils ne sont jamais comptés comme des ventes : chaque don est enregistré à part, avec sa référence, et sert uniquement aux actions solidaires.`,
                  `Donations arrive in the ${site.name} bank account, but they are never counted as sales: each donation is recorded separately, with its own reference, and is used only for solidarity actions.`,
                )}
              </p>
            </Notice>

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
                  <li>{t("Prévenez-nous si vous souhaitez une attestation de réception de votre don.", "Let us know if you would like a confirmation that your donation was received.")}</li>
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
                    "Le compte de réception des dons sera publié sur cette page. En attendant, écrivez-nous pour nous faire part de votre souhait de soutien, et nous vous recontacterons.",
                    "The account for receiving donations will be published on this page. In the meantime, write to us to let us know you would like to help, and we will get back to you.",
                  )}
                </p>
                <Link href={`/contact?type=projet${target ? `&sujet=${encodeURIComponent(target)}` : ""}`} className="btn"><Icon name="mail" />{t("Nous écrire", "Write to us")}</Link>
              </div>
            )}

            <Notice tone="warn" title={t("Pas de reçu fiscal", "No tax receipt")}>
              <p className="mb-0">
                {t(
                  `${site.name} est une entreprise individuelle, ni une association ni une fondation : un don ne donne droit à aucun reçu fiscal ni avantage fiscal. Sur demande, nous vous remettons une simple attestation de réception de votre don.`,
                  `${site.name} is a sole proprietorship, not an association or a foundation: a donation does not entitle you to a tax receipt or any tax benefit. On request, we can give you a simple confirmation that your donation was received.`,
                )}
              </p>
            </Notice>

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
                <li>{t("Bénévolat lors des actions", "Volunteering during actions")}</li>
                <li>{t("Partenariat avec une entreprise ou une association", "Partnership with a company or association")}</li>
              </ul>
              <Link href="/engagez-vous" className="link-arrow">{t("Donner de son temps", "Give your time")}</Link>
            </div>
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

      <section className="section" id="suivi" aria-labelledby="suivi-title">
        <div className="container container-narrow">
          <SectionHead
            eyebrow={t("Transparence", "Transparency")}
            title={t("Comment les dons sont suivis", "How donations are tracked")}
            id="suivi-title"
          />
          <ol className="steps reveal">
            <li>
              <h3>{t("Réception", "Receipt")}</h3>
              <p>{t("Un don n'est enregistré qu'une fois le virement constaté sur le relevé bancaire.", "A donation is only recorded once the transfer appears on the bank statement.")}</p>
            </li>
            <li>
              <h3>{t("Registre des dons", "Donation register")}</h3>
              <p>{t("Chaque don reçoit une référence unique dans un registre tenu à part des ventes, avec le justificatif du virement. Un don enregistré n'est jamais effacé.", "Each donation gets a unique reference in a register kept apart from sales, with the transfer record. A recorded donation is never deleted.")}</p>
            </li>
            <li>
              <h3>{t("Utilisation", "Use")}</h3>
              <p>{t("Les dons servent uniquement aux actions solidaires : l'action ou la campagne choisie, ou à défaut les actions solidaires prioritaires.", "Donations are used only for solidarity actions: the chosen action or campaign, or otherwise the priority solidarity actions.")}</p>
            </li>
            <li>
              <h3>{t("Compte rendu", "Reporting")}</h3>
              <p>{t("Les montants reçus, les dépenses et les résultats sont publiés sur les fiches des actions et sur la page Transparence, une fois vérifiés.", "Amounts received, spending and results are published on the action pages and on the Transparency page, once checked.")}</p>
            </li>
          </ol>
          <p className="center mt-3"><Link href="/transparence" className="link-arrow">{t("Bilans et documents publiés", "Published reports and documents")}</Link></p>
        </div>
      </section>
    </>
  );
}
