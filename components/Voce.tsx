import Link from "next/link";
import Image from "next/image";
import type { Article } from "@/lib/content";
import { getCategory } from "@/lib/categories";
import { dataIt, eNuovo, haFoto } from "@/lib/impaginazione";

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
 * colonna: foto sopra · riga: foto a lato · breve: titolo e data · grande: titolo largo, senza foto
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
  forma?: "colonna" | "riga" | "breve" | "grande";
  testo?: boolean;
  rubrica?: boolean;
  foto?: boolean;
  sizes?: string;
  livello?: "h2" | "h3" | "h4";
}) {
  const conFoto = foto && forma !== "breve" && forma !== "grande" && haFoto(a);
  return (
    <article className={`voce voce-${forma}${conFoto ? "" : " senza-foto"}`}>
      {conFoto && (
        <div className="voce-foto">
          <Image src={a.cover.src} alt={a.cover.alt} fill sizes={sizes} />
        </div>
      )}
      <div className="voce-corpo">
        <Sponsor article={a} />
        <H className="voce-titolo">
          <Link href={`/${a.category}/${a.slug}`}>{a.title}</Link>
        </H>
        {testo && <p className="voce-testo">{forma === "grande" ? a.abstract : a.metaDescription}</p>}
        <p className="voce-dati">
          <Data article={a} />
          {rubrica && <span>{getCategory(a.category)?.name}</span>}
        </p>
      </div>
    </article>
  );
}
