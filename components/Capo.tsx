import Link from "next/link";

/** Testa di una sezione: titolo al centro come la testata, rimando a destra. */
export function Capo({
  children,
  href,
  tutti,
  aria,
  id,
}: {
  children: React.ReactNode;
  href?: string;
  tutti?: string;
  aria?: string;
  id?: string;
}) {
  return (
    <header className="capo">
      <h2 id={id}>{href ? <Link href={href}>{children}</Link> : children}</h2>
      {href && tutti && (
        <p className="tutti">
          <Link href={href} aria-label={aria}>
            {tutti}
          </Link>
        </p>
      )}
    </header>
  );
}
