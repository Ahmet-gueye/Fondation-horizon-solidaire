import { ContactForm } from "@/components/ContactForm";
import { Icon } from "@/components/Icon";
import { PageHero } from "@/components/ui";
import { i18n } from "@/i18n/server";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata() {
  const { locale, t } = await i18n();
  return pageMetadata({
    title: t("Partenariats et bénévolat", "Partnerships and volunteering"),
    description: t("Travaillez avec 1782 Agro Business, ou donnez de votre temps pour ses actions solidaires.", "Work with 1782 Agro Business, or give your time to its solidarity actions."),
    path: "/engagez-vous",
    locale,
  });
}

export default async function EngagePage() {
  const { locale, t } = await i18n();
  return (
    <>
      <PageHero
        title={t("Partenariats et bénévolat", "Partnerships and volunteering")}
        eyebrow={t("Travailler avec nous", "Work with us")}
        lead={t(
          "Professionnels, organisations ou particuliers : proposez-nous un partenariat, ou donnez un coup de main lors des actions d'Horizon Solidaire.",
          "Professionals, organisations or individuals: suggest a partnership, or lend a hand during our solidarity actions.",
        )}
        crumbs={[{ label: t("Partenariats et bénévolat", "Partnerships and volunteering") }]}
      />

      <section className="section" id="partenariat" aria-labelledby="partenariat-title">
        <div className="container split" style={{ alignItems: "start" }}>
          <div>
            <div className="icon-tile accent-teal"><Icon name="handshake" /></div>
            <h2 id="partenariat-title" className="mt-2">{t("Proposer un partenariat", "Suggest a partnership")}</h2>
            <p className="lead">{t("Commerçants, entreprises, coopératives, associations : travaillons ensemble.", "Retailers, companies, cooperatives, associations: let's work together.")}</p>
            <ul className="checklist">
              <li>{t("Achats réguliers ou en gros", "Regular or bulk purchases")}</li>
              <li>{t("Approvisionnement, matériel et services agricoles", "Supplies, equipment and farming services")}</li>
              <li>{t("Soutien ou co-organisation d'une action solidaire", "Supporting or co-organising a solidarity action")}</li>
            </ul>
            <p className="small muted">{t("Chaque partenariat fait l'objet d'un accord écrit précisant les engagements de chacun.", "Each partnership is covered by a written agreement setting out each party's commitments.")}</p>
          </div>
          <ContactForm locale={locale} initialType="partenariat" lockType title={t("Formulaire de partenariat", "Partnership form")} />
        </div>
      </section>

      <section className="section section-warm" id="benevolat" aria-labelledby="benevolat-title">
        <div className="container split" style={{ alignItems: "start" }}>
          <div>
            <div className="icon-tile accent-sun"><Icon name="users" /></div>
            <h2 id="benevolat-title" className="mt-2">{t("Aider lors des actions solidaires", "Help during solidarity actions")}</h2>
            <p className="lead">{t("Le bénévolat concerne uniquement nos actions solidaires, jamais le travail de l'exploitation.", "Volunteering is only for our solidarity actions, never for work on the farm.")}</p>
            <ul className="checklist">
              <li>{t("Logistique lors des actions et des distributions", "Logistics during actions and distributions")}</li>
              <li>{t("Communication, photo, rédaction", "Communication, photography, writing")}</li>
              <li>{t("Compétences utiles à une action précise", "Skills useful for a specific action")}</li>
            </ul>
            <p className="small muted">{t("Les besoins dépendent des actions en cours. Nous vous recontactons pour en discuter.", "Needs depend on the actions under way. We will get back to you to discuss them.")}</p>
          </div>
          <ContactForm locale={locale} initialType="benevolat" lockType title={t("Formulaire de bénévolat", "Volunteering form")} />
        </div>
      </section>
    </>
  );
}
