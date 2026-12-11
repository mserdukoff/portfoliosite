import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const alt = site.metadata;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const teal = "#0F3E4C";
const cream = "#F7E4A9";
const red = "#D94A2B";

/** Google Fonts subset fetch. `axis` is e.g. "wght@400" or "ital@1". */
async function loadFont(family: string, axis: string, text: string) {
  try {
    const cssRes = await fetch(
      `https://fonts.googleapis.com/css2?family=${family.replace(/ /g, "+")}:${axis}&text=${encodeURIComponent(text)}`,
    );
    const css = await cssRes.text();
    const fontUrl = css.match(/src: url\(([^)]+)\)/)?.[1];
    if (!fontUrl) return null;
    return await (await fetch(fontUrl)).arrayBuffer();
  } catch {
    return null;
  }
}

const PITCH = 15;

/** Halftone corner: dots grow toward the bottom-right, like the site's printed plates. */
function dots() {
  const out: { x: number; y: number; r: number }[] = [];
  for (let y = 0; y < size.height + PITCH; y += PITCH) {
    for (let x = 0; x < size.width + PITCH; x += PITCH) {
      const ox = x + ((y / PITCH) % 2) * (PITCH / 2);
      const t = (ox / size.width) * 0.65 + (y / size.height) * 0.55 - 0.55;
      if (t <= 0) continue;
      const r = Math.min(PITCH * 0.42, t * PITCH * 0.9);
      if (r < 0.8) continue;
      out.push({ x: ox, y, r });
    }
  }
  return out;
}

export default async function OpengraphImage() {
  const lines = "AI & software engineer · Boston  Wheelbase Lociros Grammario";
  const [display, displayItalic, mono, slavonic] = await Promise.all([
    loadFont("Instrument Serif", "ital@0", `${site.name}Say hello`),
    loadFont("Instrument Serif", "ital@1", "MLinguist by habit."),
    loadFont("Space Mono", "wght@400", lines),
    loadFont("Pochaevsk", "wght@400", "М"),
  ]);
  const fonts: { name: string; data: ArrayBuffer; style: "normal" | "italic"; weight: 400 }[] = [];
  if (display) fonts.push({ name: "Instrument", data: display, style: "normal", weight: 400 });
  if (displayItalic) fonts.push({ name: "InstrumentItalic", data: displayItalic, style: "normal", weight: 400 });
  if (mono) fonts.push({ name: "Space Mono", data: mono, style: "normal", weight: 400 });
  if (slavonic) fonts.push({ name: "Pochaevsk", data: slavonic, style: "normal", weight: 400 });

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          background: teal,
          color: cream,
          fontFamily: "Instrument, serif",
        }}
      >
        {dots().map((d, i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              left: d.x - d.r,
              top: d.y - d.r,
              width: d.r * 2,
              height: d.r * 2,
              borderRadius: 999,
              background: cream,
              opacity: 0.55,
            }}
          />
        ))}
        <div style={{ display: "flex", flexDirection: "column", padding: "64px 72px", width: "100%" }}>
          <div
            style={{
              display: "flex",
              fontFamily: "Space Mono, monospace",
              fontSize: 20,
              letterSpacing: 1,
              opacity: 0.85,
            }}
          >
            AI & software engineer · Boston
          </div>
          <div style={{ display: "flex", marginTop: 56, fontSize: 150, lineHeight: 0.88, letterSpacing: -4 }}>
            <span style={{ fontFamily: "Pochaevsk, serif", color: red, fontSize: 132, paddingRight: 8 }}>М</span>
            <span>att</span>
          </div>
          <div style={{ display: "flex", fontSize: 150, lineHeight: 0.88, letterSpacing: -4, paddingLeft: 75 }}>Serdukoff</div>
          <div style={{ display: "flex", marginTop: 40 }}>
            <span
              style={{
                fontFamily: "InstrumentItalic, serif",
                fontSize: 44,
                background: cream,
                color: teal,
                padding: "2px 14px",
              }}
            >
              Linguist by habit.
            </span>
          </div>
          <div
            style={{
              display: "flex",
              gap: 14,
              marginTop: "auto",
              fontFamily: "Space Mono, monospace",
              fontSize: 18,
            }}
          >
            {["Wheelbase", "Lociros", "Grammario"].map((t) => (
              <span key={t} style={{ border: `1.5px solid ${cream}`, borderRadius: 999, padding: "6px 16px" }}>
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    ),
    { ...size, fonts },
  );
}
