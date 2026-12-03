"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { defaultLocale, isLocale, makeT, type Locale } from "@/i18n";

/** Page d'erreur (composant navigateur) : la langue est lue sur la balise <html lang>. */
export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  const [locale, setLocale] = useState<Locale>(defaultLocale);
  useEffect(() => {
    const lang = document.documentElement.lang;
    if (isLocale(lang)) setLocale(lang);
  }, []);
  const t = makeT(locale);
  return (
    <section className="section">
      <div className="container">
        <div className="status-card" role="alert">
          <h1 style={{ fontSize: "1.8rem" }}>{t("Un problème est survenu", "Something went wrong", "Se ha producido un problema", "Si è verificato un problema")}</h1>
          <p>
            {t(
              "La page n'a pas pu s'afficher correctement. Vous pouvez réessayer ou revenir à l'accueil.",
              "The page could not be displayed properly. You can try again or go back to the home page.",
              "La página no se ha podido mostrar correctamente. Puede volver a intentarlo o regresar al inicio.",
              "Non è stato possibile visualizzare correttamente la pagina. Puoi riprovare o tornare alla home.",
            )}
          </p>
          <div className="hero-actions" style={{ justifyContent: "center" }}>
            <button type="button" className="btn" onClick={() => reset()}>{t("Réessayer", "Try again", "Reintentar", "Riprova")}</button>
            <Link href="/" className="btn btn-outline">{t("Accueil", "Home", "Inicio", "Home")}</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
