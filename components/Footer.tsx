import Link from "next/link";
import { CATEGORIES } from "@/lib/categories";
import { SITE } from "@/lib/site";
import { SERVIZIO } from "@/lib/servizio";
import { CookiePreferencesLink } from "./CookieBanner";
import { Tubo } from "./Tubo";

export function Footer() {
  return (
    <footer className="piede">
      <div className="pagina piede-griglia">
        <div className="piede-testata">
          <Tubo bordo />
          <Link href="/" className="marchio">
            Gazzetta Edile
          </Link>
          <p>
            {SITE.tagline}. Guide pratiche su pompe di calore, caldaie, climatizzazione e
            riscaldamento: costi, scelta, manutenzione e incentivi.
          </p>
        </div>

        <nav aria-label="Rubriche nel piè di pagina">
          <h2>Rubriche</h2>
          <ul className="due">
            {CATEGORIES.map((c) => (
              <li key={c.slug}>
                <Link href={`/${c.slug}`}>{c.name}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Testata">
          <h2>Testata</h2>
          <ul className="due">
            {SERVIZIO.map((l) => (
              <li key={l.href}>
                <Link href={l.href}>{l.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="pagina piede-note">
        <span>© 2026 {SITE.name}. Testata sugli impianti della casa.</span>
        <span>Contenuti a scopo informativo. Verifica sempre normative e incentivi vigenti.</span>
        <CookiePreferencesLink />
      </div>
    </footer>
  );
}
