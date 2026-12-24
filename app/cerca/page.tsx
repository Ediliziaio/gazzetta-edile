import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { Voce } from "@/components/Voce";
import { getAllArticles } from "@/lib/content";

export const metadata: Metadata = {
  title: "Cerca",
  description: "Cerca guide e articoli su Gazzetta Edile.",
  alternates: { canonical: "/cerca" },
  robots: { index: false, follow: true },
};

export default async function Cerca({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q = "" } = await searchParams;
  const query = q.trim().toLowerCase();
  const results = query
    ? getAllArticles().filter((a) => {
        const hay = [a.title, a.abstract, a.keywordPrimary, ...a.keywordsSecondary]
          .join(" ")
          .toLowerCase();
        return hay.includes(query);
      })
    : [];

  return (
    <PageShell title="Cerca" path="/cerca" intro="Trova guide e articoli per parola chiave.">
      <form action="/cerca" method="get" className="ricerca">
        <input
          type="search"
          name="q"
          defaultValue={q}
          placeholder="Es. fotovoltaico, superbonus, infissi…"
          aria-label="Termine di ricerca"
        />
        <button className="tasto">Cerca</button>
      </form>

      {query && (
        <p>
          {results.length} risultati per “{q}”.
        </p>
      )}

      {results.length > 0 && (
        <div className="esiti">
          {results.map((a) => (
            <Voce key={a.slug} article={a} rubrica livello="h2" sizes="(max-width:760px) 40vw, 200px" />
          ))}
        </div>
      )}
    </PageShell>
  );
}
