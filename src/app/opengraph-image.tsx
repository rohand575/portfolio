import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const alt = `${site.name} — AI Engineer & Forward Deployed Engineer`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OG() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#050505",
          padding: "80px",
          fontFamily: "sans-serif",
          backgroundImage:
            "radial-gradient(circle at 85% 15%, rgba(255,214,10,0.16), transparent 45%)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 14,
              border: "1px solid rgba(255,214,10,0.4)",
              background: "rgba(255,214,10,0.1)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#FFD60A",
              fontSize: 26,
              fontWeight: 700,
            }}
          >
            {site.initials}
          </div>
          <div
            style={{
              color: "#8B949E",
              fontSize: 22,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
            }}
          >
            {site.location}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          <div
            style={{
              color: "#F5F5F5",
              fontSize: 74,
              fontWeight: 800,
              lineHeight: 1.05,
              letterSpacing: "-0.02em",
              maxWidth: 1040,
            }}
          >
            Building Enterprise AI Systems That Create
          </div>
          <div
            style={{
              color: "#FFD60A",
              fontSize: 74,
              fontWeight: 800,
              lineHeight: 1.05,
              letterSpacing: "-0.02em",
            }}
          >
            Real-World Impact.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ color: "#F5F5F5", fontSize: 34, fontWeight: 700 }}>
            {site.name}
          </div>
          <div style={{ color: "#8B949E", fontSize: 26 }}>
            AI Engineer · Forward Deployed Engineer
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
