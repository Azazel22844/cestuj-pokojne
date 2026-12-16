# Ako dať prototyp testerom

Statická zostava (`npm run build:static`) nepotrebuje server ani inštaláciu – stav sa ukladá v prehliadači testera (localStorage), takže každý tester má vlastné, nezávislé dáta.

## Najrýchlejšie (≈ 2 min): Netlify Drop
1. `npm install` a `npm run build:static` → vznikne priečinok `dist-static`.
2. Otvorte <https://app.netlify.com/drop> a presuňte do okna priečinok `dist-static`.
3. Dostanete verejný odkaz (`https://….netlify.app`) – pošlite ho testerom (funguje na telefóne aj počítači).

## Trvalo: GitHub Pages
V repozitári je workflow `.github/workflows/pages.yml`. Stačí v *Settings → Pages* nastaviť *Source: GitHub Actions* a pushnúť do `main`. Odkaz bude `https://<meno>.github.io/<repozitár>/`.

## Lokálne (bez internetu)
`cd dist-static && python3 -m http.server 4173` a otvoriť `http://localhost:4173` (alebo cez IP adresu v rovnakej Wi‑Fi).

## Tip pre moderátora
Tlačidlo „Obnoviť demo údaje“ na úvodnej obrazovke vráti prototyp do východiskového stavu pred ďalším testerom.
Jazyk (SK/EN) sa prepína vpravo hore – vhodné aj na testovanie so zahraničnými cestujúcimi.
