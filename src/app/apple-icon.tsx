import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/** Icône pour l'écran d'accueil des téléphones : badge « 1782 » en attendant un logo. */
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#0f5634", color: "#fff", borderBottom: "16px solid #f4b400", fontSize: 64, fontWeight: 800 }}>
        1782
      </div>
    ),
    size,
  );
}
