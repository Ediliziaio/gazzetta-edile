import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Chi siamo",
  description: `${SITE.name} è la testata sugli impianti della casa: pompe di calore, caldaie, climatizzazione e riscaldamento, per privati, installatori e tecnici.`,
  alternates: { canonical: "/chi-siamo" },
};

export default function ChiSiamo() {
  return (
    <PageShell
      title="Chi siamo"
      path="/chi-siamo"
      intro="Gazzetta Edile è la testata online sugli impianti della casa: pompe di calore, caldaie, climatizzazione e riscaldamento."
    >
      <p>
        Ci occupiamo degli impianti che scaldano, raffrescano e producono acqua calda in casa:
        pompe di calore, caldaie a condensazione e ibride, climatizzatori, radiatori, pavimenti
        radianti, scaldacqua e sistemi di regolazione. Ogni articolo parte da una domanda concreta
        di chi deve scegliere, sostituire o mantenere un impianto.
      </p>
      <h2 id="per-chi">Per chi scriviamo</h2>
      <ul>
        <li>Privati che devono cambiare la caldaia, installare una pompa di calore o un climatizzatore.</li>
        <li>Installatori e manutentori che seguono le novità su apparecchi, norme e incentivi.</li>
        <li>Tecnici che progettano o verificano un impianto termico.</li>
      </ul>
      <h2 id="metodo">Il nostro metodo</h2>
      <ul>
        <li>Costi e dati con l’indicazione della fonte e della normativa a cui si riferiscono.</li>
        <li>Spiegazioni sul funzionamento, sui consumi e sulla manutenzione, non solo sui prezzi.</li>
        <li>Aggiornamento degli articoli quando cambiano incentivi, aliquote o regole.</li>
      </ul>
      <p>
        I contenuti hanno finalità informativa: prima di ogni intervento consigliamo sempre di
        verificare la normativa aggiornata e di rivolgersi a un tecnico abilitato.
      </p>
    </PageShell>
  );
}
