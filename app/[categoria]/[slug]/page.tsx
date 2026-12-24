import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import {
  getArticle,
  getArticleSlugs,
  getRelated,
  buildToc,
  readingMinutes,
} from "@/lib/content";
import { getCategory } from "@/lib/categories";
import { getAuthor } from "@/lib/authors";
import { SITE, absoluteUrl } from "@/lib/site";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { AnswerBox } from "@/components/AnswerBox";
import { Indice } from "@/components/Indice";
import { Data } from "@/components/Voce";
import { Tubo } from "@/components/Tubo";
import { haFoto } from "@/lib/impaginazione";
import { misure } from "@/lib/misure";
import { ArticleBody } from "@/components/ArticleBody";
import { Faq } from "@/components/Faq";
import { RelatedArticles } from "@/components/RelatedArticles";
import { ShareButtons } from "@/components/ShareButtons";
import { AdSlot } from "@/components/AdSlot";
import { JsonLd } from "@/components/JsonLd";

export const dynamicParams = false;

export function generateStaticParams() {
  return getArticleSlugs();
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ categoria: string; slug: string }>;
}): Promise<Metadata> {
  const { categoria, slug } = await params;
  const a = getArticle(categoria, slug);
  if (!a) return {};
  const path = `/${a.category}/${a.slug}`;
  const socialImage = a.ogImage ?? a.cover.src;
  return {
    title: a.metaTitle.includes(SITE.name) ? { absolute: a.metaTitle } : a.metaTitle,
    description: a.metaDescription,
    keywords: [a.keywordPrimary, ...a.keywordsSecondary],
    alternates: { canonical: path },
    openGraph: {
      type: "article",
      title: a.metaTitle,
      description: a.metaDescription,
      url: path,
      images: [
        {
          url: socialImage,
          alt: a.cover.alt,
          ...(a.ogImage ? { width: 1200, height: 630 } : {}),
        },
      ],
      publishedTime: a.publishedAt,
      modifiedTime: a.updatedAt,
    },
    twitter: {
      card: "summary_large_image",
      title: a.metaTitle,
      description: a.metaDescription,
      images: [socialImage],
    },
  };
}

function fmtDate(iso: string): string {
  return new Date(iso).toLocaleDateString("it-IT", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ categoria: string; slug: string }>;
}) {
  const { categoria, slug } = await params;
  const a = getArticle(categoria, slug);
  if (!a) notFound();

  const cat = getCategory(a.category)!;
  const author = getAuthor(a.author);
  const toc = buildToc(a);
  const related = getRelated(a, 3);
  const path = `/${a.category}/${a.slug}`;
  const minutes = readingMinutes(a);

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": a.schemaType,
    mainEntityOfPage: { "@type": "WebPage", "@id": absoluteUrl(path) },
    ...(a.sponsor ? { sponsor: { "@type": "Organization", name: a.sponsor } } : {}),
    headline: a.title,
    description: a.metaDescription,
    image: [absoluteUrl(a.cover.src), ...(a.ogImage ? [absoluteUrl(a.ogImage)] : [])],
    datePublished: a.publishedAt,
    dateModified: a.updatedAt,
    inLanguage: "it-IT",
    author: author.id === "redazione" ? {
      "@type": "Organization",
      "@id": absoluteUrl("/#organization"),
      name: author.name,
      url: absoluteUrl("/redazione"),
    } : {
      "@type": "Person",
      "@id": absoluteUrl(`/autori/${author.id}#person`),
      name: author.name,
      description: author.role,
      url: absoluteUrl(`/autori/${author.id}`),
      ...(author.sameAs.length ? { sameAs: author.sameAs } : {}),
    },
    isAccessibleForFree: true,
    publisher: { "@id": absoluteUrl("/#organization") },
    articleSection: cat.name,
    keywords: [a.keywordPrimary, ...a.keywordsSecondary].join(", "),
  };

  // Le copertine col titolo dentro stanno nella colonna del testo, le foto a tutta larghezza.
  const larga = haFoto(a);
  const foto = (
    <figure className="articolo-foto">
      <Image
        src={a.cover.src}
        alt={a.cover.alt}
        {...misure(a.cover.src)}
        priority
        sizes={larga ? "(max-width:960px) 100vw, 880px" : "(max-width:960px) 100vw, 660px"}
      />
      {a.cover.caption && <figcaption>{a.cover.caption}</figcaption>}
    </figure>
  );

  return (
    <div className="pagina">
      <JsonLd data={articleSchema} />
      <article className="quadro articolo">
        <div className="corpo">
          <Tubo bordo />
          <Breadcrumbs
            items={[
              { name: "Home", href: "/" },
              { name: cat.name, href: `/${cat.slug}` },
              { name: a.title, href: path },
            ]}
          />

          <header className="articolo-testa">
            {a.sponsor && (
              <p className="sponsor" role="note">
                Contenuto sponsorizzato · {a.sponsor}
              </p>
            )}
            <h1>{a.title}</h1>
            <div className="firma">
              <p>
                <Link href={`/autori/${author.id}`} rel="author">
                  {author.name}
                </Link>
                <span>{author.role}</span>
                <Data article={a} />
                {a.updatedAt !== a.publishedAt && <span>agg. {fmtDate(a.updatedAt)}</span>}
                <span>{minutes} min di lettura</span>
              </p>
              {/* Aggiungi ai preferiti su Google: link diretto, senza script di Google */}
              <a
                className="gpref"
                href="https://www.google.com/preferences/favorites?q=gazzettaedile.it"
                target="_blank"
                rel="noopener"
                aria-label="Aggiungi Gazzetta Edile ai preferiti su Google"
              >
              <svg viewBox="0 0 48 48" width="18" height="18" aria-hidden="true" focusable="false">
                <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
                <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
                <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
                <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
              </svg>
                <span>Aggiungi ai preferiti su Google</span>
              </a>
            </div>
          </header>

          {larga && foto}
          <div className="lettura">
            <div className="lettura-inizio">
              {!larga && foto}
              <AnswerBox text={a.abstract} />
            </div>
            <div className="lettura-indice">
              <Indice items={toc} />
            </div>
            <div className="lettura-testo">
              <ArticleBody blocks={a.body} />
              <ShareButtons path={path} title={a.title} />

              {/* Box autore — E-E-A-T */}
              <div className="autore">
                <p className="autore-nome">
                  <Link href={`/autori/${author.id}`} rel="author">
                    {author.name}
                  </Link>
                  <span>{author.role}</span>
                </p>
                <p>{author.bio}</p>
                <p className="tutti">
                  <Link href={`/autori/${author.id}`}>Tutti gli articoli</Link>
                </p>
              </div>

              <Faq items={a.faq} />
            </div>
          </div>
        </div>

        <aside className="lato lato-segue">
          <Tubo verso="esce" bordo />
          <div>
            <AdSlot format="skyscraper" />
            <p>{SITE.name} — contenuti informativi. Verifica sempre normative e incentivi vigenti.</p>
          </div>
        </aside>
      </article>
      <RelatedArticles articles={related} />
    </div>
  );
}
