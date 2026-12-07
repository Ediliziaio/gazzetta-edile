// Central site configuration — single source of truth for SEO/schema/branding.

export const SITE = {
  name: "Gazzetta Edile",
  legalName: "Domus Group S.r.l.",
  tagline: "Impianti della casa",
  description:
    "Pompe di calore, caldaie, climatizzatori e riscaldamento: come funzionano, quanto costano, come sceglierli e mantenerli. Per privati, installatori e tecnici.",
  locale: "it_IT",
  lang: "it",
  // Dominio di produzione (override via env per i preview).
  url:
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
    "https://www.gazzettaedile.it",
  publisher: "Redazione Gazzetta Edile",
  email: "redazione@gazzettaedile.it",
  // Placeholder social — da confermare
  sameAs: [] as string[],
} as const;

/**
 * Form del CRM di Edilizia in Cloud che riceve i contatti del sito.
 * Tutti i moduli (contatti, newsletter, pubblicità) scrivono qui e si
 * distinguono per il campo `tipo`. Unico punto da cambiare se il form viene
 * sostituito nel CRM.
 */
export const EIC_FORM_ID = "45335f5b-1cb5-4a4a-91df-f6b42e0c45d9";

export const baseUrl = SITE.url;

export function absoluteUrl(path = "/"): string {
  const clean = path.startsWith("/") ? path : `/${path}`;
  return `${baseUrl}${clean === "/" ? "" : clean}`;
}
