import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "@/components/PageShell";
import { Sponsor } from "@/components/Voce";
import { CATEGORIES } from "@/lib/categories";
import { getArticlesByCategory } from "@/lib/content";

export const metadata: Metadata = {
  title: "Mappa del sito",
  description: "Tutte le rubriche e gli articoli di Gazzetta Edile in un colpo d'occhio.",
  alternates: { canonical: "/mappa" },
};

export default function Mappa() {
  return (
    <PageShell title="Mappa del sito" path="/mappa" intro="Tutte le rubriche e gli articoli pubblicati.">
      {CATEGORIES.map((c) => {
        const articles = getArticlesByCategory(c.slug);
        return (
          <section key={c.slug} className="mappa">
            <h2>
              <Link href={`/${c.slug}`}>{c.name}</Link>
            </h2>
            {articles.length ? (
              <ul>
                {articles.map((a) => (
                  <li key={a.slug}>
                    <Link href={`/${a.category}/${a.slug}`}>{a.title}</Link>
                    <Sponsor article={a} />
                  </li>
                ))}
              </ul>
            ) : (
              <p>Presto nuovi articoli.</p>
            )}
          </section>
        );
      })}
    </PageShell>
  );
}
