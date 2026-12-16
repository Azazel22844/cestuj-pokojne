# Cestuj pokojne – implementovaný prototyp

Webový prototyp (HTML, CSS, React + Vite) s malým Express backendom pre cestujúceho vo vlaku, ktorému sa spoj zruší alebo mešká. Používateľ vidí, čo sa deje, nájde náhradnú cestu, uvidí odhad meškania a zistí, na čo má nárok; nárok si vie pripraviť aj stiahnuť. Dáta sú simulované (nie reálny cestovný poriadok); backend je voliteľný – bez neho aplikácia beží offline s lokálnymi dátami.

## Inštalácia a spustenie

Požiadavky: Node.js 18 alebo novší.

```bash
git clone https://github.com/Azazel22844/cestuj-pokojne.git
cd cestuj-pokojne
npm install

npm run dev:all    # vývoj: backend (http://localhost:3001) + frontend (http://localhost:5173)
npm start          # produkcia: zostaví frontend a pustí server na http://localhost:3001
npm run dev        # iba frontend (offline režim, bez backendu)
```

Stav (uložené cesty, upozornenia, nároky) sa pri spustenom backende ukladá do `server/data/state.json` (súbor sa nenahráva do Gitu). Tlačidlo „Obnoviť demo údaje“ na úvodnej obrazovke vráti všetko do pôvodného stavu.

## Videoprezentácia

Odkaz (YouTube, Unlisted, max. 3 min): **https://youtu.be/BTlOlibWXT0**

## Scenáre a funkcie

- **Hlavný scenár A – zrušený spoj:** Moja cesta → Spoj zrušený → Alternatívy → Potvrdiť cestu → Moja cesta s novou cestou.
- **Problémový scenár B – meškajúci spoj s neznámym oneskorením:** Moja cesta → Spoj mešká → „Čakať a upozorniť ma“, „Hľadať iné spojenie“ (alternatívy pre meškajúci spoj → Potvrdiť cestu) alebo „Čo mi patrí?“ → Doklady → Pripraviť nárok → Nárok je pripravený.
- **Odhad meškania:** „Obnoviť stav“ simuluje spresňovanie odhadu (neznáme → 25 → 70 → 130 min). Od odhadu závisí nárok: do 59 min žiadne odškodné, 60–119 min 25 %, od 120 min 50 %.
- **Posledný spoj dnes:** zrušený spoj R 521 Žilina → Košice bez ďalšej alternatívy; ponúka upozornenie a vlastné práva (nocľah, náhradná preprava ráno, vrátenie ceny lístka).
- **Nárok:** dá sa pripraviť len vtedy, keď naň cestujúci má právo, a len raz na jednu cestu. Po „Pripraviť nárok“ vznikne nárok s číslom (NK-rok-číslo), súhrnom a pripojenými dokladmi; dá sa stiahnuť ako textový súbor a nájsť v zozname „Moje nároky“.
- **Dátum a ukážkový čas:** dátum na úvode a „Zajtra“ sú skutočné; čas je pre ukážku pevne nastavený na 14:50, aby ponúkané spoje ešte neodišli. „Aktualizované práve teraz / pred …“ sa obnovuje priebežne.
- **Oznámenie ako na iPhone:** po potvrdení novej cesty sa zhora zobrazí banner (názov aplikácie, „teraz“, nadpis a text s odchodom a príchodom); zmizne sám po 6 s, zavrie sa kliknutím alebo klávesom Esc.
- **Perzistencia:** uložené cesty, upozornenia, odhad meškania a nároky prežijú obnovenie stránky (backend).
- **Offline režim (neštandardný stav):** ak server nie je dostupný, zobrazí sa upozornenie a aplikácia pokračuje lokálne rovnakou logikou.
- Z každej obrazovky sa dá vrátiť tlačidlom „Späť“; „Na hlavnú“ je tam, kde by sa používateľ mohol zaseknúť.

## Backend (voliteľný, simulovaný)

Express server (`server/`) s úložiskom v JSON súbore. Zdieľa s frontendom čistú logiku a dáta (`shared/data.js`), takže výpočet nároku je rovnaký online aj offline.

