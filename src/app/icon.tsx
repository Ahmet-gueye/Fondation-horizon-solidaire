import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

/** Icône du site : badge « 1782 » en attendant un logo fourni par l'entreprise. */
export default function Icon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#0f5634", color: "#fff", borderRadius: 14, borderBottom: "6px solid #f4b400", fontSize: 24, fontWeight: 800 }}>
        1782
      </div>
    ),
    size,
  );
}
