import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/config/site";

export const alt = `${site.name} : ${site.motto}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Image de partage : le visuel officiel, centré sur fond vert foncé (remplaçable via `site.shareImage`). */
export default async function OpengraphImage() {
  const logo = await readFile(path.join(process.cwd(), "public", site.logo.full.src));
  const src = `data:image/jpeg;base64,${logo.toString("base64")}`;
  const h = 630;
  const w = Math.round((site.logo.full.width / site.logo.full.height) * h);
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#08311f" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} width={w} height={h} alt="" />
      </div>
    ),
    size,
  );
}
