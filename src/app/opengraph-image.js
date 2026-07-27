import { ImageResponse } from "next/og";

export const alt = "Gowtham Kumar Vulluri — Freelance Shopify and Full Stack Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div style={{ height: "100%", width: "100%", display: "flex", position: "relative", overflow: "hidden", background: "#0a1430", color: "#f7f8ff", padding: "72px", fontFamily: "sans-serif" }}>
        <div style={{ position: "absolute", display: "flex", width: "520px", height: "520px", borderRadius: "9999px", right: "-115px", top: "-205px", background: "#ff7961", opacity: 0.76 }} />
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: "100%", position: "relative" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "16px", fontSize: "22px", letterSpacing: "-0.5px" }}>
            <div style={{ display: "flex", width: "48px", height: "48px", alignItems: "center", justifyContent: "center", borderRadius: "9999px", background: "#ff7961", color: "#0a1430", fontSize: "15px", fontWeight: 700 }}>GK</div>
            Gowtham Kumar Vulluri
          </div>
          <div style={{ display: "flex", flexDirection: "column", maxWidth: "920px" }}>
            <div style={{ display: "flex", marginBottom: "24px", color: "#bdf0dc", fontSize: "21px", letterSpacing: "2px", textTransform: "uppercase" }}>Freelance Shopify &amp; Full Stack Developer</div>
            <div style={{ display: "flex", fontSize: "76px", lineHeight: 1, letterSpacing: "-4px", fontWeight: 600 }}>Shopify and headless commerce that performs.</div>
          </div>
          <div style={{ display: "flex", color: "#bdc7dc", fontSize: "24px" }}>Shopify · Next.js · Django · Ecommerce backends</div>
        </div>
      </div>
    ),
    { ...size },
  );
}
