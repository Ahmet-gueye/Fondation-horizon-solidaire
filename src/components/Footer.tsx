import Link from "next/link";
import { site } from "@/config/site";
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
  const en = locale === "en";
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Link href="/" className="brand">
              <Logo />
              <span className="brand-name">
                <strong>{site.name}</strong>
                <small>{t(`Entreprise individuelle · ${site.country}`, `Sole proprietorship · ${site.en.country}`)}</small>
              </span>
            </Link>
            <p className="footer-motto">{en ? `“${site.en.motto}”` : `« ${site.motto} »`}</p>
            <p className="small">{en ? site.en.description : site.description}</p>
          </div>

          <div>
            <p className="footer-title">{t("Nos activités", "What we do")}</p>
            <ul>
              {getBusinessActivities(locale).map((a) => <li key={a.slug}><Link href={domainHref(a)}>{a.title}</Link></li>)}
              <li><Link href="/contact?type=devis">{t("Demander un devis", "Request a quote")}</Link></li>
            </ul>
          </div>

          <div>
            <p className="footer-title">{t("L'entreprise", "The business")}</p>
            <ul>
              <li><Link href="/qui-sommes-nous">{t("À propos", "About")}</Link></li>
              <li><Link href="/nos-activites">{t("Nos activités", "What we do")}</Link></li>
              <li><Link href="/activites">{t("Réalisations", "Achievements")}</Link></li>
              <li><Link href="/galerie">{t("Galerie", "Gallery")}</Link></li>
              <li><Link href="/partenaires">{t("Partenaires", "Partners")}</Link></li>
              <li><Link href="/actualites">{t("Actualités", "News")}</Link></li>
            </ul>
          </div>

          <div>
            <p className="footer-title">Horizon Solidaire</p>
            <ul>
              <li><Link href="/horizon-solidaire">{t("Nos actions sociales", "Our social actions")}</Link></li>
              <li><Link href="/faire-un-don">{t("Faire un don", "Donate")}</Link></li>
              <li><Link href="/transparence">{t("Transparence financière", "Financial transparency")}</Link></li>
              <li><Link href="/engagez-vous#benevolat">{t("Bénévolat", "Volunteering")}</Link></li>
              <li><Link href="/faq">{t("Questions fréquentes", "FAQ")}</Link></li>
            </ul>
          </div>

          <div>
            <p className="footer-title">{t("Contact", "Contact")}</p>
            <ul>
              <li className="row-wrap">
                <Icon name="mail" />
                <EmailLinks emails={contact.emails} label={t("E-mail à compléter", "Email to be added")} />
              </li>
              <li className="row-wrap">
                <Icon name="phone" />
                {contact.phone ? <a href={`tel:${contact.phone.replace(/\s/g, "")}`}>{contact.phone}</a> : <ToComplete label={t("Téléphone à compléter", "Phone number to be added")} />}
              </li>
              <li className="row-wrap">
                <Icon name="pin" />
                <span>{contact.address ?? t(site.country, site.en.country)}</span>
              </li>
            </ul>
            {socials.length > 0 ? (
              <>
                <p className="footer-title mt-3">{t("Réseaux sociaux", "Social media")}</p>
                <ul>
                  {socials.map((s) => (
                    <li key={s.network}><a href={s.url!} rel="noopener noreferrer" target="_blank">{s.label}<span className="visually-hidden"> {t("(nouvel onglet)", "(new tab)")}</span></a></li>
                  ))}
                </ul>
              </>
            ) : null}
          </div>
        </div>

        <div className="footer-bottom">
          <p className="mb-0">
            © {year} {site.name}, {t("entreprise individuelle", "sole proprietorship")}. {t("Tous droits réservés.", "All rights reserved.")}{" "}
            {t("Ce site n'utilise aucun traceur publicitaire ni cookie de mesure d'audience.", "This website uses no advertising trackers and no audience measurement cookies.")}
          </p>
          <ul>
            <li><Link href="/mentions-legales">{t("Mentions légales", "Legal notice")}</Link></li>
            <li><Link href="/confidentialite">{t("Confidentialité", "Privacy")}</Link></li>
            <li><Link href="/conditions-de-don">{t("Conditions de don", "Donation terms")}</Link></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