| Metóda a cesta | Účel |
|---|---|
| `GET /api/state` | celý stav aplikácie |
| `PUT /api/saved-trips` | uloženie novej cesty (nahradí pôvodnú) |
| `PUT /api/alerts/:key` | zapnutie / vypnutie upozornenia (`delayed`, `last`) |
| `POST /api/delay/refresh` | simulované spresnenie odhadu meškania |
| `POST /api/claims` | vytvorenie nároku (`kind`, `documents`) |
| `POST /api/reset` | obnovenie demo údajov |
| `GET /api/health` | kontrola dostupnosti |

## Štruktúra kódu

```
server/              Express API + súborové úložisko
shared/data.js       dáta a čistá logika (nárok podľa meškania) – frontend aj backend
src/
  App.jsx            navigácia (zásobník obrazoviek), toasty
  api.js             vrstva nad REST API
  state/             hook useAppState (backend + offline fallback)
  components/        Button, Badge, Card, Toast, Screen, Header, LangSwitch, ThemeToggle, Notification, OfflineBanner
  theme/             useTheme – svetlá / tmavá téma
  screens/           jedna komponenta na obrazovku
  styles/            tokeny dizajnového systému (SDS Light) a základné štýly
tests/               e2e.py (online aj offline), a11y.py (axe-core)
docs/                dokumentácia komponentov, snímky, obrázky pre FigJam, protokoly testovania
```

Testy (voliteľné, Python + Playwright): `pip install playwright && playwright install chromium`, spustiť `npm start`, potom `python3 tests/e2e.py http://localhost:3001 online`, `python3 tests/e2e.py http://localhost:3001 offline` a `python3 tests/a11y.py http://localhost:3001`.

## Dizajnový systém, responzivita a prístupnosť

- Tokeny (`src/styles/tokens.css`) vychádzajú zo Simple Design System, téma Light (neutral / primary / secondary a stavové farby); komponenty používajú len ich premenné. Vizuál je zámerne minimalistický: písmo Inter, veľa bieleho priestoru, jemné karty, jeden výrazný primárny prvok na obrazovku.
- Mobil first: na telefóne (< 720 px) jeden stĺpec na celú šírku, akcie prilepené dole. Tablet (720–1023 px): širšia karta (max. 680 px), väčšie písmo a odsadenie, akčné tlačidlá vedľa seba. Tablet na šírku a desktop (≥ 1024 px): karta max. 920 px, zoznamy (cesty, alternatívy, práva, nároky) v dvoch stĺpcoch. Overené na 320, 390, 768, 820, 1024, 1180 a 1440 px bez vodorovného posúvania.
- Svetlá a tmavá téma (SDS Light / SDS Dark): rovnaké tokeny s inými hodnotami v `src/styles/tokens.css`. Predvolene podľa systému (`prefers-color-scheme`), prepínač s ikonou mesiaca/slnka vedľa prepínača jazyka; voľba sa pamätá. Audit axe-core prechádza v oboch témach.
- Sémantické HTML, správa fokusu po zmene obrazovky, `role="status"` pre oznámenia, `aria-pressed` pre prepínač upozornenia, ciele min. 44 px, viditeľný fokus, `prefers-reduced-motion`. Automatický audit axe-core (WCAG 2.1 A/AA + best-practice) nenašiel na žiadnej zo 17 kontrolovaných obrazoviek (SK aj EN) porušenie.

## Jazyky (SK / EN) a testovanie

- Prepínač jazyka je vpravo hore; texty sú v slovníkoch `src/i18n/sk.js` a `src/i18n/en.js`, dáta v `shared/` sú nezávislé od jazyka. Predvolený jazyk je slovenčina, voľba sa pamätá.
- „Vrátiť pôvodnú cestu“ – na karte uloženej cesty (úvodná obrazovka); vráti pôvodný spoj.
- Statická verzia pre testerov (bez servera): `npm run build:static`, postup v [docs/pre-testerov.md](docs/pre-testerov.md). Testy: `python3 tests/i18n.py <url>`, `python3 tests/toast_lang.py <url>`, `python3 tests/theme.py <url>`, `python3 tests/fixes.py <url> [api]`, `python3 tests/a11y.py <url> dark`.

