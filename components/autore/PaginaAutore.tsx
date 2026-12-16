import type { CSSProperties } from "react";
import ModuloAutore from "./ModuloAutore";
import "./modulo-autore.css";

interface Sezione {
  titolo: string;
  testo?: string[];
  elenco?: string[];
  /** true: l'elenco è una sequenza di passaggi. */
  passaggi?: boolean;
}

/** Candidature degli autori: i testi sono di questa testata, il modulo arriva al CRM. */
export const DESCRIZIONE = "Conosci gli impianti di casa e sai spiegarli? Candidati come autore di Gazzetta Edile: temi, requisiti e modulo per la tua proposta.";

const INTRO = "Caldaie, pompe di calore, climatizzatori, impianto elettrico: su Gazzetta Edile cerchiamo chi li progetta, li installa o li racconta per mestiere.";

const PRIMA: Sezione[] = [
  {
    titolo: "Chi può scrivere",
    testo: [
      "Installatori, manutentori, termotecnici, periti, progettisti e giornalisti che seguono la casa e l’energia. Va bene anche chi non ha mai pubblicato: un testo lo sistemiamo insieme, l’esperienza sul campo no."
    ]
  },
  {
    titolo: "Di cosa abbiamo bisogno",
    testo: [
      "I lettori arrivano con un dubbio concreto: quale impianto scegliere, quanto consuma, quando va cambiato. Gli articoli migliori partono da lì."
    ],
    elenco: [
      "Riscaldamento, caldaie e pompe di calore",
      "Climatizzazione e ventilazione meccanica",
      "Impianto elettrico e domotica",
      "Impianto idrico e sanitario",
      "Manutenzione, libretto e controlli obbligatori"
    ]
  }
];

const DOPO: Sezione[] = [
  {
    titolo: "Come valutiamo una proposta",
    testo: [
      "Guardiamo tre cose: se risponde a una domanda reale di chi abita la casa, se i dati si possono controllare e se chi scrive ha titolo per parlarne. Se il tema ci interessa ti rispondiamo via email con le indicazioni per la stesura."
    ]
  },
  {
    titolo: "Le regole, in breve",
    elenco: [
      "Il testo dev’essere tuo e non ancora pubblicato altrove.",
      "Norme, rendimenti e prezzi vanno accompagnati dalla fonte.",
      "Se vendi o installi il prodotto di cui parli, lo diciamo ai lettori.",
      "La redazione può chiedere correzioni o decidere di non pubblicare.",
      "Nome, qualifica e profilo compaiono in fondo all’articolo.",
      "Eventuali compensi si concordano prima, caso per caso."
    ]
  }
];

function Sezioni({ voci }: { voci: Sezione[] }) {
  return voci.map(({ titolo, testo, elenco, passaggi }) => {
    const Elenco = passaggi ? "ol" : "ul";
    return (
      <section key={titolo}>
        <h2 className="font-head font-bold">{titolo}</h2>
        {testo?.map((t) => <p key={t}>{t}</p>)}
        {elenco && <Elenco>{elenco.map((v) => <li key={v}>{v}</li>)}</Elenco>}
      </section>
    );
  });
}

export default function PaginaAutore() {
  return (
    <div className="da" style={{ "--ma-colore": "#9c1b2e" } as CSSProperties}>
      <p className="da-intro">{INTRO}</p>
      <a className="da-salta" href="#candidatura">Vai al modulo</a>
      <Sezioni voci={PRIMA} />
      <h2 className="font-head font-bold">Invia la candidatura</h2>
      <ModuloAutore
        formId="bdcddb09-362c-46a3-89c6-fe779b734c18"
        argomenti={["Riscaldamento e pompe di calore","Climatizzazione e ventilazione","Impianto elettrico e domotica","Impianto idrico","Manutenzione e controlli"]}
        esempio="Es. Pompa di calore con i vecchi termosifoni: quando funziona davvero e quali temperature di mandata misurare prima."
        privacyHref="/privacy"
        colore="#9c1b2e"
      />
      <Sezioni voci={DOPO} />
    </div>
  );
}
