import type { Article } from "@/lib/content";
import { haFoto } from "@/lib/impaginazione";
import { Voce } from "./Voce";
import { Attacco, Tubo } from "./Tubo";

export function RelatedArticles({ articles }: { articles: Article[] }) {
  if (!articles.length) return null;
  const foto = articles.every(haFoto); // tutte o nessuna
  return (
    <section className="correlati" aria-labelledby="related-title">
      <Tubo />
      <Attacco id="related-title">Articoli correlati</Attacco>
      <div className="terne">
        {articles.map((a) => (
          <Voce key={a.slug} article={a} forma="colonna" foto={foto} rubrica sizes="(max-width:760px) 40vw, 370px" />
        ))}
      </div>
    </section>
  );
}
