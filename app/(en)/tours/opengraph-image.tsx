import { ImageResponse } from "next/og";
import { LOCATION, TOURS } from "@/lib/config";

export const alt = "Day tours from Ho Chi Minh City with Ngõ Saigon";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  const cheapest = Math.min(...TOURS.flatMap((t) => t.options.map((o) => o.pricePerPerson)));

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "linear-gradient(135deg, #3b2314 0%, #8a5a2b 55%, #d9a054 100%)",
          color: "white",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ fontSize: 40, opacity: 0.9, display: "flex" }}>{LOCATION.shortName}</div>
        <div style={{ fontSize: 68, fontWeight: 700, marginTop: 24, display: "flex" }}>Day Tours</div>
        <div style={{ fontSize: 40, opacity: 0.9, marginTop: 12, display: "flex" }}>
          Cu Chi Tunnels · Mekong Delta
        </div>
        <div style={{ fontSize: 32, opacity: 0.85, marginTop: 40, display: "flex" }}>
          From USD {cheapest} / person
        </div>
      </div>
    ),
    { ...size }
  );
}
