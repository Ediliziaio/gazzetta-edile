import Link from "next/link";
import Image from "next/image";
import { AdSlot } from "@/components/AdSlot";
import { Attacco, Tubo } from "@/components/Tubo";
import { Data, Voce } from "@/components/Voce";
import { getCategory } from "@/lib/categories";
import { getAllArticles, getArticlesByCategory, readingMinutes, type Article } from "@/lib/content";
import { CAMPO, distributore, getApertura, haFoto, perCircuito } from "@/lib/impaginazione";

/** Accanto agli impianti stanno gli incentivi; poi le altre rubriche, a coppie (larga e stretta). */
const ACCANTO = "incentivi-e-bonus";
const COPPIE = [
  ["efficienza-energetica", "serramenti-e-infissi"],
  ["materiali-da-costruzione", "normative"],
];
const BREVI = ["tecnologie-e-innovazione", "ristrutturazioni"];

export default function HomePage() {
  const tutti = getAllArticles();
  const campo = getArticlesByCategory(CAMPO);
  const { segna, prendi } = distributore();

  const apertura = getApertura();
  segna(apertura);
  const secondi = prendi(campo.filter((a) => !a.sponsor && haFoto(a)), 2);
  const terzi = prendi(campo.filter((a) => !a.sponsor), 2);
  const appena = prendi(tutti.filter((a) => !a.sponsor), 7);
  const circuiti = perCircuito(prendi(campo));

  return (
    <div className="pagina">
      <h1 className="motto">Impianti della casa: pompe di calore, caldaie, climatizzazione</h1>

      {apertura && (
        <div className="quadro prima">
          <div className="corpo">
            <Tubo bordo />
            <div className="centro">
              <Apertura article={apertura} />
              {terzi.length > 0 && (
                <div className="terzi">
                  {terzi.map((a) => (
                    <Voce key={a.slug} article={a} testo={false} sizes="(max-width:760px) 112px, 104px" />
                  ))}
                </div>
              )}
            </div>
            <div className="secondi">
              {secondi.map((a) => (
                <Voce key={a.slug} article={a} forma="colonna" sizes="(max-width:760px) 40vw, 250px" />
              ))}
            </div>
          </div>
          <section className="lato appena" aria-labelledby="appena">
            <Tubo verso="esce" bordo />
            <h2 id="appena">Appena pubblicati</h2>
            {appena.map((a) => (
              <Voce key={a.slug} article={a} forma="breve" testo={false} rubrica={a.category !== CAMPO} />
            ))}
          </section>
        </div>
      )}

      <AdSlot format="leaderboard" />

      <section className="quadro sezione">
        <div className="corpo">
          <Tubo />
          <Attacco>
            <Link href={`/${CAMPO}`}>Impianti</Link>
          </Attacco>
          <div className="circuiti">
            {circuiti.map((c) => {
              const [primo, ...altri] = c.articoli.slice(0, 5);
              return (
                <div key={c.id} className="circuito">
                  <h3>{c.nome}</h3>
                  <Voce article={primo} livello="h4" sizes="(max-width:760px) 112px, 150px" />
                  {altri.map((a) => (
                    <Voce key={a.slug} article={a} forma="breve" testo={false} livello="h4" />
                  ))}
                  {c.id === "acqua" && (
                    <p className="rimando">
                      <Link href="/impianti/acqua-calda-rubinetto-attesa-litri">
                        Quanti litri scorrono prima che arrivi l’acqua calda? Calcolali in base al tempo di attesa
                      </Link>
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
        <div className="lato">
          <p className="tutti">
            <Link href={`/${CAMPO}`}>Tutti i {campo.length} articoli sugli impianti</Link>
          </p>
          <div className="di-che-cosa">
            <p>
              Gazzetta Edile si occupa degli impianti che scaldano, raffrescano e danno acqua calda alla casa:
              pompe di calore, caldaie, climatizzatori, radiatori e pavimenti radianti. Spieghiamo come
              funzionano, quanto costano, quali incentivi si possono usare e cosa chiedere all’installatore.
            </p>
            <p>
              Scriviamo per chi deve scegliere o sostituire un impianto, per gli installatori e per i tecnici
              che lo progettano. Per un intervento concreto, confronta sempre il preventivo con la scheda
              tecnica dell’apparecchio proposto.
            </p>
          </div>
          <Elenco slug={ACCANTO} articoli={prendi(getArticlesByCategory(ACCANTO), 6)} />
        </div>
      </section>

      {COPPIE.map(([larga, stretta], i) => (
        <div key={larga}>
          <div className="quadro sezione">
            <Larga slug={larga} articoli={prendi(getArticlesByCategory(larga), 9)} />
            <div className="lato">
              <Elenco slug={stretta} articoli={prendi(getArticlesByCategory(stretta), 6)} />
            </div>
          </div>
          {i === 0 && <AdSlot format="in-feed" />}
        </div>
      ))}

      <div className="terna">
        {BREVI.map((slug, i) => (
          <Elenco key={slug} slug={slug} articoli={prendi(getArticlesByCategory(slug), 5)} tubo={i === 0} />
        ))}
        <AdSlot format="rectangle" />
      </div>
    </div>
  );
}

function Apertura({ article: a }: { article: Article }) {
  return (
    <article className="apertura">
      <h2>
        <Link href={`/${a.category}/${a.slug}`}>{a.title}</Link>
      </h2>
      {haFoto(a) && (
        <figure>
          <div className="apertura-foto">
            <Image src={a.cover.src} alt={a.cover.alt} fill priority sizes="(max-width:760px) 100vw, 640px" />
          </div>
          {a.cover.caption && <figcaption>{a.cover.caption}</figcaption>}
        </figure>
      )}
      <p className="apertura-testo">{a.metaDescription}</p>
      <p className="voce-dati">
        <Data article={a} />
        <span>{readingMinutes(a)} min di lettura</span>
      </p>
    </article>
  );
}

function Tutti({ slug }: { slug: string }) {
  return (
    <p className="tutti">
      <Link href={`/${slug}`} aria-label={`Tutti gli articoli: ${getCategory(slug)?.name}`}>
        Tutti gli articoli
      </Link>
    </p>
  );
}

function Larga({ slug, articoli }: { slug: string; articoli: Article[] }) {
  if (!articoli.length) return null;
  // Apre il più recente non sponsorizzato; gli altri restano in ordine di data.
  const primo = articoli.find((a) => !a.sponsor) ?? articoli[0];
  const altri = articoli.filter((a) => a !== primo);
  return (
    <section className="corpo">
      <Tubo />
      <Attacco>
        <Link href={`/${slug}`}>{getCategory(slug)!.name}</Link>
      </Attacco>
      <div className="larga">
        <Voce article={primo} forma={haFoto(primo) ? "colonna" : "grande"} sizes="(max-width:760px) 40vw, 400px" />
        {altri.map((a) => (
          <Voce key={a.slug} article={a} testo={false} sizes="96px" />
        ))}
      </div>
      <Tutti slug={slug} />
    </section>
  );
}

function Elenco({ slug, articoli, tubo }: { slug: string; articoli: Article[]; tubo?: boolean }) {
  if (!articoli.length) return null;
  return (
    <section className="elenco">
      {tubo && <Tubo />}
      <Attacco>
        <Link href={`/${slug}`}>{getCategory(slug)!.name}</Link>
      </Attacco>
      {articoli.map((a, i) => (
        <Voce key={a.slug} article={a} forma="breve" testo={i === 0} />
      ))}
      <Tutti slug={slug} />
    </section>
  );
}
