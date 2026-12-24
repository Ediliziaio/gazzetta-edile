// Regole di impaginazione della testata: che cosa apre, che cosa è nuovo, quali foto si mostrano.
// Nessuna scelta a mano: un articolo aggiunto in content/articles/index.ts prende posto da solo.

import conTesto from "@/content/copertine-con-testo.json";
import ritagli from "@/content/ritagli.json";
import { getAllArticles, getArticlesByCategory, type Article } from "@/lib/content";

/** La rubrica che è il campo della testata. */
export const CAMPO = "impianti";

const COPERTINE_CON_TESTO = new Set(conTesto.copertine);

export interface Foto {
  src: string;
  alt: string;
  caption?: string;
  /** Ritaglio quasi quadrato ricavato da una copertina col titolo stampato dentro. */
  ritaglio?: { w: number; h: number };
}

const RITAGLI = ritagli as Record<string, { src: string; alt: string; w: number; h: number; elenco: boolean }>;

/** La foto da mostrare in pagina: mai una copertina col titolo stampato dentro. */
export function fotoPagina(a: Article): Foto | undefined {
  if (!a.cover?.src) return undefined;
  if (!COPERTINE_CON_TESTO.has(a.cover.src)) return a.cover;
  const r = RITAGLI[a.cover.src];
  return r && { src: r.src, alt: r.alt, caption: a.cover.caption, ritaglio: { w: r.w, h: r.h } };
}

/** La foto per gli elenchi: una stessa immagine rappresenta un articolo solo. */
export function fotoElenco(a: Article): Foto | undefined {
  const r = RITAGLI[a.cover?.src];
  return r && !r.elenco ? undefined : fotoPagina(a);
}

export function haFoto(a: Article): boolean {
  return Boolean(fotoElenco(a));
}

/** Mette davanti chi ha la foto, senza cambiare l'ordine di data dentro i due gruppi. */
export function primaLeFoto(articoli: Article[]): Article[] {
  return [...articoli.filter(haFoto), ...articoli.filter((a) => !haFoto(a))];
}

/** Apertura: il pezzo più recente sugli impianti, mai uno sponsorizzato. */
export function getApertura(): Article | undefined {
  return getArticlesByCategory(CAMPO).find((a) => !a.sponsor) ?? getAllArticles()[0];
}

const GIORNO = 86_400_000;
const ULTIMA_USCITA = Math.max(...getAllArticles().map((a) => Date.parse(a.publishedAt)));

/** «Nuovo» (data in rosso): uscito nei tre giorni che chiudono sull'ultima pubblicazione. */
export function eNuovo(a: Article): boolean {
  return ULTIMA_USCITA - Date.parse(a.publishedAt) < 3 * GIORNO;
}

export function dataIt(iso: string): string {
  return new Date(iso).toLocaleDateString("it-IT", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Europe/Rome",
  });
}

/** I circuiti della casa. Vince la prima voce che riconosce l'articolo, quindi l'ordine conta. */
const CIRCUITI = [
  {
    id: "elettrico",
    nome: "Elettrico, accumulo ed elettrodomestici",
    segni: /elettric|fotovolt|batteri|domotic|quadro|asciugatric|lavastovigl|lavatric|elettrodomestic/,
  },
  {
    id: "aria",
    nome: "Aria: ventilazione e climatizzazione",
    segni: /\bvmc\b|ventilazion|cappa|climatizz|condizionator|deumidific/,
  },
  {
    id: "acqua",
    nome: "Acqua calda e idraulica",
    segni: /scaldacqua|acqua calda|idraulic|rubinett|sanitari|scaldabagn|autoclave|addolcitor/,
  },
  {
    id: "riscaldamento",
    nome: "Riscaldamento e pompe di calore",
    segni: /pomp[ae] (di |a )?calore|caldai|termostat|termosifon|radiator|radiant|riscald|stuf[ae]|camin/,
  },
];
const ORDINE = ["riscaldamento", "acqua", "aria", "elettrico"];

export interface Circuito {
  id: string;
  nome: string;
  articoli: Article[];
}

/** Divide gli articoli sugli impianti per circuito, guardando indirizzo e titolo. */
export function perCircuito(articoli: Article[]): Circuito[] {
  const gruppi = new Map<string, Article[]>();
  for (const a of articoli) {
    const testo = `${a.slug.replaceAll("-", " ")} ${a.title}`.toLowerCase();
    const id = CIRCUITI.find((c) => c.segni.test(testo))?.id ?? "altro";
    gruppi.set(id, [...(gruppi.get(id) ?? []), a]);
  }
  return [...ORDINE, "altro"]
    .filter((id) => gruppi.has(id))
    .map((id) => ({
      id,
      nome: CIRCUITI.find((c) => c.id === id)?.nome ?? "Altri impianti",
      articoli: gruppi.get(id)!,
    }));
}

/** Distributore per una pagina: ogni articolo esce una volta sola. */
export function distributore() {
  const usati = new Set<string>();
  return {
    segna: (a?: Article) => void (a && usati.add(a.slug)),
    prendi(da: Article[], n = Infinity): Article[] {
      const scelti = da.filter((a) => !usati.has(a.slug)).slice(0, n);
      scelti.forEach((a) => usati.add(a.slug));
      return scelti;
    },
  };
}
