import Link from "next/link";
import { SERVIZIO } from "@/lib/servizio";
import { Breadcrumbs, type Crumb } from "./Breadcrumbs";
import { Tubo } from "./Tubo";

/** Pagina di servizio: testo a sinistra, le altre pagine della testata a destra. */
export function PageShell({
  title,
  intro,
  path,
  crumbs,
  children,
}: {
  title: string;
  intro?: string;
  path: string;
  crumbs?: Crumb[];
  children: React.ReactNode;
}) {
  return (
    <div className="pagina">
      <div className="quadro servizio">
        <div className="corpo">
          <Tubo bordo />
          <Breadcrumbs items={crumbs ?? [{ name: "Home", href: "/" }, { name: title, href: path }]} />
          <header className="intestazione">
            <h1>{title}</h1>
            {intro && <p>{intro}</p>}
          </header>
          <div className="prosa">{children}</div>
        </div>
        <aside className="lato">
          <Tubo verso="esce" bordo />
          <nav aria-label="Pagine della testata" className="rimandi">
            <p className="rimandi-nome">La testata</p>
            <ul>
              {SERVIZIO.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} aria-current={l.href === path ? "page" : undefined}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </aside>
      </div>
    </div>
  );
}
