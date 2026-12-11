import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

/** Old Slavonic М (Pochaevsk) in cream on a teal plate, matching the site logo. */
async function loadGlyph() {
  try {
    const css = await (await fetch("https://fonts.googleapis.com/css2?family=Pochaevsk&text=%D0%9C")).text();
    const url = css.match(/src: url\(([^)]+)\)/)?.[1];
    return url ? await (await fetch(url)).arrayBuffer() : null;
  } catch {
    return null;
  }
}

export default async function Icon() {
  const font = await loadGlyph();
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#0f3e4c",
          color: "#f7e4a9",
          fontSize: 28,
          lineHeight: 1,
          paddingBottom: 3,
          fontFamily: font ? "Pochaevsk" : "serif",
        }}
      >
        М
      </div>
    ),
    { ...size, fonts: font ? [{ name: "Pochaevsk", data: font, style: "normal", weight: 400 }] : undefined },
  );
}
