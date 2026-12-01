import Image from "next/image";
import { site } from "@/config/site";

/**
 * Logo officiel de 1782 Agro Business : l'emblème recadré depuis le visuel fourni (jamais redessiné).
 * `size="lg"` affiche le visuel complet. Sans fichier, un simple badge typographique « 1782 » s'affiche.
 */
export function Logo({ size = "md" }: { size?: "md" | "lg" }) {
  const { src, width, height, alt, full } = site.logo;
  if (size === "lg" && full?.src) {
    return <Image src={full.src} alt={alt} width={full.width} height={full.height} className="logo-full" quality={95} sizes="(max-width: 960px) 92vw, 620px" />;
  }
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
