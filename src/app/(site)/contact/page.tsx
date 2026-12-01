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
    title: t("Contact", "Contact"),
    description: t(
      "Contactez 1782 Agro Business : commande, demande de prix, devis pour des travaux du bâtiment, partenariat, don ou question sur Horizon Solidaire.",
      "Contact 1782 Agro Business: orders, price requests, quotes for building work, partnerships, donations or questions about Horizon Solidaire.",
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
        title={t("Contactez-nous", "Contact us")}
        eyebrow={t("Échangeons", "Let's talk")}
        lead={t(
          "Une commande, une idée de partenariat, une question sur Horizon Solidaire ou sur un don ? Écrivez-nous, nous vous répondrons.",
          "An order, an idea for a partnership, a question about Horizon Solidaire or a donation? Write to us and we will reply.",
        )}
        crumbs={[{ label: t("Contact", "Contact") }]}
      />
      <section className="section">
        <div className="container split" style={{ alignItems: "start" }}>
          <ContactForm key={`${type}-${sujet}-${locale}`} locale={locale} initialType={type} initialMessage={sujet ? `${t("Au sujet de :", "About:")} ${sujet}\n\n` : ""} />
          <aside className="stack">
            <div className="summary">
              <h2 style={{ fontSize: "1.25rem" }}>{t("Nos coordonnées", "Our contact details")}</h2>
              <ul className="trust-list">
                <li><Icon name="mail" /><span><EmailLinks emails={contact.emails} label={t("E-mail officiel à compléter", "Official email to be added")} /></span></li>
                <li><Icon name="phone" /><span>{contact.phone ? <a href={`tel:${contact.phone.replace(/\s/g, "")}`}>{contact.phone}</a> : <ToComplete label={t("Téléphone à compléter", "Phone number to be added")} />}</span></li>
                {contact.whatsapp ? <li><Icon name="phone" /><span>WhatsApp : {contact.whatsapp}</span></li> : null}
                <li><Icon name="pin" /><span>{contact.address ?? t(site.country, site.en.country)}</span></li>
                {contact.openingHours ? <li><Icon name="calendar" /><span>{contact.openingHours}</span></li> : null}
              </ul>
            </div>
            {socials.length ? (
              <div className="summary">
                <h2 style={{ fontSize: "1.1rem" }}>{t("Suivez-nous", "Follow us")}</h2>
                <ul className="social-list">
                  {socials.map((s) => (
                    <li key={s.network}><a href={s.url!} target="_blank" rel="noopener noreferrer"><Icon name={s.network} />{s.label}<span className="visually-hidden"> {t("(nouvel onglet)", "(new tab)")}</span></a></li>
                  ))}
                </ul>
              </div>
            ) : null}
            <p className="small muted">{t("Vos données servent uniquement à répondre à votre demande. Elles ne sont ni vendues ni cédées.", "Your data is only used to answer your request. It is never sold or passed on.")}</p>
          </aside>
        </div>
      </section>
    </>
  );
}
