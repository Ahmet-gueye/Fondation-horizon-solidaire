import Link from "next/link";
import { site, siteText } from "@/config/site";
import { domainHref, getBusinessActivities } from "@/content/programmes";
import { i18n } from "@/i18n/server";
import { Icon } from "./Icon";
import { Logo } from "./Logo";
import { EmailLinks, ToComplete } from "./Markers";

export async function Footer() {
  const { locale, t } = await i18n();
  const year = new Date().getFullYear();
  const { contact } = site;
  const socials = site.socials.filter((s) => s.url);
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Link href="/" className="brand">
              <Logo />
              <span className="brand-name">
                <strong>{site.name}</strong>
                <small>{t(`Entreprise individuelle · ${site.country}`, `Sole proprietorship · ${site.en.country}`, `Empresa individual · ${site.es.country}`, `Impresa individuale · ${site.it.country}`)}</small>
              </span>
            </Link>
            <p className="footer-motto">{locale === "en" ? `“${siteText(locale).motto}”` : `« ${siteText(locale).motto} »`}</p>
            <p className="small">{siteText(locale).description}</p>
          </div>

          <div>
            <p className="footer-title">{t("Nos activités", "What we do", "Nuestras actividades", "Le nostre attività")}</p>
            <ul>
              {getBusinessActivities(locale).map((a) => <li key={a.slug}><Link href={domainHref(a)}>{a.title}</Link></li>)}
              <li><Link href="/contact?type=devis">{t("Demander un devis", "Request a quote", "Pedir un presupuesto", "Richiedi un preventivo")}</Link></li>
            </ul>
          </div>

          <div>
            <p className="footer-title">{t("L'entreprise", "The business", "La empresa", "L'impresa")}</p>
            <ul>
              <li><Link href="/qui-sommes-nous">{t("À propos", "About", "Quiénes somos", "Chi siamo")}</Link></li>
              <li><Link href="/nos-activites">{t("Nos activités", "What we do", "Nuestras actividades", "Le nostre attività")}</Link></li>
              <li><Link href="/activites">{t("Réalisations", "Achievements", "Realizaciones", "Realizzazioni")}</Link></li>
              <li><Link href="/galerie">{t("Galerie", "Gallery", "Galería", "Galleria")}</Link></li>
              <li><Link href="/partenaires">{t("Partenaires", "Partners", "Socios", "Partner")}</Link></li>
              <li><Link href="/actualites">{t("Actualités", "News", "Noticias", "Notizie")}</Link></li>
            </ul>
          </div>

          <div>
            <p className="footer-title">Horizon Solidaire</p>
            <ul>
              <li><Link href="/horizon-solidaire">{t("Nos actions sociales", "Our social actions", "Nuestras acciones sociales", "Le nostre azioni sociali")}</Link></li>
              <li><Link href="/faire-un-don">{t("Faire un don", "Donate", "Hacer una donación", "Fai una donazione")}</Link></li>
              <li><Link href="/transparence">{t("Transparence financière", "Financial transparency", "Transparencia financiera", "Trasparenza finanziaria")}</Link></li>
              <li><Link href="/engagez-vous#benevolat">{t("Bénévolat", "Volunteering", "Voluntariado", "Volontariato")}</Link></li>
              <li><Link href="/faq">{t("Questions fréquentes", "FAQ", "Preguntas frecuentes", "FAQ")}</Link></li>
            </ul>
          </div>

          <div>
            <p className="footer-title">{t("Contact", "Contact", "Contacto", "Contatti")}</p>
            <ul>
              <li className="row-wrap">
                <Icon name="mail" />
                <EmailLinks emails={contact.emails} label={t("E-mail à compléter", "Email to be added", "Correo electrónico pendiente", "E-mail da completare")} />
              </li>
              <li className="row-wrap">
                <Icon name="phone" />
                {contact.phone ? <a href={`tel:${contact.phone.replace(/\s/g, "")}`}>{contact.phone}</a> : <ToComplete label={t("Téléphone à compléter", "Phone number to be added", "Teléfono pendiente", "Telefono da completare")} />}
              </li>
              <li className="row-wrap">
                <Icon name="pin" />
                <span>{contact.address ?? t(site.country, site.en.country, site.es.country, site.it.country)}</span>
              </li>
            </ul>
            {socials.length > 0 ? (
              <>
                <p className="footer-title mt-3">{t("Réseaux sociaux", "Social media", "Redes sociales", "Social network")}</p>
                <ul>
                  {socials.map((s) => (
                    <li key={s.network}><a href={s.url!} rel="noopener noreferrer" target="_blank">{s.label}<span className="visually-hidden"> {t("(nouvel onglet)", "(new tab)", "(nueva pestaña)", "(nuova scheda)")}</span></a></li>
                  ))}
                </ul>
              </>
            ) : null}
          </div>
        </div>

        <div className="footer-bottom">
          <p className="mb-0">
            © {year} {site.name}, {t("entreprise individuelle", "sole proprietorship", "empresa individual", "impresa individuale")}. {t("Tous droits réservés.", "All rights reserved.", "Todos los derechos reservados.", "Tutti i diritti riservati.")}{" "}
            {t("Ce site n'utilise aucun traceur publicitaire ni cookie de mesure d'audience.", "This website uses no advertising trackers and no audience measurement cookies.", "Este sitio no utiliza ningún rastreador publicitario ni cookies de medición de audiencia.", "Questo sito non utilizza alcun tracciante pubblicitario né cookie di misurazione del pubblico.")}
          </p>
          <ul>
            <li><Link href="/mentions-legales">{t("Mentions légales", "Legal notice", "Aviso legal", "Note legali")}</Link></li>
            <li><Link href="/confidentialite">{t("Confidentialité", "Privacy", "Privacidad", "Privacy")}</Link></li>
            <li><Link href="/conditions-de-don">{t("Conditions de don", "Donation terms", "Condiciones de donación", "Condizioni di donazione")}</Link></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
