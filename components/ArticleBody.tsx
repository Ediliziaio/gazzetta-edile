import type { Block } from "@/lib/content";
import { renderInline } from "./RichText";
import { AdSlot } from "./AdSlot";

// Renders the block-based body. An in-content ad is injected once, after the
// block nearest the middle, in reserved space (no layout shift).
export function ArticleBody({ blocks }: { blocks: Block[] }) {
  const adAfter = Math.min(
    blocks.length - 1,
    Math.max(2, Math.floor(blocks.length / 2))
  );

  return (
    <div data-editorial-body className="prosa">
      {blocks.map((b, i) => (
        <div key={i}>
          {renderBlock(b)}
          {i === adAfter && (
            <AdSlot format="rectangle" />
          )}
        </div>
      ))}
    </div>
  );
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
