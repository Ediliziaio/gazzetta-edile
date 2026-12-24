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
  // Quattro per circuito: chi ha la foto passa davanti, gli altri finiscono nel registro in fondo.
  const circuiti = Object.fromEntries(
    perCircuito(senzaSponsor(campo))
      .map((c) => ({ ...c, articoli: prendi(primaLeFoto(c.articoli), 4) }))
      .filter((c) => c.articoli.length)
      .map((c) => [c.id, c]),
  );
  const rubrica = (slug: string, n: number) => prendi(primaLeFoto(senzaSponsor(getArticlesByCategory(slug))), n);
  const incentivi = rubrica("incentivi-e-bonus", 4);
  const efficienza = rubrica("efficienza-energetica", 7);
  const materiali = rubrica("materiali-da-costruzione", 9);
  const normative = rubrica("normative", 6);
  const piccole = PICCOLE.map((slug) => ({ slug, articoli: rubrica(slug, 4) })).filter((p) => p.articoli.length);
  const aziende = tutti.filter((a) => a.sponsor).slice(0, 4);
  const resto = prendi(senzaSponsor(tutti), 12);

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
          {["aria", "elettrico", "altro"].map(
            (id) => circuiti[id] && <Gemello key={id} {...circuiti[id]} />,
          )}
        </div>
      </section>

      <AdSlot format="in-feed" />

      {efficienza.length > 0 && (
        <section className="sezione" aria-labelledby="efficienza">
          <CapoRubrica slug="efficienza-energetica" id="efficienza" />
          <div className="ritratti">
            {efficienza.slice(0, 4).map((a) => (
              <Voce key={a.slug} article={a} forma="colonna" testo={false} sizes="(max-width:760px) 45vw, 280px" />
            ))}
          </div>
          <Brevi articoli={efficienza.slice(4)} testo />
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

      {materiali.length > 0 && (
        <section className="sezione" aria-labelledby="materiali">
          <CapoRubrica slug="materiali-da-costruzione" id="materiali" />
          <div className="banco">
            {materiali.slice(0, 3).map((a, i) => (
              <Voce
                key={a.slug}
                article={a}
                forma={i ? "colonna" : "forte"}
                testo={!i}
                sizes={i ? "(max-width:760px) 112px, 290px" : "(max-width:760px) 100vw, 590px"}
              />
            ))}
          </div>
          <Brevi articoli={materiali.slice(3)} />
        </section>
      )}

      {normative.length > 0 && (
        <section className="sezione" aria-labelledby="normative">
          <CapoRubrica slug="normative" id="normative" />
          <Normative articoli={normative} />
        </section>
      )}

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

      {resto.length > 0 && (
        <section className="registro" aria-labelledby="registro">
          <h2 id="registro">Altri articoli</h2>
          <ul>
            {resto.map((a) => (
              <li key={a.slug}>
                <Link href={`/${a.category}/${a.slug}`}>{a.title}</Link>
              </li>
            ))}
          </ul>
        </section>
      )}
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

/** Riga di brevi in fondo a una sezione. */
function Brevi({ articoli, testo = false }: { articoli: Article[]; testo?: boolean }) {
  if (!articoli.length) return null;
  return (
    <div className={`brevi brevi-${articoli.length}`}>
      {articoli.map((a) => (
        <Voce key={a.slug} article={a} forma="breve" testo={testo} />
      ))}
    </div>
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

/** Aria ed elettrico: due metà uguali, foto larga sopra e il resto sotto. */
function Gemello({ nome, articoli }: Gruppo) {
  const [primo, secondo, ...altri] = articoli;
  return (
    <div className="gemello">
      <h3 className="circuito-nome">{nome}</h3>
      <Voce article={primo} forma="forte" livello="h4" sizes="(max-width:760px) 100vw, 580px" />
      {secondo && <Voce article={secondo} livello="h4" testo={false} sizes="(max-width:760px) 112px, 190px" />}
      {altri.map((a) => (
        <Voce key={a.slug} article={a} forma="breve" testo={false} livello="h4" />
      ))}
    </div>
  );
}

/** Normative: una notizia con la foto larga e quattro con l'illustrazione. */
function Normative({ articoli }: { articoli: Article[] }) {
  const primo = articoli.find((a) => haFoto(a) && !fotoElenco(a)!.ritaglio) ?? articoli[0];
  const altri = articoli.filter((a) => a !== primo);
  const poche = altri.filter(haFoto).length <= 2;
  return (
    <div className="normative">
      <Voce article={primo} forma="forte" sizes="(max-width:760px) 100vw, 490px" />
      <div className={poche ? "tavole tavole-larghe" : "tavole"}>
        {altri.map((a) => (
          <Voce
            key={a.slug}
            article={a}
            forma={haFoto(a) && poche ? "colonna" : "riga"}
            testo={!haFoto(a) || poche}
            sizes={poche ? "(max-width:760px) 96px, 330px" : "130px"}
          />
        ))}
      </div>
    </div>
  );
}
