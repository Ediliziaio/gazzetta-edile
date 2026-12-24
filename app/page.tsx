import Link from "next/link";
import Image from "next/image";
import { AdSlot } from "@/components/AdSlot";
import { Capo } from "@/components/Capo";
import { Data, Voce } from "@/components/Voce";
import { getCategory } from "@/lib/categories";
import { getAllArticles, getArticlesByCategory, readingMinutes, type Article } from "@/lib/content";
import { CAMPO, distributore, fotoElenco, getApertura, haFoto, perCircuito, primaLeFoto } from "@/lib/impaginazione";

/** Le rubriche più piccole chiudono la pagina, una accanto all'altra. */
const PICCOLE = ["serramenti-e-infissi", "ristrutturazioni", "tecnologie-e-innovazione"];

/** I circuiti che stanno in due metà affiancate. */
const GEMELLI = ["aria", "elettrico", "altro"];

const senzaSponsor = (articoli: Article[]) => articoli.filter((a) => !a.sponsor);

export default function HomePage() {
  const tutti = getAllArticles();
  const campo = getArticlesByCategory(CAMPO);
  const { segna, prendi } = distributore();

  const apertura = getApertura();
  segna(apertura);
  const secondi = prendi(senzaSponsor(campo).filter(haFoto), 2);
  const terzi = prendi(senzaSponsor(campo), 2);
  const appena = prendi(senzaSponsor(tutti), 5);
  // Quattro per circuito, due nelle metà affiancate: chi ha la foto passa davanti, gli altri stanno in /impianti.
  const circuiti = Object.fromEntries(
    perCircuito(senzaSponsor(campo))
      .map((c) => ({ ...c, articoli: prendi(primaLeFoto(c.articoli), GEMELLI.includes(c.id) ? 2 : 4) }))
      .filter((c) => c.articoli.length)
      .map((c) => [c.id, c]),
  );
  const rubrica = (slug: string, n: number) => prendi(primaLeFoto(senzaSponsor(getArticlesByCategory(slug))), n);
  const incentivi = rubrica("incentivi-e-bonus", 4);
  const efficienza = rubrica("efficienza-energetica", 4);
  const materiali = rubrica("materiali-da-costruzione", 2);
  const normative = rubrica("normative", 3);
  const piccole = PICCOLE.map((slug) => ({ slug, articoli: rubrica(slug, 3) })).filter((p) => p.articoli.length);
  const aziende = tutti.filter((a) => a.sponsor).slice(0, 4);

  return (
    <div className="pagina">
      <h1 className="motto">Impianti della casa: pompe di calore, caldaie, climatizzazione</h1>

      {apertura && (
        <div className="prima">
          <div className="secondi">
            {secondi.map((a, i) => (
              <Voce key={a.slug} article={a} forma="colonna" testo={!i} sizes="(max-width:760px) 40vw, 250px" />
            ))}
          </div>
          <div className="centro">
            <Apertura article={apertura} />
            {terzi.length > 0 && (
              <div className="terzi">
                {terzi.map((a) => (
                  <Voce key={a.slug} article={a} testo={false} sizes="(max-width:760px) 112px, 130px" />
                ))}
              </div>
            )}
          </div>
          <section className="appena" aria-labelledby="appena">
            <h2 id="appena">Appena pubblicati</h2>
            {appena.map((a) => (
              <Voce key={a.slug} article={a} forma="breve" testo={false} rubrica={a.category !== CAMPO} />
            ))}
          </section>
        </div>
      )}

      <AdSlot format="leaderboard" />

      <section className="sezione" aria-labelledby="impianti">
        <Capo id="impianti" href={`/${CAMPO}`} tutti={`Tutti i ${campo.length} articoli sugli impianti`}>
          Impianti
        </Capo>
        {circuiti.riscaldamento && <Caldo {...circuiti.riscaldamento} />}
        {circuiti.acqua && <Acqua {...circuiti.acqua} />}
        <div className="gemelli">
          {GEMELLI.map(
            (id) => circuiti[id] && <Gemello key={id} {...circuiti[id]} />,
          )}
        </div>
      </section>

      <AdSlot format="in-feed" />

      {efficienza.length > 0 && (
        <section className="sezione" aria-labelledby="efficienza">
          <CapoRubrica slug="efficienza-energetica" id="efficienza" />
          <div className="ritratti">
            {efficienza.map((a) => (
              <Voce key={a.slug} article={a} forma="colonna" testo={false} sizes="(max-width:760px) 45vw, 280px" />
            ))}
          </div>
        </section>
      )}

      {incentivi.length > 0 && (
        <section className="fascia fascia-chiara" aria-labelledby="incentivi">
          <CapoRubrica slug="incentivi-e-bonus" id="incentivi" />
          <div className="sportello">
            <Voce article={incentivi[0]} forma="forte" sizes="(max-width:760px) 100vw, 400px" />
            <div className="righe">
              {incentivi.slice(1).map((a) => (
                <Voce key={a.slug} article={a} forma="breve" />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Materiali e normative stanno sulla stessa riga: due colonne larghe e una stretta. */}
      <div className="affiancate">
        {materiali.length > 0 && (
          <section aria-labelledby="materiali">
            <CapoRubrica slug="materiali-da-costruzione" id="materiali" />
            <div className="banco">
              {materiali.map((a, i) => (
                <Voce
                  key={a.slug}
                  article={a}
                  forma={i ? "colonna" : "forte"}
                  sizes={i ? "(max-width:760px) 100vw, 290px" : "(max-width:760px) 100vw, 480px"}
                />
              ))}
            </div>
          </section>
        )}
        {normative.length > 0 && (
          <section aria-labelledby="normative">
            <CapoRubrica slug="normative" id="normative" />
            <div className="avvisi">
              {normative.map((a, i) => (
                <Voce
                  key={a.slug}
                  article={a}
                  forma={i ? "breve" : "colonna"}
                  testo={!i}
                  sizes="(max-width:760px) 100vw, 360px"
                />
              ))}
            </div>
          </section>
        )}
      </div>

      {aziende.length > 0 && (
        <section className="fascia fascia-chiara" aria-labelledby="aziende">
          <Capo id="aziende">Contenuti sponsorizzati</Capo>
          <div className="aziende">
            {aziende.map((a) => (
              <Voce key={a.slug} article={a} forma="colonna" testo={false} sizes="(max-width:760px) 112px, 280px" />
            ))}
          </div>
        </section>
      )}

      <div className="piccole">
        {piccole.map(({ slug, articoli: [primo, ...altri] }) => {
          return (
            <section key={slug}>
              <h2>
                <Link href={`/${slug}`}>{getCategory(slug)!.name}</Link>
              </h2>
              <Voce article={primo} forma="colonna" testo={!haFoto(primo) || altri.length < 2} sizes="(max-width:760px) 100vw, 280px" />
              {altri.map((a) => (
                <Voce key={a.slug} article={a} forma="breve" testo={false} />
              ))}
              <Tutti slug={slug} />
            </section>
          );
        })}
        <div>
          <AdSlot format="rectangle" />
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
        </div>
      </div>
    </div>
  );
}

function Apertura({ article: a }: { article: Article }) {
  const f = fotoElenco(a);
  return (
    <article className="apertura">
      <h2>
        <Link href={`/${a.category}/${a.slug}`}>{a.title}</Link>
      </h2>
      {f && (
        <figure>
          <div className="apertura-foto">
            <Image src={f.src} alt={f.alt} fill priority sizes="(max-width:760px) 100vw, 640px" />
          </div>
          {f.caption && <figcaption>{f.caption}</figcaption>}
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

function CapoRubrica({ slug, id }: { slug: string; id: string }) {
  const nome = getCategory(slug)!.name;
  return (
    <Capo id={id} href={`/${slug}`} tutti="Tutti gli articoli" aria={`Tutti gli articoli: ${nome}`}>
      {nome}
    </Capo>
  );
}

type Gruppo = { nome: string; articoli: Article[] };

/** Riscaldamento: il pezzo forte a sinistra, gli altri a fianco con la foto. */
function Caldo({ nome, articoli }: Gruppo) {
  const [primo, ...altri] = articoli;
  return (
    <div className="caldo">
      <h3 className="circuito-nome">{nome}</h3>
      <Voce article={primo} forma="forte" livello="h4" sizes="(max-width:760px) 100vw, 690px" />
      <div className="righe">
        {altri.map((a) => (
          <Voce key={a.slug} article={a} livello="h4" testo={false} sizes="(max-width:760px) 112px, 190px" />
        ))}
      </div>
    </div>
  );
}

/** Acqua calda: la fascia blu, il colore del ritorno. */
function Acqua({ nome, articoli }: Gruppo) {
  const [primo, ...altri] = articoli;
  return (
    <div className="fascia fascia-blu">
      <div className="acqua">
        <h3 className="circuito-nome">{nome}</h3>
        <Voce article={primo} forma="forte" livello="h4" sizes="(max-width:760px) 100vw, 640px" />
        <div className="righe">
          {altri.map((a) => (
            <Voce key={a.slug} article={a} forma="breve" testo={false} livello="h4" />
          ))}
          <p className="rimando">
            <Link href="/impianti/acqua-calda-rubinetto-attesa-litri">
              Quanti litri scorrono prima che arrivi l’acqua calda? Calcolali in base al tempo di attesa
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

/** Aria ed elettrico: due metà uguali, foto larga sopra e il secondo pezzo sotto. */
function Gemello({ nome, articoli }: Gruppo) {
  const [primo, secondo] = articoli;
  return (
    <div className="gemello">
      <h3 className="circuito-nome">{nome}</h3>
      <Voce article={primo} forma="forte" livello="h4" sizes="(max-width:760px) 100vw, 580px" />
      {secondo && <Voce article={secondo} livello="h4" testo={false} sizes="(max-width:760px) 112px, 190px" />}
    </div>
  );
}
