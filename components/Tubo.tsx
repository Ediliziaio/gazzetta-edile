/**
 * La tubazione: due filetti, mandata (rosso) e ritorno (blu), con la curva concentrica.
 * scende: corre verso destra e piega in basso, diventando la riga fra due colonne.
 * esce: arriva dall'alto e piega verso destra, fuori dalla pagina.
 */
export function Tubo({ verso = "scende", bordo = false }: { verso?: "scende" | "esce"; bordo?: boolean }) {
  return <span aria-hidden className={`tubo tubo-${verso}${bordo ? " tubo-bordo" : ""}`} />;
}

/** Titolo di sezione con la tubazione che parte dalla fine del titolo. */
export function Attacco({ children, id }: { children: React.ReactNode; id?: string }) {
  return (
    <div className="attacco">
      <h2 id={id}>{children}</h2>
    </div>
  );
}
