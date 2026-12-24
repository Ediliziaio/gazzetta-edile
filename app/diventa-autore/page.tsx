import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import PaginaAutore, { DESCRIZIONE } from "@/components/autore/PaginaAutore";

export const metadata: Metadata = {
  title: "Diventa autore",
  description: DESCRIZIONE,
  alternates: { canonical: "/diventa-autore" },
};

export default function DiventaAutore() {
  return (
    <PageShell title="Diventa autore" path="/diventa-autore">
      <PaginaAutore />
    </PageShell>
  );
}
