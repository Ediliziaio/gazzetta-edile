"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { CATEGORIES } from "@/lib/categories";

// La rubrica del campo apre il menu; le altre seguono per vicinanza agli impianti.
const ORDINE = [
  "impianti",
  "efficienza-energetica",
  "incentivi-e-bonus",
  "normative",
  "materiali-da-costruzione",
  "serramenti-e-infissi",
  "ristrutturazioni",
  "tecnologie-e-innovazione",
];
const posto = (s: string) => (ORDINE.includes(s) ? ORDINE.indexOf(s) : ORDINE.length);
const VOCI = [...CATEGORIES].sort((a, b) => posto(a.slug) - posto(b.slug));

function Lente() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
      <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" />
      <path d="m20 20-3.7-3.7" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}

export function Header() {
  const percorso = usePathname();
  const [aperto, setAperto] = useState(false);
  const [oggi, setOggi] = useState("");

  // Data reale del client (il sito è statico: calcolata dopo il mount per evitare
  // una data "congelata" al momento del build).
  useEffect(() => {
    setOggi(
      new Date().toLocaleDateString("it-IT", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    );
  }, []);

  useEffect(() => {
    if (!aperto) return;
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setAperto(false);
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [aperto]);

  const chiudi = () => setAperto(false);

  return (
    <header className="testata">
      <div className="pagina testata-riga">
        <button
          type="button"
          onClick={() => setAperto((v) => !v)}
          aria-label={aperto ? "Chiudi il menu" : "Apri il menu"}
          aria-expanded={aperto}
          aria-controls="menu"
          className="testata-menu"
        >
          <span aria-hidden className={aperto ? "barre aperte" : "barre"} />
        </button>

        <div className="orecchio">
          <p className="oggi">{oggi}</p>
          <p>Pompe di calore, caldaie, climatizzazione, riscaldamento</p>
        </div>

        <Link href="/" aria-label="Gazzetta Edile — home" className="marchio">
          Gazzetta Edile
        </Link>

        <div className="orecchio orecchio-dx">
          <p>
            <Link href="/diventa-autore">Diventa autore</Link>
            <Link href="/contatti">Newsletter</Link>
          </p>
          <p>
            <Link href="/cerca" className="cerca">
              <Lente /> Cerca
            </Link>
            <Link href="/contatti" className="tasto">
              Contattaci
            </Link>
          </p>
        </div>

        <Link href="/cerca" aria-label="Cerca" className="testata-lente">
          <Lente />
        </Link>
      </div>

      <nav id="menu" aria-label="Rubriche" className={aperto ? "rubriche aperto" : "rubriche"}>
        <ul className="pagina">
          {VOCI.map((c) => {
            const qui = percorso === `/${c.slug}`;
            const dentro = !qui && percorso?.startsWith(`/${c.slug}/`);
            return (
              <li key={c.slug}>
                <Link
                  href={`/${c.slug}`}
                  onClick={chiudi}
                  aria-current={qui ? "page" : dentro ? "true" : undefined}
                >
                  {c.nav}
                </Link>
              </li>
            );
          })}
          <li className="solo-tel">
            <Link href="/chi-siamo" onClick={chiudi}>Chi siamo</Link>
          </li>
          <li className="solo-tel">
            <Link href="/diventa-autore" onClick={chiudi}>Diventa autore</Link>
          </li>
          <li className="solo-tel">
            <Link href="/contatti" onClick={chiudi}>Contattaci</Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}
