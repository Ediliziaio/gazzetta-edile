import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CATEGORIES, CATEGORY_SLUGS, getCategory } from "@/lib/categories";
import { getArticlesByCategory, readingMinutes, type Article } from "@/lib/content";
import Image from "next/image";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { AdSlot } from "@/components/AdSlot";
import { Attacco, Tubo } from "@/components/Tubo";
import { Data, Sponsor, Voce } from "@/components/Voce";
import { CAMPO, haFoto, perCircuito } from "@/lib/impaginazione";

export const dynamicParams = false;

export function generateStaticParams() {
  return CATEGORY_SLUGS.map((categoria) => ({ categoria }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ categoria: string }>;
}): Promise<Metadata> {
  const { categoria } = await params;
  const cat = getCategory(categoria);
  if (!cat) return {};
  return {
    title: cat.title,
    description: cat.description,
    alternates: { canonical: `/${cat.slug}` },
    openGraph: { title: cat.title, description: cat.description, url: `/${cat.slug}` },
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ categoria: string }>;
}) {
  const { categoria } = await params;
  const cat = getCategory(categoria);
  if (!cat) notFound();

  const articles = getArticlesByCategory(cat.slug);
  // Apre il pezzo più recente che non è a pagamento; gli altri restano in ordine di data.
  const lead = articles.find((a) => !a.sponsor) ?? articles[0];
  const rest = articles.filter((a) => a !== lead);
  const secondi = rest.slice(0, 3);
  const altri = rest.slice(3);
  // Le tre voci in fila hanno tutte la foto o nessuna: niente colonne con un buco.
  const conFoto = secondi.every(haFoto);
  // Nella rubrica del campo l'elenco lungo è diviso per circuito, altrove è unico.
  const gruppi =
    cat.slug === CAMPO
      ? perCircuito(altri)
      : altri.length
        ? [{ id: "altri", nome: `Altri articoli: ${cat.name}`, articoli: altri }]
        : [];

  return (
    <div className="pagina">
      <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: cat.name, href: `/${cat.slug}` }]} />

      <header className="intestazione intestazione-rubrica">
        <h1>{cat.name}</h1>
        <p>{cat.description}</p>
      </header>

      <div className="quadro">
        <div className="corpo">
          <Tubo bordo />
          {lead ? (
            <>
              <Capofila article={lead} />
              {secondi.length > 0 && (
                <div className="terne">
                  {secondi.map((a) => (
                    <Voce key={a.slug} article={a} forma="colonna" foto={conFoto} livello="h2" sizes="(max-width:760px) 40vw, 270px" />
                  ))}
                </div>
              )}
            </>
          ) : (
            <p>Presto nuovi articoli in questa rubrica.</p>
          )}
        </div>
        <aside className="lato">
          <Tubo verso="esce" bordo />
          <AdSlot format="rectangle" />
          {gruppi.length > 1 && (
            <nav aria-label="Articoli per circuito" className="rimandi">
              <p className="rimandi-nome">{cat.name} per circuito</p>
              <ul>
                {gruppi.map((g) => (
                  <li key={g.id}>
                    <a href={`#${g.id}`}>{g.nome}</a>
                  </li>
                ))}
              </ul>
            </nav>
          )}
          <nav aria-labelledby="altre" className="rimandi">
            <h2 id="altre" className="rimandi-nome">Altre rubriche</h2>
            <ul>
              {CATEGORIES.filter((c) => c.slug !== cat.slug).map((c) => (
                <li key={c.slug}>
                  <Link href={`/${c.slug}`}>{c.name}</Link>
                </li>
              ))}
            </ul>
          </nav>
        </aside>
      </div>

      {gruppi.map((g) => (
        <section key={g.id} id={g.id} className="gruppo">
          <Tubo />
          <Attacco>{g.nome}</Attacco>
          <div className="registro">
            {g.articoli.map((a) => (
              <Voce key={a.slug} article={a} sizes="(max-width:760px) 40vw, 300px" />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}

function Capofila({ article: a }: { article: Article }) {
  return (
    <article className="capofila">
      <Sponsor article={a} />
      <h2>
        <Link href={`/${a.category}/${a.slug}`}>{a.title}</Link>
      </h2>
      {haFoto(a) && (
        <figure>
          <div className="apertura-foto">
            <Image src={a.cover.src} alt={a.cover.alt} fill priority sizes="(max-width:760px) 100vw, 560px" />
          </div>
          {a.cover.caption && <figcaption>{a.cover.caption}</figcaption>}
        </figure>
      )}
      <div>
        <p className="capofila-testo">{a.abstract}</p>
        <p className="voce-dati">
          <Data article={a} />
          <span>{readingMinutes(a)} min di lettura</span>
        </p>
      </div>
    </article>
  );
}
