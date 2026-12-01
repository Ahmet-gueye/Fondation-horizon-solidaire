import Link from "next/link";
import { site, type ImpactIndicator } from "@/config/site";
import { domainHref, type Programme } from "@/content/programmes";
import type { Article } from "@/content/actualites";
import { formatDate, formatNumber } from "@/lib/format";
import { i18n } from "@/i18n/server";
import { Icon } from "./Icon";
import { ExampleBadge, MediaSlot } from "./Markers";
import { Picture } from "./Picture";
import { ProgrammeVisual } from "./fiches";

export async function Breadcrumbs({ items }: { items: { href?: string; label: string }[] }) {
  const { t } = await i18n();
  return (
    <nav className="breadcrumbs" aria-label={t("Fil d'Ariane", "Breadcrumb")}>
      <ol>
        <li><Link href="/">{t("Accueil", "Home")}</Link></li>
        {items.map((it, i) => (
          <li key={i}>
            {it.href && i < items.length - 1 ? <Link href={it.href}>{it.label}</Link> : <span aria-current="page">{it.label}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function PageHero({
  title,
  lead,
  eyebrow,
  crumbs,
  children,
}: {
  title: string;
  lead?: React.ReactNode;
  eyebrow?: string;
  crumbs: { href?: string; label: string }[];
  children?: React.ReactNode;
}) {
  return (
    <div className="page-hero">
      <div className="container">
        <Breadcrumbs items={crumbs} />
        {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
        <h1>{title}</h1>
        {lead ? <p className="lead">{lead}</p> : null}
        {children}
      </div>
    </div>
  );
}

export function SectionHead({ eyebrow, title, lead, center, id }: { eyebrow?: string; title: string; lead?: React.ReactNode; center?: boolean; id?: string }) {
  return (
    <div className={`section-head reveal${center ? " center" : ""}`}>
      {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
      <h2 id={id}>{title}</h2>
      {lead ? <p className="lead mb-0">{lead}</p> : null}
    </div>
  );
}

export async function ImpactStats({ items }: { items: ImpactIndicator[] }) {
  const { locale, t } = await i18n();
  return (
    <ul className="stats" role="list">
      {items.map((s) => (
        <li key={s.label} className="stat">
          {s.value !== null ? (
            <span className="stat-value">
              {formatNumber(s.value, locale)}
              {s.suffix ?? ""}
            </span>
          ) : (
            <span className="stat-pending">{t("Données à renseigner", "Figures to come")}</span>
          )}
          <span className="stat-label">{locale === "en" && s.labelEn ? s.labelEn : s.label}</span>
          {s.value !== null && s.source ? <span className="stat-source">{t("Source :", "Source:")} {s.source}</span> : null}
        </li>
      ))}
    </ul>
  );
}

/** Le programme passé doit déjà être dans la langue du visiteur (getPublicProgrammes(locale)). */
export async function ProgrammeCard({ programme }: { programme: Programme }) {
  const { t } = await i18n();
  return (
    <article className="card card-link reveal">
      {programme.cover ? (
        <div className="card-media"><Picture image={{ ...programme.cover, isIllustration: true }} caption={false} /></div>
      ) : (
        <div className="card-media"><ProgrammeVisual programme={programme} /></div>
      )}
      <div className={`icon-tile accent-${programme.accent}`}>
        <Icon name={programme.icon} />
      </div>
      <h3><Link href={domainHref(programme)}>{programme.title}</Link></h3>
      <p>{programme.summary}</p>
      <div className="card-foot">
        <span className="link-arrow" aria-hidden="true">{t("Découvrir", "Discover")}</span>
      </div>
    </article>
  );
}

export async function NewsCard({ article }: { article: Article }) {
  const { locale, t } = await i18n();
  return (
    <article className="card card-link reveal">
      <div className="card-media">
        {article.image ? (
          <Picture image={article.image} caption={false} />
        ) : (
          <MediaSlot label={t("Image de l'article à fournir", "Article image to come")} ratio="16 / 9" />
        )}
      </div>
      <div className="row-wrap">
        {article.isExample ? <ExampleBadge label={t("Exemple fictif", "Fictional example")} /> : null}
        <span className="badge">{article.categoryLabel}</span>
      </div>
      <h3><Link href={`/actualites/${article.slug}`}>{article.title}</Link></h3>
      <p className="meta"><Icon name="calendar" /><time dateTime={article.date}>{formatDate(article.date, locale)}</time></p>
      <p>{article.summary}</p>
    </article>
  );
}

export async function DonateBand({ title, text }: { title?: string; text?: string }) {
  const { t } = await i18n();
  return (
    <div className="cta-band reveal">
      <div>
        <h2>{title ?? t("Soutenez Horizon Solidaire", "Support Horizon Solidaire")}</h2>
        <p>
          {text ??
            t(
              "Chaque contribution, même modeste, aide une famille, un enfant ou une communauté. Les dons sont suivis à part des ventes et servent uniquement aux actions d'Horizon Solidaire.",
              "Every contribution, however small, helps a family, a child or a community. Donations are tracked separately from sales and are used only for Horizon Solidaire actions.",
            )}
        </p>
      </div>
      <div className="cta-actions">
        <Link href="/faire-un-don" className="btn btn-sun"><Icon name="heart" />{t("Faire un don", "Donate")}</Link>
        <Link href="/transparence" className="btn btn-light">{t("Comment les dons sont suivis", "How donations are tracked")}</Link>
      </div>
    </div>
  );
}

export function showImpact() {
  return site.showImpactWhenEmpty || site.impact.some((i) => i.value !== null);
}
