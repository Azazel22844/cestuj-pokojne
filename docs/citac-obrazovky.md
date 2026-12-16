# Test s čítačkou obrazovky (VoiceOver / NVDA)

> **Stav: pripravené, zatiaľ nevykonané.** Stĺpec „Očakávané“ je odvodený z kódu a zo stromu prístupnosti
> (automaticky, Playwright `aria_snapshot`). Stĺpec „Skutočnosť“ sa vypĺňa až po reálnom teste s čítačkou.
> Automatický audit (axe-core) prechádza bez porušení vo svetlej aj tmavej téme, ale nenahrádza tento test.

## Zapnutie čítačky

| Zariadenie | Zapnúť / vypnúť | Pohyb | Aktivovať |
|---|---|---|---|
| **iPhone – VoiceOver** | Nastavenia → Prístupnosť → VoiceOver (alebo 3× bočné tlačidlo, ak je nastavená skratka) | potiahnuť prstom doprava / doľava | dvojité ťuknutie |
| **Mac – VoiceOver** | Cmd + F5 | Ctrl + Option + → / ← | Ctrl + Option + medzerník |
| **Windows – NVDA** (zadarmo, nvaccess.org) | Ctrl + Alt + N / Insert + Q | Tab (ovládacie prvky), ↓ (čítanie), H (nadpisy) | Enter / medzerník |

Pred testom: otvorte https://ubiquitous-fairy-db5049.netlify.app, stlačte „Obnoviť demo údaje“.
Na iPhone zapnite VoiceOver až po otvorení stránky. Jazyk čítačky nastavte na slovenčinu (stránka má `lang="sk"`).

## Scenár: meškajúci spoj → nárok (iba čítačkou, bez pozerania na obrazovku)

| # | Krok | Očakávané (z kódu) | Skutočnosť | Problém? |
|---|---|---|---|---|
| 1 | Načítanie úvodu | Nadpis 1 „Moja cesta“; zoznam so 4 položkami | | |
| 2 | Prejsť zoznam ciest | Tlačidlá, napr. „Poprad 17:40 → Košice 19:05, Odhad meškania neznámy, Mešká“ | | Ako sa prečíta šípka „→“? |
| 3 | Otvoriť meškajúci spoj | Fokus sa presunie na nadpis 1 „Spoj mešká“ | | |
| 4 | Prečítať kartu | Nadpis 2 „Mešká, počet minút zatiaľ nie je známy“; „Vieme: …“, „Nevieme: …“ | | |
| 5 | „Čakať a upozorniť ma“ | Tlačidlo sa zmení na „Upozornenie zapnuté – vypnúť“, stav **stlačené**; čítačka oznámi „Upozornenie zapnuté. Ozveme sa pri zmene.“ | | |
| 6 | „Obnoviť stav“ 3× | Oznámenie „Odhad meškania bol aktualizovaný.“; nadpis 2 „Mešká 130 min“ | | |
| 7 | „Čo mi patrí?“ | Nadpis 1 „Čo mi patrí“; „Váš nárok teraz: Odškodné 50 % z ceny lístka“ | | |
| 8 | „Uložiť doklady a pripraviť nárok“ | Nadpis 1 „Moje práva a doklady“; skupina zaškrtávacích políčok s popismi | | |
| 9 | Zaškrtnúť „Bločky za výdavky“, „Pripraviť nárok“ | Nadpis 1 „Nárok je pripravený“; oznámenie „Nárok je pripravený.“; číslo NK-2026-0001 | | |
| 10 | „Späť“ / „Na hlavnú“ | Vráti sa na úvod, fokus na nadpis | | |
| 11 | Prepínače v hlavičke | „Tmavý režim, prepínač, nestlačené“; skupina „Jazyk“: „SK, stlačené“, „EN“ | | |

**Zapíšte aj:** čas celého scenára, či ste sa niekde stratili (nevedeli ste, kde ste), čo bolo prečítané zbytočne
alebo zle (napr. emoji, šípky, skratky „min“, „NK“).

## Známe miesta na overenie

- Šípka „→“ v trase sa môže čítať ako „šípka vpravo“. Ak to ruší, nahradiť pre čítačky slovom „do“.
- Oznámenie v štýle iPhonu (po uložení cesty) je v oblasti `role="status"` – overiť, že sa prečíta raz a nie dvakrát.
- Výsledok zapíšte do README → Reflexia (namiesto „prístupnosť som overil len automaticky“).
