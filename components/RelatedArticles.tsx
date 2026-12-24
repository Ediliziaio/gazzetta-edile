import type { Article } from "@/lib/content";
import { haFoto } from "@/lib/impaginazione";
import { Voce } from "./Voce";
import { Capo } from "./Capo";

/** In fondo all'articolo: i correlati scelti dalla redazione, con almeno tre foto. */
export function RelatedArticles({ articles, riserva }: { articles: Article[]; riserva: Article[] }) {
  if (!articles.length) return null;
  const conFoto = articles.filter(haFoto);
  const senza = articles.filter((a) => !haFoto(a));
  const schede = [...conFoto, ...riserva.filter((a) => haFoto(a) && !articles.includes(a))].slice(0, 3);
  return (
    <section className="sezione" aria-labelledby="related-title">
      <Capo id="related-title">Articoli correlati</Capo>
      <div className="terne">
        {schede.map((a) => (
          <Voce key={a.slug} article={a} forma="colonna" rubrica sizes="(max-width:760px) 112px, 380px" />
        ))}
      </div>
      {senza.length > 0 && (
        <div className="brevi">
          {senza.map((a) => (
            <Voce key={a.slug} article={a} forma="breve" rubrica />
          ))}
        </div>
      )}
    </section>
  );
}
