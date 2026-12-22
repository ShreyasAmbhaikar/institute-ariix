import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const dynamic = "force-static";
export const alt = site.legalName;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 90,
          color: "white",
          background: "linear-gradient(135deg, #310735 0%, #611466 54%, #82268B 100%)",
          borderBottom: "14px solid #ECC255",
        }}
      >
        <div style={{ display: "flex", fontSize: 32, color: "#FEECAC", fontWeight: 700 }}>{site.legalName}</div>
        <div style={{ display: "flex", fontSize: 72, marginTop: 22, lineHeight: 1.15, fontWeight: 700 }}>
          Cosmetology & Trichology Institute in Pune
        </div>
        <div style={{ display: "flex", fontSize: 30, marginTop: 38, color: "#F4E8F6" }}>
          PGDMT · PGDCC · CCHT · CCI · CMM · DCT | {site.phone}
        </div>
      </div>
    ),
    size,
  );
}
