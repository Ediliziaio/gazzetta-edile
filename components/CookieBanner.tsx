"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  CONSENT_EVENT,
  readConsent,
  writeConsent,
  type ConsentChoice,
} from "@/lib/consent";

import { SITE_ANALYTICS_CONFIG } from "@/lib/analytics-config";
export const REOPEN_EVENT = "ge:consent-reopen";

/**
 * Banner di consenso cookie. È una barra in basso (non un interstiziale che
 * copre il contenuto: Google penalizza gli interstiziali invasivi su mobile).
 * Compare solo se la misurazione è configurata e non c'è già una scelta salvata.
 */
export function CookieBanner() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!SITE_ANALYTICS_CONFIG.enabled) return;
    if (!readConsent()) setOpen(true);
    const reopen = () => setOpen(true);
    window.addEventListener(REOPEN_EVENT, reopen);
    return () => window.removeEventListener(REOPEN_EVENT, reopen);
  }, []);

  if (!open) return null;

  const choose = (choice: ConsentChoice) => {
    writeConsent(choice);
    setOpen(false);
  };

  return (
    <div
      role="dialog"
      aria-label="Preferenze cookie"
      className="avviso"
    >
      <div className="pagina avviso-riga">
        <p>
          Usiamo cookie tecnici necessari al funzionamento del sito e, solo con il tuo consenso,
          cookie di statistica e marketing per capire come viene letta la testata. Puoi accettare
          o proseguire con i soli cookie necessari. Dettagli nella{" "}
          <Link href="/cookie-policy">cookie policy</Link>
          .
        </p>
        <div className="avviso-tasti">
          <button onClick={() => choose("denied")} className="tasto tasto-vuoto">
            Solo necessari
          </button>
          <button onClick={() => choose("granted")} className="tasto">
            Accetta
          </button>
        </div>
      </div>
    </div>
  );
}

/** Link per riaprire le preferenze (footer). */
export function CookiePreferencesLink({ className = "" }: { className?: string }) {
  if (!SITE_ANALYTICS_CONFIG.enabled) return null;
  return (
    <button
      onClick={() => window.dispatchEvent(new Event(REOPEN_EVENT))}
      className={className}
    >
      Preferenze cookie
    </button>
  );
}
