import type { Faq as FaqType } from "@/lib/content";
import { renderInline } from "./RichText";
import { JsonLd } from "./JsonLd";

// Lo schema FAQPage vuole testo semplice: via la sintassi di link e grassetto
const toPlain = (s: string) =>
  s.replace(/\[([^\]]+)\]\([^)]*\)/g, "$1").replace(/\*\*/g, "");

export function Faq({ items }: { items: FaqType[] }) {
  if (!items.length) return null;

  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: toPlain(f.a) },
    })),
  };

  return (
    <section className="domande" aria-labelledby="faq-title">
      <JsonLd data={schema} />
      <h2 id="faq-title">Domande frequenti</h2>
      {items.map((f, i) => (
        <details key={i}>
          <summary>{f.q}</summary>
          <p>{renderInline(f.a)}</p>
        </details>
      ))}
    </section>
  );
}
