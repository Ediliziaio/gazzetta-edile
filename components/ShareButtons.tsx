"use client";

import { absoluteUrl } from "@/lib/site";

export function ShareButtons({ path, title }: { path: string; title: string }) {
  const url = absoluteUrl(path);
  const items = [
    { label: "WhatsApp", href: `https://wa.me/?text=${encodeURIComponent(`${title} ${url}`)}` },
    { label: "Facebook", href: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}` },
    { label: "LinkedIn", href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}` },
    { label: "X", href: `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}` },
  ];
  return (
    <p className="condividi">
      <span>Condividi</span>
      {items.map((s) => (
        <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer">
          {s.label}
        </a>
      ))}
    </p>
  );
}
