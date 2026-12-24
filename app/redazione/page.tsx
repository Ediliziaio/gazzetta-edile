import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "@/components/PageShell";
import { AUTHORS } from "@/lib/authors";

export const metadata: Metadata = {
  title: "Redazione",
  description: "Chi scrive i contenuti di Gazzetta Edile, la testata sugli impianti della casa: pompe di calore, caldaie, climatizzazione e riscaldamento.",
  alternates: { canonical: "/redazione" },
};

export default function Redazione() {
  return (
    <PageShell
      title="Redazione"
      path="/redazione"
      intro="Chi scrive e verifica i contenuti di Gazzetta Edile."
    >
      {Object.values(AUTHORS).map((a) => (
        <section key={a.id} className="autore">
          <p className="autore-nome">
            <Link href={`/autori/${a.id}`}>{a.name}</Link>
            <span>{a.role}</span>
          </p>
          <p>{a.bio}</p>
        </section>
      ))}
    </PageShell>
  );
}
