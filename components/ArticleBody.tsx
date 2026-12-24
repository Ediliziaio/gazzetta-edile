import type { Block } from "@/lib/content";
import { renderInline } from "./RichText";
import { AdSlot } from "./AdSlot";

/**
 * Il corpo dell'articolo. A metà strada sta il «Leggi anche», più sotto la pubblicità: sempre
 * prima di un titoletto, così non spezzano un ragionamento.
 */
export function ArticleBody({ blocks, leggiAnche }: { blocks: Block[]; leggiAnche?: React.ReactNode }) {
  const titoletti = blocks.flatMap((b, i) => (b.type === "h2" && i > 0 ? [i] : []));
  const posto = (quota: number) => titoletti[Math.floor(titoletti.length * quota)] ?? Math.floor(blocks.length * quota);
  const rimando = posto(0.4);
  const pubblicita = Math.max(posto(0.72), rimando + 1);

  return (
    <div data-editorial-body className="prosa">
      {blocks.map((b, i) => (
        <div key={i}>
          {i === rimando && leggiAnche}
          {i === pubblicita && <AdSlot format="in-feed" />}
          {b.type === "p" && blocks[i - 1]?.type === "h2" ? <Attacco text={b.text} /> : renderBlock(b)}
        </div>
      ))}
    </div>
  );
}

/** Dopo un titoletto la prima frase si stacca, più grande: chi scorre trova il punto di ogni parte. */
function Attacco({ text }: { text: string }) {
  const fine = finePrimaFrase(text);
  if (!fine) return <p>{renderInline(text)}</p>;
  return (
    <p>
      <span className="frase">{renderInline(text.slice(0, fine))}</span> {renderInline(text.slice(fine + 1))}
    </p>
  );
}

/** Dove finisce la prima frase, se è di misura giusta; mai dentro un collegamento o un grassetto. */
function finePrimaFrase(t: string): number {
  let quadre = 0;
  let tonde = 0;
  let grassetto = false;
  for (let i = 0; i < Math.min(t.length, 360); i++) {
    const c = t[i];
    if (c === "[") quadre++;
    else if (c === "]") quadre--;
    else if (c === "(") tonde++;
    else if (c === ")") tonde--;
    else if (c === "*" && t[i + 1] === "*") {
      grassetto = !grassetto;
      i++;
    } else if (/[.?!]/.test(c) && t[i + 1] === " " && !quadre && !tonde && !grassetto) {
      const ultima = t.slice(0, i).split(/[\s(]/).pop() ?? "";
      if (!/^[A-ZÀ-Ü«“"\[*]/.test(t.slice(i + 2)) || /^(art|artt|n|nn|co|lett|pag|es|ecc|sig|dott|ing|arch|geom|prof|all|cfr|max|min|ca|\d+)$/i.test(ultima)) continue;
      const visibile = t.slice(0, i).replace(/\]\([^)]*\)/g, "").length;
      return visibile >= 45 && visibile <= 205 ? i + 1 : 0;
    }
  }
  return 0;
}

function renderBlock(b: Block) {
  switch (b.type) {
    case "p":
      return <p>{renderInline(b.text)}</p>;
    case "h2":
      return <h2 id={b.id}>{b.text}</h2>;
    case "h3":
      return <h3 id={b.id}>{b.text}</h3>;
    case "ul":
      return (
        <ul>
          {b.items.map((it, i) => (
            <li key={i}>{renderInline(it)}</li>
          ))}
        </ul>
      );
    case "ol":
      return (
        <ol>
          {b.items.map((it, i) => (
            <li key={i}>{renderInline(it)}</li>
          ))}
        </ol>
      );
    case "table":
      return (
        <div className="tabella" tabIndex={0} role="region" aria-label={`Tabella: ${b.headers.join(", ")}`}>
          <table>
            <thead>
              <tr>
                {b.headers.map((h, i) => (
                  <th key={i} scope="col">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {b.rows.map((row, ri) => (
                <tr key={ri}>
                  {row.map((cell, ci) => (
                    <td key={ci}>{renderInline(cell)}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case "callout":
      return (
        <div className="nota">
          {b.title && <p className="nota-titolo">{b.title}</p>}
          <p>{renderInline(b.text)}</p>
        </div>
      );
    case "quote":
      return (
        <blockquote>
          {renderInline(b.text)}
          {b.cite && <cite>— {b.cite}</cite>}
        </blockquote>
      );
  }
}
