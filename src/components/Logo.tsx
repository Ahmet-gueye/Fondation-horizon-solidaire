import Image from "next/image";
import { site } from "@/config/site";

/**
 * Logo de l'entreprise. Tant que `site.logo.src` n'est pas renseigné (aucun logo fourni),
 * un simple badge typographique « 1782 » s'affiche : ce n'est pas un logo dessiné, juste le nom.
 */
export function Logo({ size = "md" }: { size?: "md" | "lg" }) {
  const { src, width, height, alt } = site.logo;
  if (src && width > 0 && height > 0) {
    const h = size === "lg" ? 120 : 48;
    return (
      <span className="brand-logo">
        <Image src={src} alt={alt} width={Math.round((width / height) * h)} height={h} priority={size === "md"} style={{ height: h, width: "auto" }} />
      </span>
    );
  }
  return (
    <span className={`logo-text${size === "lg" ? " logo-text-lg" : ""}`} aria-hidden="true">
      1782
    </span>
  );
}
