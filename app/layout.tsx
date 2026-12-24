import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { Analytics } from "@/components/Analytics";
import { CookieBanner } from "@/components/CookieBanner";
import { SalvaCampagna } from "@/components/SalvaCampagna";
import { SITE, baseUrl, absoluteUrl } from "@/lib/site";

// Titoli e testata: Fraunces, con l'asse ottico che segue il corpo del carattere.
const display = localFont({
  src: "./fonts/Fraunces-latin-opsz.woff2",
  weight: "100 900",
  variable: "--font-fraunces",
  display: "swap",
  adjustFontFallback: "Times New Roman",
});

// Testo e servizio: Libre Franklin, il grottesco da quotidiano.
const sans = localFont({
  src: "./fonts/LibreFranklin-latin.woff2",
  weight: "100 900",
  variable: "--font-franklin",
  display: "swap",
  preload: false,
  adjustFontFallback: "Arial",
});

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: `${SITE.name} — ${SITE.tagline}`,
    template: `%s · ${SITE.name}`,
  },
  description: SITE.description,
  applicationName: SITE.name,
  alternates: {
    canonical: "/",
    types: { "application/rss+xml": "/feed.xml" },
  },
  openGraph: {
    type: "website",
    locale: SITE.locale,
    siteName: SITE.name,
    title: `${SITE.name} — ${SITE.tagline}`,
    description: SITE.description,
    url: baseUrl,
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE.name} — ${SITE.tagline}`,
    description: SITE.description,
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const orgSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": absoluteUrl("/#organization"),
    name: SITE.name,
    url: baseUrl,
    description: SITE.description,
    // Il logo del publisher è richiesto da Google per i rich result degli articoli.
    logo: {
      "@type": "ImageObject",
      url: absoluteUrl("/logo.png"),
      width: 1923,
      height: 503,
    },
    foundingDate: "2026",
    knowsAbout: [
      "impianti della casa",
      "pompe di calore",
      "caldaie",
      "climatizzazione",
      "riscaldamento",
      "acqua calda sanitaria",
      "incentivi per gli impianti",
    ],
    sameAs: SITE.sameAs,
  };
  const siteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": absoluteUrl("/#website"),
    name: SITE.name,
    url: baseUrl,
    inLanguage: "it-IT",
    publisher: { "@id": absoluteUrl("/#organization") },
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: absoluteUrl("/cerca?q={search_term_string}"),
      },
      "query-input": "required name=search_term_string",
    },
  };

  return (
    <html lang="it" className={`${display.variable} ${sans.variable}`}>
      <body>
        <Analytics />
        {/* Parametri di campagna (UTM, gclid, fbclid) salvati per i form */}
        <SalvaCampagna />
        <JsonLd data={[orgSchema, siteSchema]} />
        <a
          href="#main"
          className="salta"
        >
          Vai al contenuto
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <CookieBanner />
      </body>
    </html>
  );
}
