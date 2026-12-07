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
    role: "Avvocato massimo esperto in Edilizia Legale",
    bio: "Avvocato massimo esperto in Edilizia Legale, si occupa di diritto dell’edilizia e degli appalti privati. Assiste imprese di costruzioni, artigiani e committenti in materia di contratti d’appalto, recupero crediti, difetti costruttivi e contenzioso di cantiere. Scrive su edilizialegale.it.",
    sameAs: [],
  },
};

export function getAuthor(id: string): Author {
  return AUTHORS[id] ?? AUTHORS.redazione;
}
