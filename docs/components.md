# Dokumentácia komponentov a dizajnového systému

Prototyp používa tokeny odvodené zo Simple Design System (téma **SDS Light**) použitého vo Figma návrhu. Tokeny sú v `src/styles/tokens.css`, komponenty používajú výlučne ich premenné. Vizuálne je téma zámerne minimalistická (Inter, väčšie zaoblenie a rozostupy, jemné okraje), ale zachováva štruktúru SDS: neutral / primary / secondary a stavové farby.

## Tokeny

| Skupina | Premenné | Použitie |
|---|---|---|
| Farby textu a pozadia | `--color-bg`, `--color-text`, `--color-text-muted`, `--color-border` | pozadie obrazoviek, texty, rámiky kariet |
| Akcie | `--color-primary`, `--color-primary-text`, `--color-secondary`, `--color-secondary-text` | primárne a sekundárne tlačidlá |
| Stavy | `--color-danger-*`, `--color-warning-*`, `--color-success-*` | štítky Zrušený / Mešká / Včas |
| Fokus | `--color-focus` | viditeľný `:focus-visible` (3 px) |
| Rozostupy | `--space-1` … `--space-6` (4–32 px) | medzery a vnútorné odsadenie |
| Tvar a písmo | `--radius-s/m`, `--font-size-*`, `--font-family` | zaoblenie a typografia |
| Povrchy a tiene | `--color-glass*`, `--color-toast-*`, `--shadow-*`, `--color-secondary-hover` | oznámenie, toast, hover |

**Témy:** svetlá (SDS Light) v `:root`, tmavá (SDS Dark) v `:root[data-theme='dark']` – rovnaké názvy premenných, iné hodnoty. Komponenty nepoužívajú žiadnu farbu napevno.

**Rozloženie:** telefón < 720 px (jeden stĺpec), tablet 720–1023 px (karta 680 px, väčšie písmo, akcie vedľa seba), ≥ 1024 px (karta 920 px, zoznamy v dvoch stĺpcoch).

## Komponenty

| Komponent | Súbor | Účel | Vlastnosti (props) |
|---|---|---|---|
| `Screen` | `components/Screen.jsx` | jednotná kostra obrazovky: tlačidlo „Späť“ vľavo, nadpis `h1`, obsah, lepivé spodné akcie; po zmene obrazovky presunie fokus na nadpis | `title`, `onBack`, `actions`, `children` |
| `Button` | `components/Button.jsx` | tlačidlo, variant `primary` alebo `secondary`, min. výška 44 px | `variant`, štandardné atribúty (`aria-pressed`, …) |
| `Card` | `components/Card.jsx` | karta; s `onClick` je to tlačidlo, bez neho obyčajný blok | `onClick`, `children` |
| `Badge` | `components/Badge.jsx` | stavový štítok | `tone`: `danger` / `warning` / `success` |
| `Toast` | `components/Toast.jsx` | krátke oznámenie (`role="status"`, `aria-live="polite"`) | `message` |
| `Notification` | `components/Notification.jsx` | oznámenie v štýle iPhonu (banner zhora, `role="status"`, automatické zatvorenie, Esc) | `notice`, `onClose` |
| `OfflineBanner` | `components/OfflineBanner.jsx` | upozornenie, že server nie je dostupný (neštandardný stav) | `online` |
| `Header` | `components/Header.jsx` | horná lišta: „Späť“ vľavo, prepínač témy a jazyka vpravo | `onBack` |
| `LangSwitch` | `components/LangSwitch.jsx` | prepínač SK / EN (`aria-pressed`) | – |
| `ThemeToggle` | `components/ThemeToggle.jsx` | prepínač svetlej / tmavej témy (`aria-pressed`, ikona mesiac / slnko); predvolene podľa systému | – |

Vlastné komponenty sú len tie, ktoré dizajnový systém nemá: `Screen` (kostra obrazovky), `Toast` a `OfflineBanner`. Tlačidlo „Späť“ má triedu `btn-back` a vzhľad zodpovedá štítku/tlačidlu zo SDS.

## Obrazovky ↔ Figma rámce

| Obrazovka | Súbor | Figma rámec |
|---|---|---|
| Moja cesta | `screens/Home.jsx` | 01, 01b (po uložení novej cesty) |
| Spoj zrušený | `screens/Cancelled.jsx` | 02 |
| Alternatívy | `screens/Alternatives.jsx` | 03, 03b |
| Potvrdiť cestu | `screens/Confirm.jsx` | 04 |
| Spoj mešká | `screens/Delayed.jsx` | 05, 05b |
| Čo mi patrí | `screens/Rights.jsx` | 06, 06b |
| Moje práva a doklady | `screens/Documents.jsx` | 07 |
| Posledný spoj dnes | `screens/LastConnection.jsx` | 02b |
| Zajtrajší spoj | `screens/Tomorrow.jsx` | detail karty „Včas“ |
| Nárok pripravený | `screens/Claim.jsx` | 08 (rozšírené o číslo nároku) |
| Moje nároky | `screens/Claims.jsx` | nová obrazovka |

## Prístupnosť

- Sémantické prvky: `main`, `header`, `h1`, `button`, `fieldset` + `legend`, `label` pre zaškrtávacie polia.
- Prístupný názov kariet tvorí ich viditeľný text (WCAG 2.5.3).
- Po zmene obrazovky sa fokus presúva na nadpis; `Späť` je vždy prvý prvok v poradí tabulátora.
- Automatický audit axe-core (WCAG 2.0/2.1 A + AA a best-practice) bez nálezov na všetkých obrazovkách: `python3 tests/a11y.py`.
- Rešpektuje sa `prefers-reduced-motion` a `prefers-color-scheme`; kontrast textu spĺňa AA v oboch témach (`python3 tests/a11y.py <url> dark`).
- Trieda `.sr-only` pre text len pre čítačky (napr. „Mešká, počet minút zatiaľ nie je známy“ namiesto „? min“).
- Postup ručného testu s čítačkou: [citac-obrazovky.md](citac-obrazovky.md).