## Reflexia

**Najdôležitejšie zmeny oproti digitálnemu prototypu**
- Každá alternatíva vedie na vlastný výsledok (v digitálnom prototype sa po výbere vždy zobrazil ten istý spoj).
- „Hľadať iné spojenie“ pri meškaní vedie na alternatívy pre meškajúci spoj, nie pre zrušený.
- Potvrdenie výberu („Potvrdiť cestu“) je v oboch scenároch rovnaké.
- Posledný spoj dňa už nie je slepá ulička (upozornenie, práva, „Na hlavnú“); zapnuté upozornenie je trvalo viditeľné.
- Jednotné tlačidlo „Späť“ vľavo, žiadny nadpis aplikácie na obrazovkách; po dokončení cesty sa používateľ vráti na úvod.
- Nové oproti digitálnemu prototypu: odhad meškania a nárok podľa neho, záverečná obrazovka s číslom nároku, história a export nárokov, perzistencia a offline režim.

**Ktoré moje rozhodnutie sa ukázalo ako nesprávne:** Digitálny prototyp vo Figme som pôvodne postavil tak, že obrazovka „Čo mi patrí?“ bola spoločná pre zrušený aj meškajúci spoj a potvrdenie cesty malo napevno jeden spoj, takže každá alternatíva viedla na ten istý výsledok. Pri prechode celého scenára v režime prezentácie sa ukázalo, že používateľ pri meškaní videl informácie o zrušenom spoji a po výbere inej alternatívy dostal rovnaký výsledok ako pri prvej. Rozhodnutie „spoločná obrazovka je jednoduchšia na údržbu“ som urobil z pohľadu tvorcu, nie používateľa: ušetrilo pár obrazoviek, ale rozbilo dôveryhodnosť celého toku. Opravil som to samostatnými obrazovkami (04e–04g, 01e–01h, 06b) a v kóde samostatnými právami pre meškanie. Druhá chyba bola procesná: tabuľku zmien som najprv označil „hotovo“ skôr, než som zmeny skutočne overil v prototype, a až kontrola ma prinútila prepísať ju na reálny stav.

Ďalšie nesprávne rozhodnutie odhalilo až druhé používateľské testovanie implementovaného prototypu – testeri našli 6 závažných a 8 drobných chýb: práva som písal ako statické texty pre „zrušený spoj“ všeobecne, nezávisle od toho, či dnes ešte idú alternatívy. Aplikácia si tak sama protirečila (ponúkla tri spojenia a zároveň nocľah, lebo „dnes už nič nejde“) a nárok sa dal vytvoriť aj bez práva naň. Teraz sa nárok počíta z jednej funkcie podľa situácie (alternatívy, posledný spoj, odhad meškania, zvolené náhradné spojenie). Podobne som navigáciu robil len vnútri aplikácie, takže systémové „Späť“ na telefóne aplikáciu zatvorilo – pre mobilnú aplikáciu zásadná chyba, ktorú automatické testy neodhalili, lebo klikali len na tlačidlo „Späť“ v aplikácii.

**Ktorý problém zostal nevyriešený:**
- Digitálny prototyp vo Figme si nepamätá, ktorú cestu používateľ vybral: po „Pripraviť nárok“ sa na úvode zobrazia pôvodné cesty. Figma bez premenných túto pamäť nemá, v kóde to funguje (stav sa ukladá).
- Stav „Mešká ? min“ stále nevie používateľovi povedať, ako dlho meškanie potrvá. Odhady a nároky pracujú s vymyslenými štádiami (0/25/70/130 min), nie s reálnymi dátami; backend je len simulácia (JSON súbor, bez autentifikácie).
- Opravy chýb z druhého testovania som overil len automatickými testami (`tests/fixes.py`); opakované testovanie s ľuďmi po opravách som zatiaľ nespravil, takže neviem, či sú nové texty práv a ukážkový čas pre ľudí zrozumiteľné. Prístupnosť som overil len automaticky (axe-core, 0 porušení na 19 obrazovkách v SK aj EN, svetlá aj tmavá téma), nie čítačkou obrazovky; testy v prehliadačoch Firefox a Safari som nerobil.
- Pevný ukážkový čas 14:50 je len obchádzka: skutočná aplikácia by potrebovala živé dáta a skrývať spoje, ktoré už odišli.
- Prototyp som nevytvoril postupom zo zadania (Figma Make → export → úpravy kódu); kód vznikol priamo podľa Figma prototypu s pomocou AI. Vďaka tomu mám plnú kontrolu nad štruktúrou, ale neviem posúdiť, aký by bol výsledok pri exporte z Figma Make.

