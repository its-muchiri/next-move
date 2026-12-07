import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";

export const alt = `${siteConfig.name}: premium online chess coaching`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/* Social card. next/og renders outside the CSS pipeline, so brand colours are
   literal here (documented exception, like the logo SVG). */
const ROYAL = "#014C8F";
const ORANGE = "#E97619";
const CREAM = "#EFDDC9";

export default function OpengraphImage() {
  const squares = Array.from({ length: 64 }, (_, i) => ((Math.floor(i / 8) + i) % 2 === 0 ? 0.07 : 0));
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: ROYAL, color: CREAM, position: "relative" }}>
        <div style={{ position: "absolute", right: -60, top: -40, width: 640, height: 640, display: "flex", flexWrap: "wrap", opacity: 1 }}>
          {squares.map((o, i) => (
            <div key={i} style={{ width: 80, height: 80, background: `rgba(239,221,201,${o})` }} />
          ))}
        </div>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, width: "100%" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 34, fontWeight: 600 }}>
            <div style={{ width: 52, height: 52, borderRadius: 10, background: CREAM, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <div style={{ width: 22, height: 22, background: ORANGE, borderRadius: 4 }} />
            </div>
            {siteConfig.name}
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            <div style={{ fontSize: 76, fontWeight: 700, lineHeight: 1.05, maxWidth: 820 }}>Stop guessing. Start calculating.</div>
            <div style={{ fontSize: 30, opacity: 0.8 }}>Premium 1-on-1 chess coaching, online</div>
          </div>
          <div style={{ display: "flex", width: 120, height: 6, background: ORANGE, borderRadius: 3 }} />
        </div>
      </div>
    ),
    size,
  );
}
