import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { AUTHORS, getAuthor } from "@/lib/authors";
import { getArticlesByAuthor } from "@/lib/content";
import { absoluteUrl, SITE } from "@/lib/site";
import { PageShell } from "@/components/PageShell";
import { Attacco, Tubo } from "@/components/Tubo";
import { Voce } from "@/components/Voce";
import { JsonLd } from "@/components/JsonLd";

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(AUTHORS).map((autore) => ({ autore }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ autore: string }>;
}): Promise<Metadata> {
  const { autore } = await params;
  const a = AUTHORS[autore];
  if (!a) return {};
  return {
    title: a.name.includes(SITE.name) ? { absolute: `${a.name} — ${a.role}` } : `${a.name} — ${a.role}`,
    description: `${a.name}, ${a.role}. Articoli e guide firmate per ${SITE.name}.`,
    alternates: { canonical: `/autori/${a.id}` },
    openGraph: {
      type: "profile",
      title: `${a.name} — ${a.role}`,
      description: a.bio,
      url: `/autori/${a.id}`,
    },
  };
}

export default async function AutorePage({
  params,
}: {
  params: Promise<{ autore: string }>;
}) {
  const { autore } = await params;
  if (!AUTHORS[autore]) notFound();
  const author = getAuthor(autore);
  const articles = getArticlesByAuthor(author.id);

  const personSchema = {
    "@context": "https://schema.org",
    "@type": author.id === "redazione" ? "Organization" : "Person",
    "@id": absoluteUrl(author.id === "redazione" ? "/#organization" : `/autori/${author.id}#person`),
    name: author.name,
    jobTitle: author.role,
    description: author.bio,
    url: absoluteUrl(`/autori/${author.id}`),
    worksFor: { "@id": absoluteUrl("/#organization") },
    ...(author.sameAs.length ? { sameAs: author.sameAs } : {}),
  };

  return (
    <>
      <JsonLd data={personSchema} />
      <PageShell
        title={author.name}
        path={`/autori/${author.id}`}
        crumbs={[
          { name: "Home", href: "/" },
          { name: "Redazione", href: "/redazione" },
          { name: author.name, href: `/autori/${author.id}` },
        ]}
      >
        <p className="autore-ruolo">{author.role}</p>
        <p>{author.bio}</p>
        {author.id === "armando-rossi" && (
          <>
            <h2>Come leggere il caso del cappotto termico</h2>
            <p>Prima di aprire la <Link href="/materiali-da-costruzione/cappotto-termico-difettoso">guida sul cappotto difettoso</Link>, ricostruisci tre momenti del lavoro. Quale finitura era prevista nel capitolato? Che cosa è stato consegnato? Quando hai notato il primo segno sulla facciata?</p>
            <p>Abbina una foto datata a ogni zona e conserva il riferimento al documento che descrive la lavorazione. Una macchia visibile e la sua possibile causa sono due informazioni da tenere separate.</p>
          </>
        )}
      </PageShell>

      <div className="pagina">
        <section className="gruppo">
          <Tubo />
          <Attacco>
            Articoli di {author.id === "armando-rossi" ? author.name : author.name.split(" ")[0]}
          </Attacco>
          {articles.length ? (
            <div className="registro">
              {articles.map((a) => (
                <Voce key={a.slug} article={a} rubrica sizes="(max-width:760px) 40vw, 300px" />
              ))}
            </div>
          ) : (
            <p>Nessun articolo pubblicato al momento.</p>
          )}
        </section>
        <p className="ritorna">
          Torna alla <Link href="/redazione">redazione di {SITE.name}</Link>.
        </p>
      </div>
    </>
  );
}
