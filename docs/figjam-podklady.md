# Podklady pre FigJam (3. odovzdávka) – na vloženie do dosky

## Sekcia „3. odovzdávka – Implementovaný prototyp“
- Odkaz na repozitár: [DOPLNIŤ]
- Odkaz na video (YouTube, Unlisted): [DOPLNIŤ]
- Snímky obrazoviek: pretiahnite súbory z `docs/screens/` (01 → 09) vedľa papierového prototypu.

## Tabuľka zmien po 1. testovaní → implementácia
| # | Zistenie | Zmena v prototype | Stav |
|---|----------|-------------------|------|
| 3 | Používateľ nevie, čo robiť pri „zasekntí“ | Tlačidlo „Na hlavnú“, vždy dostupné „Späť“, „Vrátiť pôvodnú cestu“ | hotovo |
| 4 | Neistota pri meškaní | Obrazovka „Vieme / Nevieme“, obnovenie stavu, upozornenie | hotovo |
| 7 | Cudzinci nerozumejú | Prepínač SK/EN | hotovo |

## Nepovinné podklady
- Papierový prototyp: video odkazy (ponechať)
- Figma Design: https://www.figma.com/design/SvoaIkbj7WElFUohUcW3Oi/Untitled
- 2. testovanie: plán v `docs/testovanie-2.md` (výsledky doplniť po reálnom teste)

## Karta: Zistenia z 2. testovania implementovaného prototypu → zmeny (text na vloženie)

Testeri našli 6 závažných a 8 drobných chýb · všetky opravené · overené automatickým testom `tests/fixes.py`.
Zdroj rozhodnutia: 2. používateľské testovanie · Stav overenia: automatický test, s ľuďmi po opravách zatiaľ neoverené.

1. (závažná) Zrušený spoj Košice → Žilina: 3 alternatívy na dnes, ale „Čo mi patrí“ ponúkalo nocľah → práva: iné spojenie bez doplatku alebo vrátenie ceny; nocľah len pri poslednom spoji.
2. (závažná) „Posledný spoj dnes“ ukazoval práva pre opačný smer, karta prázdna → vlastné práva (nocľah, ranná preprava, vrátenie); karta s R 521, časom a „Zrušený“.
3. (závažná) Systémové „Späť“ zatvorilo aplikáciu → obrazovky v histórii prehliadača.
4. (závažná) Nárok pri neznámom meškaní a viackrát na tú istú cestu → nárok len s právom a raz na cestu.
5. (závažná) Po výbere novej cesty sa nedalo podať nárok za zrušený spoj → „Čo mi patrí?“ aj na karte novej cesty.
6. (závažná) Ponúkal sa vlak, ktorý už odišiel → pevný ukážkový čas 14:50.
7.–14. (drobné) duplicitná položka práv; „pred 0 s“ → „práve teraz“; opakovanie „Mešká ? min“ pre čítačku; jednotný popis autobusu; porovnanie s meškajúcim vlakom; „Pripomenieme vám odchod“; prepínač SK/EN 44 px; favicon.

Nevyriešené: opakované testovanie s ľuďmi po opravách; ukážkový čas je len obchádzka.