**Čo by som testoval alebo zmenil v ďalšej iterácii:**
1. Test zrozumiteľnosti stavu s neznámym meškaním: čo používateľ očakáva a kedy sa rozhodne zmeniť spoj.
2. Tretie kolo testovania po opravách podľa `docs/testovanie-2.md`: či testeri rozumejú rozdielu medzi „iné spojenie / vrátenie ceny“ a „nocľah“, a či systémové Späť robí to, čo čakajú.
3. Test s čítačkou obrazovky (VoiceOver/NVDA) podľa `docs/citac-obrazovky.md` a v prehliadačoch Firefox/Safari.
4. Pomenovanie pojmov „Vieme / Nevieme“ a „Nárok“ – overiť, či im cestujúci rozumejú bez vysvetlenia.
5. Napojenie na reálne dáta a upozornenia (zatiaľ len simulácia).

## Deklarácia použitia generatívnej AI

- **Použitie AI:** Áno
- **Nástroje:** Claude (Anthropic). Figma Make som nepoužil; kód prototypu bol napísaný priamo podľa digitálneho prototypu vo Figme.
- **Účely:** Úprava digitálneho prototypu vo Figme na základe zistení z testovania; napísanie zdrojového kódu prototypu (React komponenty, CSS), simulovaného backendu (Express) a simulovaných dát, automatických testov (Playwright, axe-core), vizuálneho návrhu a textov README.
- **Kritické posúdenie:** AI opakovane hlásila veci ako hotové skôr, než boli overené: napríklad oznámila, že premenovala nadpis sekcie na FigJam doske, hoci zmena sa neuložila; tabuľka zmien bola najprv označená „hotovo“ aj pre neoverené body. Chybný prechod „Čo mi patrí?“ (05b → 06 namiesto 06b) mi AI najprv nechala opraviť ručne a ďalšie nefunkčné prechody vo Figme našla až pri úplnom prechode prototypu, keď som to vyžadoval. Preto som výstupy AI kontroloval spustením (automatické testy, prechod scenára v prototype) a nie jej slovami. AI tiež navrhla spoločné texty práv pre zrušenie aj meškanie (napr. „do Žiliny“), čo bolo pri meškaní chybné; opravené je samostatnými právami `rights.delayed`. Časy, trasy a oneskorenia sú vymyslené simulované dáta, nie reálny cestovný poriadok. Výsledky používateľských testov ani citácie som AI nenechal vymýšľať; zistenia z druhého testovania sú skutočné poznatky testerov, AI ich len pomohla opraviť v kóde.

---

## Nepovinné podklady

### Odkazy
- FigJam (obrázky prototypu, testovanie, prehľad zmien, ďalšie scenáre): https://www.figma.com/board/Ls7CpWSgDkWjPHexUUeSKz/UX1-Kovtun-Maksym
- Figma Design (digitálny prototyp): https://www.figma.com/design/SvoaIkbj7WElFUohUcW3Oi/Untitled
- Dokumentácia komponentov a dizajnového systému: [docs/components.md](docs/components.md)
- Druhé používateľské testovanie: protokol a zistenia testerov v [docs/testovanie-2.md](docs/testovanie-2.md), zmeny v Prehľade zmien nižšie. Postup testu s čítačkou obrazovky: [docs/citac-obrazovky.md](docs/citac-obrazovky.md) – zatiaľ nevykonaný.

### Prehľad zmien oproti digitálnemu prototypu

