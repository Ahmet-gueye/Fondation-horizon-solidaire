import { ContactForm } from "@/components/ContactForm";
import { Icon } from "@/components/Icon";
import { EmailLinks, ToComplete } from "@/components/Markers";
import { PageHero } from "@/components/ui";
import { site } from "@/config/site";
import { i18n } from "@/i18n/server";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata() {
  const { locale, t } = await i18n();
  return pageMetadata({
    title: t("Contact", "Contact", "Contacto", "Contatti"),
    description: t(
      "Contactez 1782 Agro Business : commande, demande de prix, devis pour des travaux du bâtiment, partenariat, don ou question sur Horizon Solidaire.",
      "Contact 1782 Agro Business: orders, price requests, quotes for building work, partnerships, donations or questions about Horizon Solidaire.", "Contacte con 1782 Agro Business: pedidos, consultas de precios, presupuestos de obras de construcción, colaboraciones, donaciones o preguntas sobre Horizon Solidaire.", "Contatta 1782 Agro Business: ordini, richieste di prezzo, preventivi per lavori edili, partnership, donazioni o domande su Horizon Solidaire.",
    ),
    path: "/contact",
    locale,
  });
}

const allowed = ["general", "commande", "devis", "partenariat", "projet", "benevolat"] as const;

export default async function ContactPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const sp = await searchParams;
  const { locale, t } = await i18n();
  const type = allowed.find((v) => v === sp.type) ?? "general";
  const sujet = typeof sp.sujet === "string" ? sp.sujet.replace(/[\u0000-\u001F\u007F]/g, "").slice(0, 120) : "";
  const { contact } = site;
  const socials = site.socials.filter((s) => s.url);
  return (
    <>
      <PageHero
        title={t("Contactez-nous", "Contact us", "Contáctenos", "Contattaci")}
        eyebrow={t("Échangeons", "Let's talk", "Hablemos", "Parliamone")}
        lead={t(
          "Une commande, une idée de partenariat, une question sur Horizon Solidaire ou sur un don ? Écrivez-nous, nous vous répondrons.",
          "An order, an idea for a partnership, a question about Horizon Solidaire or a donation? Write to us and we will reply.", "¿Un pedido, una idea de colaboración, una pregunta sobre Horizon Solidaire o sobre una donación? Escríbanos y le responderemos.", "Un ordine, un'idea di partnership, una domanda su Horizon Solidaire o su una donazione? Scrivici, ti risponderemo.",
        )}
        crumbs={[{ label: t("Contact", "Contact", "Contacto", "Contatti") }]}
      />
      <section className="section">
        <div className="container split" style={{ alignItems: "start" }}>
          <ContactForm key={`${type}-${sujet}-${locale}`} locale={locale} initialType={type} initialMessage={sujet ? `${t("Au sujet de :", "About:", "Asunto:", "Argomento:")} ${sujet}\n\n` : ""} />
          <aside className="stack">
            <div className="summary">
              <h2 style={{ fontSize: "1.25rem" }}>{t("Nos coordonnées", "Our contact details", "Nuestros datos de contacto", "I nostri recapiti")}</h2>
              <ul className="trust-list">
                <li><Icon name="mail" /><span><EmailLinks emails={contact.emails} label={t("E-mail officiel à compléter", "Official email to be added", "Correo electrónico oficial pendiente", "E-mail ufficiale da completare")} /></span></li>
                <li><Icon name="phone" /><span>{contact.phone ? <a href={`tel:${contact.phone.replace(/\s/g, "")}`}>{contact.phone}</a> : <ToComplete label={t("Téléphone à compléter", "Phone number to be added", "Teléfono pendiente", "Telefono da completare")} />}</span></li>
                {contact.whatsapp ? <li><Icon name="phone" /><span>WhatsApp : {contact.whatsapp}</span></li> : null}
                <li><Icon name="pin" /><span>{contact.address ?? t(site.country, site.en.country, site.es.country, site.it.country)}</span></li>
                {contact.openingHours ? <li><Icon name="calendar" /><span>{contact.openingHours}</span></li> : null}
              </ul>
            </div>
            {socials.length ? (
              <div className="summary">
                <h2 style={{ fontSize: "1.1rem" }}>{t("Suivez-nous", "Follow us", "Síganos", "Seguici")}</h2>
                <ul className="social-list">
                  {socials.map((s) => (
                    <li key={s.network}><a href={s.url!} target="_blank" rel="noopener noreferrer"><Icon name={s.network} />{s.label}<span className="visually-hidden"> {t("(nouvel onglet)", "(new tab)", "(nueva pestaña)", "(nuova scheda)")}</span></a></li>
                  ))}
                </ul>
              </div>
            ) : null}
            <p className="small muted">{t("Vos données servent uniquement à répondre à votre demande. Elles ne sont ni vendues ni cédées.", "Your data is only used to answer your request. It is never sold or passed on.", "Sus datos solo sirven para responder a su solicitud. No se venden ni se ceden.", "I tuoi dati servono solo a rispondere alla tua richiesta. Non vengono né venduti né ceduti.")}</p>
          </aside>
        </div>
      </section>
    </>
  );
}
