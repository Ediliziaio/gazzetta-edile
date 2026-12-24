import Link from "next/link";
import { CATEGORIES } from "@/lib/categories";
import { Tubo } from "@/components/Tubo";

export default function NotFound() {
  return (
    <div className="pagina">
      <div className="quadro servizio">
        <div className="corpo">
          <Tubo bordo />
          <header className="intestazione">
            <p>Errore 404</p>
            <h1>Pagina non trovata</h1>
            <p>La pagina che cerchi non esiste o è stata spostata. Prova a ripartire dalle rubriche.</p>
          </header>
          <p>
            <Link href="/" className="tasto">
              Torna alla home
            </Link>
          </p>
        </div>
        <div className="lato">
          <Tubo verso="esce" bordo />
          <nav aria-label="Rubriche" className="rimandi">
            <p className="rimandi-nome">Rubriche</p>
            <ul>
              {CATEGORIES.map((c) => (
                <li key={c.slug}>
                  <Link href={`/${c.slug}`}>{c.name}</Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </div>
  );
}