| Problém alebo zistenie | Vykonaná zmena | Zdroj rozhodnutia | Stav overenia |
|---|---|---|---|
| Po výbere alternatívy sa vždy zobrazil ten istý spoj | Každá alternatíva má vlastný výsledok (`Confirm`, `trips.js`) | Testovanie papierového prototypu | Overené automatickým testom (e2e) |
| Pri meškaní viedlo „Hľadať iné spojenie“ na alternatívy zrušeného spoja | Samostatné alternatívy pre meškajúci spoj (`alternativesDelayed`) | Testovanie | Overené e2e testom |
| V scenári B chýbalo potvrdenie výberu | Spoločná obrazovka „Potvrdiť cestu“ pre oba scenáre | Testovanie | Overené e2e testom |
| Posledný spoj dňa bol slepá ulička | Akcie „Nastaviť upozornenie“, „Čo mi patrí?“, „Na hlavnú“ | Testovanie | Overené e2e testom |
| Text „do Košíc“ pri trase do Žiliny | Správny cieľ v textoch a dátach | Kontrola konzistencie | Overené prezeraním |
| Hlavička alternatív ukazovala zrušený spoj namiesto meškajúceho | Hlavička „Pôvodne 17:40 → 19:05 (mešká)“ | Testovanie | Overené e2e testom |
| Zapnuté upozornenie nebolo trvalo viditeľné | Trvalý stav tlačidla (`aria-pressed`) a štítok na úvode | Testovanie | Overené e2e testom |
| Tlačidlo „Späť“ vyzeralo na obrazovkách odlišne | Jednotné tlačidlo „Späť“ vľavo | Kontrola konzistencie | Overené prezeraním |
| Po uložení novej cesty prototyp nepokračoval ďalej | Návrat na úvod s oznámením; „Na hlavnú“ | Vlastné testovanie prototypu | Overené e2e testom |
| Neistota pri meškaní: používateľ nevie, na čo má nárok | Odhad meškania („Obnoviť stav“) a nárok podľa neho (`entitlement`) | Vlastné rozhodnutie (rozšírenie scenára B) | Overené e2e testom |
| Po „Pripraviť nárok“ nebolo vidno výsledok | Obrazovka „Nárok je pripravený“ s číslom, export a „Moje nároky“ | Vlastné rozhodnutie | Overené e2e testom |
| Chýbal neštandardný stav „bez spojenia so serverom“ | Offline režim s upozornením a lokálnou logikou | Vlastné rozhodnutie | Overené e2e testom (online aj offline) |
| Prístupnosť (názvy kariet sa líšili od viditeľného textu) | Prístupný názov tvorí viditeľný text | Audit axe-core | Overené – 0 nálezov |
| Na tablete sa zobrazovala úzka „telefónna“ karta s prázdnym miestom okolo | Samostatné rozloženie pre tablet (širšia karta, väčšie písmo, tlačidlá vedľa seba) a pre šírku ≥ 1024 px (dva stĺpce) | Vlastná kontrola v režime zariadenia | Overené snímkami na 7 šírkach, bez vodorovného posúvania; s ľuďmi neoverené |
| Prototyp mal len svetlú tému, niektoré farby boli zadané napevno | Tmavá téma podľa SDS Dark (systém + prepínač), všetky farby len cez tokeny | Konzistentnosť s dizajnovým systémom | Overené testom `theme.py` a axe-core v tmavej téme; s ľuďmi neoverené |
| Čítačka by „Mešká ? min“ prečítala ako otáznik | Skrytý text pre čítačky „Mešká, počet minút zatiaľ nie je známy“ | Kontrola stromu prístupnosti | Overené automaticky; s čítačkou neoverené ([postup](docs/citac-obrazovky.md)) |
| Po prepnutí jazyka zostal zobrazený toast / oznámenie v pôvodnom jazyku | Texty sa prekladajú až pri zobrazení | Vlastné testovanie (náhodný prechod) | Overené testom `toast_lang.py` |
| Pri zrušenom spoji ponúkala obrazovka „Čo mi patrí“ nocľah („dnes už nič nejde“), hoci alternatívy na dnes existujú | Práva pri zrušení: iné spojenie bez doplatku alebo vrátenie ceny; nocľah len pri zrušenom poslednom spoji | 2. používateľské testovanie (testeri) | Overené testom `fixes.py` |
| „Posledný spoj dnes“ ukazoval práva pre opačný smer a karta na úvode bola prázdna | Samostatné práva pre posledný spoj (nocľah, ranná preprava); karta s trasou, časom a stavom „Zrušený“ | 2. používateľské testovanie (testeri) | Overené testom `fixes.py` |
| Systémové „Späť“ (Android, prehliadač) zatvorilo aplikáciu | Každá obrazovka je záznam v histórii (`useNav`, adresa `#obrazovka`); funguje Späť, Dopredu aj obnovenie stránky | 2. používateľské testovanie (testeri) | Overené testom `fixes.py` |
| Nárok sa dal vytvoriť bez práva naň (neznáme meškanie) a viackrát na tú istú cestu | Nárok len pri úrovni s nárokom a len raz na cestu (`canClaim`); server vracia 422 / 409; inak „Zobraziť nárok“ | 2. používateľské testovanie (testeri) | Overené testom `fixes.py` (aj API) |
| Po výbere novej cesty zmizol prístup k nároku za zrušený spoj | Na karte novej cesty „Čo mi patrí?“; nárok sa počíta podľa neskoršieho príchodu náhradným spojením | 2. používateľské testovanie (testeri) | Overené testom `fixes.py` |
| Skutočný dátum, ale vymyslené časy – ponúkaný vlak „už odišiel“ | Pevný ukážkový čas 14:50 zobrazený na úvode | 2. používateľské testovanie (testeri) | Overené testom `fixes.py` |
| Drobnosti: duplicitná položka práv, „pred 0 s“, nejednotný popis autobusu, porovnanie s cestovným poriadkom namiesto meškajúceho vlaku, gramatika „pripomenieme vám ho“, prepínač SK/EN 36 px, chýbajúca ikona stránky | „práve teraz“, jednotné popisy, „o 1 h 55 min skôr ako meškajúci vlak“, „pripomenieme vám odchod“, ciele 44 px, favicon | 2. používateľské testovanie (testeri) | Overené testom `fixes.py` |

