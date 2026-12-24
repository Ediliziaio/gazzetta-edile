import Image from "next/image";

// Slot pubblicitari con creativi reali.
// SEO: i link pubblicitari sono marcati rel="sponsored" (richiesto da Google per
// link promozionali/a pagamento) + noopener. Dimensioni esplicite => zero CLS.

type Format = "leaderboard" | "rectangle" | "in-feed" | "skyscraper";

const ADV_URL =
  "https://www.ediliziaincloud.com/?utm_source=gazzettaedile&utm_medium=banner&utm_campaign=display";

const ADV_ALT =
  "EdiliziaInCloud: il gestionale con AI per imprese edili. Prova gratuita di 31 giorni";

interface Creative {
  src: string;
  width: number;
  height: number;
}

const STRISCIA: Creative = { src: "/ads/eic-leaderboard.png", width: 970, height: 90 };

const CREATIVES: Record<Format, Creative> = {
  leaderboard: STRISCIA,
  // Fra le rubriche: anche qui una striscia, non più il cartellone da 970×402.
  "in-feed": STRISCIA,
  rectangle: { src: "/ads/eic-rectangle.png", width: 300, height: 250 },
  skyscraper: { src: "/ads/eic-skyscraper.png", width: 300, height: 600 },
};

export function AdSlot({
  format = "rectangle",
  className = "",
  priority = false,
}: {
  format?: Format;
  className?: string;
  priority?: boolean;
}) {
  const c = CREATIVES[format];
  const striscia = c === STRISCIA;

  return (
    <aside
      className={`pub ${striscia ? "pub-striscia" : `pub-${format}`} ${className}`}
      aria-label="Contenuto pubblicitario"
    >
      <span className="pub-nota">Pubblicità</span>
      <a
        href={ADV_URL}
        target="_blank"
        rel="sponsored noopener noreferrer"
        aria-label={ADV_ALT}
        style={{ maxWidth: c.width }}
      >
        <Image
          src={c.src}
          alt={ADV_ALT}
          width={c.width}
          height={c.height}
          priority={priority}
          loading={priority ? undefined : "lazy"}
          sizes={striscia ? "(max-width: 760px) 760px, 970px" : `${c.width}px`}
        />
        {/* Sul telefono la striscia intera sarebbe illeggibile: si vede il marchio, il resto è testo. */}
        {striscia && (
          <span className="pub-testo" aria-hidden>
            Il gestionale con AI per imprese edili
          </span>
        )}
      </a>
    </aside>
  );
}
