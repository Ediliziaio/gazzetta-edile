// "Risposta rapida" — AEO answer box. Short, self-contained, extractable.

export function AnswerBox({ text }: { text: string }) {
  return (
    <aside className="risposta" aria-label="Risposta rapida">
      <p className="risposta-nome">Risposta rapida</p>
      <p className="risposta-testo">{text}</p>
    </aside>
  );
}
