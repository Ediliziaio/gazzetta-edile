import Link from "next/link";
import { ArticleCard } from "@/components/ArticleCard";
import { AdSlot } from "@/components/AdSlot";
import { CATEGORIES } from "@/lib/categories";
import { getAllArticles, getArticlesByCategory, getFeatured } from "@/lib/content";

export default function HomePage() {
  const all = getAllArticles();
  const featured = getFeatured(5);
  const hero = featured[0];
  const secondary = featured.slice(1, 4);
  const mostRead = all.slice(0, 5);
  const activeSilos = CATEGORIES.map((c) => ({
    category: c,
    articles: getArticlesByCategory(c.slug),
  })).filter((s) => s.articles.length > 0);

  return (
    <>
      {/* Leaderboard */}
      <div className="border-b border-line bg-surface/50 py-3">
        <AdSlot format="leaderboard" />
      </div>

      <div className="container-ge py-8">
        <header className="mb-8 max-w-3xl border-l-2 border-bordeaux pl-5">
          <h1 className="font-serif text-2xl font-semibold leading-tight text-charcoal sm:text-3xl">
            Impianti della casa: pompe di calore, caldaie, climatizzazione
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-charcoal/80 sm:text-base">
            Gazzetta Edile si occupa degli impianti che scaldano, raffrescano e danno acqua calda alla casa:
            pompe di calore, caldaie, climatizzatori, radiatori e pavimenti radianti. Spieghiamo come
            funzionano, quanto costano, quali incentivi si possono usare e cosa chiedere all’installatore.
          </p>
          <p className="mt-2 text-sm leading-relaxed text-charcoal/80">
            Scriviamo per chi deve scegliere o sostituire un impianto, per gli installatori e per i tecnici
            che lo progettano. Per un intervento concreto, confronta sempre il preventivo con la scheda
            tecnica dell’apparecchio proposto.
          </p>
        </header>

        {/* Apertura */}
        {hero && (
          <section className="rise grid gap-8 pb-9 lg:grid-cols-[1.65fr_1fr]">
            <ArticleCard article={hero} variant="hero" priority />
            <div className="flex flex-col lg:border-l lg:border-line lg:pl-8">
              <p className="mb-2 text-[0.72rem] font-bold uppercase tracking-[0.18em] text-bordeaux">
                In primo piano
              </p>
              <div className="flex flex-col divide-y divide-line">
                {secondary.map((a) => (
                  <ArticleCard key={a.slug} article={a} variant="row" />
                ))}
              </div>
            </div>
          </section>
        )}

        <hr className="rule-double" />

        <div className="mt-9 grid gap-12 lg:grid-cols-[1fr_330px]">
          <div className="min-w-0">
            {activeSilos.map(({ category, articles }, idx) => (
              <section key={category.slug} className={idx > 0 ? "mt-14" : ""}>
                <div className="mb-6 flex items-end justify-between gap-4 border-b-2 border-charcoal pb-3">
                  <Link href={`/${category.slug}`} className="section-flag hover:text-bordeaux">
                    {category.name}
                  </Link>
                  <Link
                    href={`/${category.slug}`}
                    className="whitespace-nowrap text-[0.72rem] font-bold uppercase tracking-[0.14em] text-bordeaux hover:text-bordeaux-dark"
                  >
                    Tutti gli articoli →
                  </Link>
                </div>
                <div className="grid gap-x-8 gap-y-9 sm:grid-cols-2">
                  {articles.slice(0, 4).map((a) => (
                    <ArticleCard key={a.slug} article={a} variant="feature" />
                  ))}
                </div>
                {idx === 0 && <AdSlot format="in-feed" className="mt-10" />}
              </section>
            ))}
          </div>

          {/* Sidebar */}
          <aside className="space-y-9">
            <div className="border border-line bg-paper">
              <h2 className="section-flag border-b border-line px-5 py-4 text-[1.25rem]">Da leggere</h2>
              <ol className="px-5 pb-2">
                {mostRead.map((a, i) => (
                  <li key={a.slug} className="flex gap-4 border-b border-line py-4 last:border-0">
                    <span className="font-serif text-[2.2rem] font-semibold leading-none text-bordeaux/25">
                      {i + 1}
                    </span>
                    <Link
                      href={`/${a.category}/${a.slug}`}
                      className="font-serif text-[1rem] font-semibold leading-snug text-charcoal transition-colors hover:text-bordeaux"
                    >
                      {a.title}
                    </Link>
                  </li>
                ))}
              </ol>
              <Link href="/impianti/acqua-calda-rubinetto-attesa-litri" className="block border-t border-line px-5 py-4 font-serif font-semibold text-bordeaux underline underline-offset-4 hover:text-charcoal">
                Quanti litri scorrono prima che arrivi l’acqua calda? Calcolali in base al tempo di attesa
              </Link>
            </div>

            <AdSlot format="rectangle" />

            <div className="grain bg-charcoal p-6 text-white">
              <div className="relative z-10">
                <h2 className="font-serif text-[1.35rem] font-semibold">Le rubriche</h2>
                <ul className="mt-4 grid grid-cols-1 gap-2.5 text-sm">
                  {CATEGORIES.map((c) => (
                    <li key={c.slug}>
                      <Link href={`/${c.slug}`} className="flex items-center gap-2.5 text-white/70 hover:text-white">
                        <span className="h-3 w-1 bg-bordeaux" />
                        {c.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}
