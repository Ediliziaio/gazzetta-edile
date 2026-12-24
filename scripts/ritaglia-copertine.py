#!/usr/bin/env python3
"""Dalle copertine col titolo stampato dentro ricava la sola parte fotografica.

Le copertine originali restano dove sono (dati strutturati, condivisioni): i ritagli servono
solo a mostrare una foto vera in pagina. «elenco» dice se la foto parla davvero dell'articolo:
la stessa immagine era stata usata per più pezzi, e in un elenco esce una volta sola.
Uso: python3 scripts/ritaglia-copertine.py   → public/ritagli/*.webp, content/ritagli.json
"""
import json, pathlib
from PIL import Image

RADICE = pathlib.Path(__file__).resolve().parent.parent
# nome del ritaglio: (copertina di partenza, riquadro in centesimi, articoli che lo usano in elenco, solo in pagina)
RITAGLI = {
    "incentivi": ("covers/superbonus-incentivi-2026.png", (52, 0, 100, 100),
                  ["superbonus-incentivi-2026"], ["bonus-ristrutturazioni-2026", "conto-termico-2026", "ecobonus-2026-come-funziona"]),
    "ristrutturare": ("covers/ristrutturare-casa-costi-2026.png", (0, 0, 49.5, 100),
                      ["ristrutturare-casa-costi-2026"], ["calcestruzzo-tipi-caratteristiche", "impianto-elettrico-casa", "impianto-idraulico-casa", "rifare-il-tetto-costi", "sicurezza-cantiere-psc-pos"]),
    "pompa-di-calore": ("covers/pompe-di-calore-guida.png", (0, 0, 50, 100),
                        ["caldaia-o-pompa-di-calore"], ["pompe-di-calore-guida", "classe-energetica-ape", "vmc-ventilazione-meccanica"]),
    "cappotto-difettoso": ("covers/cappotto-termico-difettoso.jpg", (55, 0, 100, 100), ["cappotto-termico-difettoso"], []),
    "cappotto": ("covers/cappotto-termico-guida.png", (48, 0, 96, 54), ["cappotto-termico-guida"], ["isolanti-termici-a-confronto", "materiali-da-costruzione-guida"]),
    "serramenti": ("covers/serramenti-infissi-come-scegliere.png", (67, 0, 100, 100),
                   ["serramenti-infissi-come-scegliere"], ["finestre-pvc-prezzi", "porte-blindate-come-scegliere", "tapparelle-persiane-oscuranti"]),
    "fotovoltaico-tetto": ("covers/fotovoltaico-con-accumulo.png", (55.5, 0, 100, 100), ["fotovoltaico-con-accumulo"], []),
    "fotovoltaico-posa": ("covers/impianto-fotovoltaico-costi.png", (0, 0, 50, 100), ["impianto-fotovoltaico-costi"], []),
    "rivendita": ("covers/vendere-alle-imprese-edili-rivendite.jpg", (47, 0, 100, 100), ["vendere-alle-imprese-edili-rivendite"], []),
    "statale-106": ("editorial-assets/anas-calabria-28-miliardi-ss-106.webp", (60.5, 0, 100, 94), ["anas-calabria-28-miliardi-ss-106"], []),
    "campi-flegrei": ("editorial-assets/dl-205-2026-campi-flegrei-piano-straordinario.webp", (56.5, 0, 100, 94), ["dl-205-2026-campi-flegrei-piano-straordinario"], []),
    "grandi-cantieri": ("editorial-assets/grandi-cantieri-2026-genova-perugia-ancona.webp", (54.2, 0, 100, 94), ["grandi-cantieri-2026-genova-perugia-ancona"], []),
    "pedemontana": ("editorial-assets/pedemontana-marche-castelraimondo-terzo-stralcio.webp", (52, 0, 100, 94), ["pedemontana-marche-castelraimondo-terzo-stralcio"], []),
}

ALT = {
    "incentivi": "Fogli bianchi, calcolatrice e un modellino di casa su un tavolo di legno",
    "ristrutturare": "Due persone leggono un progetto in una stanza con i mattoni a vista",
    "pompa-di-calore": "Unità esterna di una pompa di calore davanti a un muro in pietra",
    "cappotto-difettoso": "Spigolo di una facciata con il rivestimento del cappotto rotto e la rete scoperta",
    "cappotto": "Un operaio applica un pannello isolante sulla facciata di una casa",
    "serramenti": "Grande vetrata scorrevole affacciata su un giardino",
    "fotovoltaico-tetto": "Pannelli fotovoltaici sul tetto di una casa con terrazza",
    "fotovoltaico-posa": "Un installatore monta un pannello fotovoltaico su un tetto di tegole",
    "rivendita": "Due uomini esaminano un campione di materiale in una rivendita edile",
    "statale-106": "Illustrazione: un viadotto fra le colline e il mare",
    "campi-flegrei": "Illustrazione: palazzi davanti ai rilievi e una traccia ondulata nel sottosuolo",
    "grandi-cantieri": "Illustrazione: una carreggiata a quattro corsie e, sotto, i binari",
    "pedemontana": "Illustrazione: un viadotto ad archi davanti alle montagne",
}

def copertina(nome):
    for e in ("covers/%s.png", "covers/%s.jpg", "editorial-assets/%s.webp"):
        if (RADICE / "public" / (e % nome)).exists():
            return "/" + e % nome
    raise SystemExit(f"copertina non trovata: {nome}")

uscita = {}
(RADICE / "public/ritagli").mkdir(exist_ok=True)
for nome, (da, (x0, y0, x1, y1), elenco, pagina) in RITAGLI.items():
    im = Image.open(RADICE / "public" / da).convert("RGB")
    w, h = im.size
    im = im.crop((round(w * x0 / 100), round(h * y0 / 100), round(w * x1 / 100), round(h * y1 / 100)))
    im.save(RADICE / f"public/ritagli/{nome}.webp", quality=84, method=6)
    for a in elenco + pagina:
        uscita[copertina(a)] = {"src": f"/ritagli/{nome}.webp", "alt": ALT[nome], "w": im.width, "h": im.height, "elenco": a in elenco}
(RADICE / "content/ritagli.json").write_text(json.dumps(dict(sorted(uscita.items())), indent=2, ensure_ascii=False) + "\n")
print(len(RITAGLI), "ritagli per", len(uscita), "copertine")
