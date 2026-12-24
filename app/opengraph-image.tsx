import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { SITE } from "@/lib/site";

export const alt = SITE.name;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Immagine OG di default (home, rubriche, pagine di servizio).
// Gli articoli usano la propria cover come OG.
export default async function OpengraphImage() {
  const fraunces = await readFile(join(process.cwd(), "app/fonts/Fraunces-800.woff"));
  const curva = (r: number, spazio: number, colore: string) => ({
    position: "absolute" as const,
    left: -40,
    top: 392 + spazio,
    width: 1080 - spazio,
    height: 400,
    borderTop: `12px solid ${colore}`,
    borderRight: `12px solid ${colore}`,
    borderTopRightRadius: r,
  });
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          background: "#fff",
          position: "relative",
          fontFamily: "Fraunces",
          color: "#17191E",
        }}
      >
        <div style={{ fontSize: 168, letterSpacing: -7, marginTop: 88, lineHeight: 1 }}>{SITE.name}</div>
        <div style={{ fontSize: 46, marginTop: 34, color: "#454B55" }}>{SITE.tagline}</div>
        <div style={curva(70, 0, "#C23A1C")} />
        <div style={curva(46, 24, "#1B5E8C")} />
        <div style={{ position: "absolute", left: 90, bottom: 60, fontSize: 36 }}>www.gazzettaedile.it</div>
      </div>
    ),
    { ...size, fonts: [{ name: "Fraunces", data: fraunces, weight: 800 }] }
  );
}
