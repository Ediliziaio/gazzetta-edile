import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CATEGORIES, CATEGORY_SLUGS, getCategory } from "@/lib/categories";
import { getArticlesByCategory, readingMinutes, type Article } from "@/lib/content";
import Image from "next/image";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { AdSlot } from "@/components/AdSlot";
import { Capo } from "@/components/Capo";
import { Data, Sponsor, Voce } from "@/components/Voce";
import { CAMPO, fotoElenco, haFoto, perCircuito } from "@/lib/impaginazione";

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

      <div className="testa-rubrica">
        {lead ? <Capofila article={lead} /> : <p>Presto nuovi articoli in questa rubrica.</p>}
        <aside>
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
          <nav aria-labelledby="altre" className="rimandi rimandi-due">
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

      {secondi.length > 0 && (
        <div className={`terne terne-${secondi.length}`}>
          {secondi.map((a) => (
            <Voce key={a.slug} article={a} forma="colonna" livello="h2" sizes="(max-width:760px) 112px, 380px" />
          ))}
        </div>
      )}

      {gruppi.map((g, i) => (
        <Gruppo key={g.id} {...g} coppie={i % 2 === 1} />
      ))}
    </div>
  );
}

/** Un gruppo della rubrica: le voci con la foto, poi le altre, che riempiono la riga o vanno in fondo. */
function Gruppo({ id, nome, articoli, coppie }: { id: string; nome: string; articoli: Article[]; coppie: boolean }) {
  const conFoto = articoli.filter(haFoto);
  const senza = articoli.filter((a) => !haFoto(a));
  const aCoppie = coppie || conFoto.length < 3;
  const colonne = aCoppie ? 2 : conFoto.length % 4 === 0 ? 4 : 3;
  const liberi = (colonne - (conFoto.length % colonne)) % colonne;
  const inGriglia = [...conFoto, ...senza.slice(0, liberi)];
  const sotto = senza.slice(liberi);
  return (
    <section id={id} className="sezione">
      <Capo>{nome}</Capo>
      {conFoto.length > 0 && (
        <div className={aCoppie ? "coppie" : `schede schede-${colonne}`}>
          {inGriglia.map((a) => (
            <Voce
              key={a.slug}
              article={a}
              forma={aCoppie ? "riga" : "colonna"}
              sizes="(max-width:760px) 112px, 380px"
            />
          ))}
        </div>
      )}
      {(conFoto.length ? sotto : senza).length > 0 && (
        <div className={`brevi brevi-${(conFoto.length ? sotto : senza).length}`}>
          {(conFoto.length ? sotto : senza).map((a) => (
            <Voce key={a.slug} article={a} forma="breve" />
          ))}
        </div>
      )}
    </section>
  );
}

function Capofila({ article: a }: { article: Article }) {
  const f = fotoElenco(a);
  return (
    <article className={`capofila${f?.ritaglio ? " capofila-ritaglio" : f ? "" : " capofila-sola"}`}>
      {f && (
        <figure>
          <div className="apertura-foto">
            <Image src={f.src} alt={f.alt} fill priority sizes="(max-width:760px) 100vw, 860px" />
          </div>
          {f.caption && <figcaption>{f.caption}</figcaption>}
        </figure>
      )}
      <div>
        <Sponsor article={a} />
        <h2>
          <Link href={`/${a.category}/${a.slug}`}>{a.title}</Link>
        </h2>
        <p className="capofila-testo">{a.abstract}</p>
        <p className="voce-dati">
          <Data article={a} />
          <span>{readingMinutes(a)} min di lettura</span>
        </p>
      </div>
    </article>
  );
}
