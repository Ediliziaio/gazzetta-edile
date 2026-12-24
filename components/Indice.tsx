"use client";

import { useEffect, useState } from "react";
import type { TocItem } from "@/lib/content";

/** Indice dell'articolo: al computer segue la lettura, sul telefono si apre con un tocco. */
export function Indice({ items }: { items: TocItem[] }) {
  const [qui, setQui] = useState("");
  const [aperto, setAperto] = useState(false);

  useEffect(() => {
    const titoli = items
      .map((i) => document.getElementById(i.id))
      .filter((e): e is HTMLElement => Boolean(e));
    if (!titoli.length) return;
    let attesa = 0;
    const guarda = () => {
      attesa = 0;
      let ultimo = "";
      for (const t of titoli) if (t.getBoundingClientRect().top < 140) ultimo = t.id;
      setQui(ultimo);
    };
    const scorri = () => {
      attesa ||= requestAnimationFrame(guarda);
    };
    guarda();
    window.addEventListener("scroll", scorri, { passive: true });
    return () => {
      window.removeEventListener("scroll", scorri);
      cancelAnimationFrame(attesa);
    };
  }, [items]);

  if (items.length < 3) return null;
  return (
    <nav aria-label="Indice dei contenuti" className={aperto ? "indice aperto" : "indice"}>
      <p className="indice-nome">In questo articolo</p>
      <button type="button" aria-expanded={aperto} aria-controls="indice-voci" onClick={() => setAperto((v) => !v)}>
        In questo articolo
      </button>
      <ol id="indice-voci">
        {items.map((it) => (
          <li key={it.id} className={it.level === 3 ? "sotto" : undefined}>
            <a href={`#${it.id}`} aria-current={qui === it.id ? "true" : undefined} onClick={() => setAperto(false)}>
              {it.text}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
