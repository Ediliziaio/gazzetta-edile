import Link from "next/link";
import Image from "next/image";
import type { Article } from "@/lib/content";
import { getCategory } from "@/lib/categories";
import { dataIt, eNuovo, fotoElenco } from "@/lib/impaginazione";

/** Etichetta dei contenuti a pagamento: la stessa in ogni elenco, sempre sopra il titolo. */
export function Sponsor({ article }: { article: Article }) {
  if (!article.sponsor) return null;
  return <p className="sponsor">Contenuto sponsorizzato · {article.sponsor}</p>;
}

/** Data dell'articolo: rossa solo se il pezzo è nuovo. */
export function Data({ article }: { article: Article }) {
  return (
    <time dateTime={article.publishedAt} className={eNuovo(article) ? "nuovo" : undefined}>
      {dataIt(article.publishedAt)}
    </time>
  );
}

/**
 * Un articolo in un elenco.
 * forte: foto grande e titolo largo · colonna: foto sopra · riga: foto a lato · breve: titolo e data
 */
export function Voce({
  article: a,
  forma = "riga",
  testo = true,
  rubrica = false,
  foto = true,
  sizes = "(max-width:760px) 40vw, 280px",
  livello: H = "h3",
}: {
  article: Article;
  forma?: "forte" | "colonna" | "riga" | "breve";
  testo?: boolean;
  rubrica?: boolean;
  foto?: boolean;
  sizes?: string;
  livello?: "h2" | "h3" | "h4";
}) {
  const f = foto && forma !== "breve" ? fotoElenco(a) : undefined;
  return (
    <article className={`voce voce-${forma}${f ? "" : " senza-foto"}`}>
      {f && (
        <div className="voce-foto">
          <Image src={f.src} alt={f.alt} fill sizes={sizes} />
        </div>
      )}
      <div className="voce-corpo">
        <Sponsor article={a} />
        <H className="voce-titolo">
          <Link href={`/${a.category}/${a.slug}`}>{a.title}</Link>
        </H>
        {testo && <p className="voce-testo">{a.metaDescription}</p>}
        <p className="voce-dati">
          <Data article={a} />
          {rubrica && <span>{getCategory(a.category)?.name}</span>}
        </p>
      </div>
    </article>
  );
}
