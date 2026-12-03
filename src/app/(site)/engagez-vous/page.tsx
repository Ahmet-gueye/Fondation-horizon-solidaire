import { ContactForm } from "@/components/ContactForm";
import { Icon } from "@/components/Icon";
import { PageHero } from "@/components/ui";
import { i18n } from "@/i18n/server";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata() {
  const { locale, t } = await i18n();
  return pageMetadata({
    title: t("Partenariats et bénévolat", "Partnerships and volunteering", "Colaboraciones y voluntariado", "Partnership e volontariato"),
    description: t("Travaillez avec 1782 Agro Business, ou donnez de votre temps pour ses actions solidaires.", "Work with 1782 Agro Business, or give your time to its solidarity actions.", "Trabaje con 1782 Agro Business o dedique su tiempo a sus acciones solidarias.", "Lavora con 1782 Agro Business, oppure dedica il tuo tempo alle sue azioni solidali."),
    path: "/engagez-vous",
    locale,
  });
}

export default async function EngagePage() {
  const { locale, t } = await i18n();
  return (
    <>
      <PageHero
        title={t("Partenariats et bénévolat", "Partnerships and volunteering", "Colaboraciones y voluntariado", "Partnership e volontariato")}
        eyebrow={t("Travailler avec nous", "Work with us", "Trabajar con nosotros", "Lavorare con noi")}
        lead={t(
          "Professionnels, organisations ou particuliers : proposez-nous un partenariat, ou donnez un coup de main lors des actions d'Horizon Solidaire.",
          "Professionals, organisations or individuals: suggest a partnership, or lend a hand during our solidarity actions.", "Profesionales, organizaciones o particulares: propónganos una colaboración o échenos una mano en las acciones de Horizon Solidaire.", "Professionisti, organizzazioni o privati: proponeteci una partnership, oppure dateci una mano durante le azioni di Horizon Solidaire.",
        )}
        crumbs={[{ label: t("Partenariats et bénévolat", "Partnerships and volunteering", "Colaboraciones y voluntariado", "Partnership e volontariato") }]}
      />

      <section className="section" id="partenariat" aria-labelledby="partenariat-title">
        <div className="container split" style={{ alignItems: "start" }}>
          <div>
            <div className="icon-tile accent-teal"><Icon name="handshake" /></div>
            <h2 id="partenariat-title" className="mt-2">{t("Proposer un partenariat", "Suggest a partnership", "Proponer una colaboración", "Proporre una partnership")}</h2>
            <p className="lead">{t("Commerçants, entreprises, coopératives, associations : travaillons ensemble.", "Retailers, companies, cooperatives, associations: let's work together.", "Comercios, empresas, cooperativas, asociaciones: trabajemos juntos.", "Commercianti, imprese, cooperative, associazioni: lavoriamo insieme.")}</p>
            <ul className="checklist">
              <li>{t("Achats réguliers ou en gros", "Regular or bulk purchases", "Compras periódicas o al por mayor", "Acquisti regolari o all'ingrosso")}</li>
              <li>{t("Approvisionnement, matériel et services agricoles", "Supplies, equipment and farming services", "Suministros, material y servicios agrícolas", "Forniture, attrezzature e servizi agricoli")}</li>
              <li>{t("Soutien ou co-organisation d'une action solidaire", "Supporting or co-organising a solidarity action", "Apoyo u organización conjunta de una acción solidaria", "Sostegno o co-organizzazione di un'azione solidale")}</li>
            </ul>
            <p className="small muted">{t("Chaque partenariat fait l'objet d'un accord écrit précisant les engagements de chacun.", "Each partnership is covered by a written agreement setting out each party's commitments.", "Cada colaboración se formaliza mediante un acuerdo escrito que precisa los compromisos de cada parte.", "Ogni partnership è oggetto di un accordo scritto che precisa gli impegni di ciascuno.")}</p>
          </div>
          <ContactForm locale={locale} initialType="partenariat" lockType title={t("Formulaire de partenariat", "Partnership form", "Formulario de colaboración", "Modulo di partnership")} />
        </div>
      </section>

      <section className="section section-warm" id="benevolat" aria-labelledby="benevolat-title">
        <div className="container split" style={{ alignItems: "start" }}>
          <div>
            <div className="icon-tile accent-sun"><Icon name="users" /></div>
            <h2 id="benevolat-title" className="mt-2">{t("Aider lors des actions solidaires", "Help during solidarity actions", "Ayudar en las acciones solidarias", "Aiutare durante le azioni solidali")}</h2>
            <p className="lead">{t("Le bénévolat concerne uniquement nos actions solidaires, jamais le travail de l'exploitation.", "Volunteering is only for our solidarity actions, never for work on the farm.", "El voluntariado se refiere únicamente a nuestras acciones solidarias, nunca al trabajo de la explotación.", "Il volontariato riguarda solo le nostre azioni solidali, mai il lavoro dell'azienda agricola.")}</p>
            <ul className="checklist">
              <li>{t("Logistique lors des actions et des distributions", "Logistics during actions and distributions", "Logística durante las acciones y los repartos", "Logistica durante le azioni e le distribuzioni")}</li>
              <li>{t("Communication, photo, rédaction", "Communication, photography, writing", "Comunicación, fotografía, redacción", "Comunicazione, fotografia, scrittura")}</li>
              <li>{t("Compétences utiles à une action précise", "Skills useful for a specific action", "Competencias útiles para una acción concreta", "Competenze utili per un'azione specifica")}</li>
            </ul>
            <p className="small muted">{t("Les besoins dépendent des actions en cours. Nous vous recontactons pour en discuter.", "Needs depend on the actions under way. We will get back to you to discuss them.", "Las necesidades dependen de las acciones en curso. Nos pondremos en contacto con usted para hablarlo.", "Le necessità dipendono dalle azioni in corso. Ti ricontatteremo per parlarne.")}</p>
          </div>
          <ContactForm locale={locale} initialType="benevolat" lockType title={t("Formulaire de bénévolat", "Volunteering form", "Formulario de voluntariado", "Modulo di volontariato")} />
        </div>
      </section>
    </>
  );
}
