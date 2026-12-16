import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import PaginaAutore, { DESCRIZIONE } from "@/components/autore/PaginaAutore";

export const metadata: Metadata = {
  title: "Diventa autore",
  description: DESCRIZIONE,
  alternates: { canonical: "/diventa-autore" },
};

export default function DiventaAutore() {
  return (
    <div className="container-ge py-8">
      <div className="mx-auto max-w-[760px]">
        <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Diventa autore", href: "/diventa-autore" }]} />
        <h1 className="mb-6 mt-4 border-b border-line pb-6 font-head text-3xl font-bold text-charcoal sm:text-4xl">
          Diventa autore
        </h1>
        <PaginaAutore />
      </div>
    </div>
  );
}
