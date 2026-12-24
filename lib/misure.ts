// Misure vere di una copertina, lette dal file in compilazione: la foto si vede intera
// e lo spazio è già riservato. Se il file non si legge si usa il formato Open Graph.
import { readFileSync } from "node:fs";
import { join } from "node:path";

export function misure(src: string): { width: number; height: number } {
  try {
    const b = readFileSync(join(process.cwd(), "public", decodeURIComponent(src)));
    if (b.toString("latin1", 1, 4) === "PNG") return { width: b.readUInt32BE(16), height: b.readUInt32BE(20) };
    if (b.toString("latin1", 8, 12) === "WEBP") {
      const tipo = b.toString("latin1", 12, 16);
      if (tipo === "VP8X") return { width: 1 + b.readUIntLE(24, 3), height: 1 + b.readUIntLE(27, 3) };
      if (tipo === "VP8 ") return { width: b.readUInt16LE(26) & 0x3fff, height: b.readUInt16LE(28) & 0x3fff };
      if (tipo === "VP8L") {
        const n = b.readUInt32LE(21);
        return { width: 1 + (n & 0x3fff), height: 1 + ((n >> 14) & 0x3fff) };
      }
    }
    if (b[0] === 0xff && b[1] === 0xd8) {
      for (let i = 2; i < b.length - 9; ) {
        if (b[i] !== 0xff) { i++; continue; }
        const m = b[i + 1];
        if (m >= 0xc0 && m <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(m))
          return { width: b.readUInt16BE(i + 7), height: b.readUInt16BE(i + 5) };
        i += 2 + b.readUInt16BE(i + 2);
      }
    }
  } catch {
    /* file assente o formato diverso */
  }
  return { width: 1200, height: 630 };
}
