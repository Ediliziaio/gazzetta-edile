// Author registry — powers E-E-A-T bylines and Person/Author schema.

export interface Author {
  id: string;
  name: string;
  role: string;
  bio: string;
  sameAs: string[];
}

export const AUTHORS: Record<string, Author> = {
  redazione: {
    id: "redazione",
    name: "Redazione Gazzetta Edile",
    role: "Redazione",
    bio: "Redazione di Gazzetta Edile. Pubblica guide sugli impianti della casa (pompe di calore, caldaie, climatizzazione, riscaldamento), con fonti e riferimenti indicati nei contenuti.",
    sameAs: [],
  },
  "armando-rossi": {
    id: "armando-rossi",
    name: "Avv. Armando Rossi",
    role: "Appalti privati e difetti costruttivi",
    bio: "Gli articoli di Armando Rossi per Gazzetta Edile affrontano il rapporto fra lavori concordati, documenti di cantiere e difetti riscontrati dopo la consegna.",
    sameAs: [],
  },
};

export function getAuthor(id: string): Author {
  return AUTHORS[id] ?? AUTHORS.redazione;
}