### Snímky implementovaného prototypu

| | | |
|---|---|---|
| ![Moja cesta](docs/screens/01-moja-cesta.png) | ![Spoj zrušený](docs/screens/02-spoj-zruseny.png) | ![Alternatívy](docs/screens/03-alternativy.png) |
| ![Potvrdiť cestu](docs/screens/04-potvrdit-cestu.png) | ![Nová cesta](docs/screens/01b-nova-cesta.png) | ![Spoj mešká](docs/screens/05-spoj-meska.png) |
| ![Upozornenie zapnuté](docs/screens/05b-upozornenie-zapnute.png) | ![Alternatívy pri meškaní](docs/screens/03b-alternativy-meskanie.png) | ![Čo mi patrí](docs/screens/06-co-mi-patri.png) |
| ![Odhad meškania](docs/screens/05c-odhad-meskania.png) | ![Doklady](docs/screens/07-doklady.png) | ![Nárok pripravený](docs/screens/08-narok-pripraveny.png) |
| ![Posledný spoj](docs/screens/02b-posledny-spoj.png) | ![Offline režim](docs/screens/offline-rezim.png) | ![Oznámenie](docs/screens/09-oznamenie-nova-cesta.png) |

Responzivita a téma: [tablet 768 px](docs/screens/tablet-768-01-moja-cesta.png), [tablet 1024 px](docs/screens/tablet-1024-01-moja-cesta.png), [desktop 1440 px](docs/screens/desktop-1440-01-moja-cesta.png), [tmavá téma](docs/screens/dark-01-moja-cesta.png). Súhrnné obrázky pre FigJam (scenáre, responzivita, tmavá téma) sú v [docs/figjam/](docs/figjam/). Snímky sa dajú znova vytvoriť príkazmi `python3 tests/screens.py <url> docs/screens` a `python3 tests/figjam_boards.py`.
