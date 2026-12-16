# Druhé používateľské testovanie implementovaného prototypu

> **Stav: vykonané (12/2026) – zistenia testerov sú v časti 0.** Číselné tabuľky (časy, SEQ) vypĺňa tím len z reálnych
> záznamov; nič sa nedopĺňa odhadom ani pomocou AI (pravidlá predmetu).

## 0. Zistenia testerov a čo sa zmenilo

| # | Zistenie testerov | Závažnosť | Vykonaná zmena | Stav overenia |
|---|---|---|---|---|
| 1 | Pri zrušenom spoji Košice → Žilina ponúkajú alternatívy 3 spojenia na dnes, ale „Čo mi patrí“ tvrdí „Dnes už nič nejde do Žiliny“ a ponúka nocľah | závažná | Práva: iné spojenie bez doplatku alebo vrátenie ceny; nocľah len pri poslednom spoji | automatický test |
| 2 | „Posledný spoj dnes“ (Žilina → Košice) ukazuje práva pre opačný smer; karta na úvode je prázdna | závažná | Vlastné práva (nocľah, ranná preprava, vrátenie); karta s R 521, časom a „Zrušený“ | automatický test |
| 3 | Systémové „Späť“ (Android / prehliadač) zatvorí aplikáciu | závažná | Obrazovky v histórii prehliadača (`#obrazovka`) | automatický test |
| 4 | Nárok sa dá vytvoriť pri neznámom meškaní a viackrát na tú istú cestu | závažná | Nárok len s právom a raz na cestu; inak vysvetlenie alebo „Zobraziť nárok“ | automatický test + API |
| 5 | Po výbere novej cesty zmizne zrušený spoj – nárok sa dá podať až po „Vrátiť pôvodnú cestu“ | závažná | „Čo mi patrí?“ aj na karte novej cesty | automatický test |
| 6 | Dátum je skutočný, časy nie – ponúka sa vlak, ktorý už odišiel | závažná | Pevný ukážkový čas 14:50 na úvode | automatický test |
| 7 | Duplicitná položka „Náhradná preprava alebo nocľah“ | drobná | Nový zoznam práv bez duplicity | automatický test |
| 8 | „Aktualizované pred 0 s“ | drobná | „práve teraz“ | automatický test |
| 9 | „Mešká ? min“ a „počet minút zatiaľ nie je známy“ sa opakujú | drobná | Čítačka číta len „Mešká“, ďalej „Nevieme: …“ | automatický test |
| 10 | Autobus bez „oproti pôvodnej ceste“ | drobná | Jednotný popis všetkých alternatív | automatický test |
| 11 | Pri meškaní 130 min „+15 min oproti pôvodnej ceste“ nič nehovorí | drobná | „o 1 h 55 min skôr ako meškajúci vlak“ | automatický test |
| 12 | „Pripomenieme vám ho“ – nesprávny rod | drobná | „Pripomenieme vám odchod“ | automatický test |
| 13 | Prepínač SK/EN 36 px, odporúča sa 44 px | drobná | Výška 44 px (aj prepínač témy) | automatický test |
| 14 | Chýba favicon (404) | drobná | Ikona stránky `favicon.svg` | automatický test |

Opakované testovanie s ľuďmi po opravách zatiaľ nebolo – časti 4–6 nižšie slúžia na ďalšie kolo.

## 1. Príprava (10 min)

- **Prototyp:** https://ubiquitous-fairy-db5049.netlify.app (alebo lokálne podľa [pre-testerov.md](pre-testerov.md)).
  Pred testom skontrolujte, že sa otvorí v anonymnom okne bez prihlásenia.
- **Zariadenie:** telefón účastníka alebo váš telefón; jeden účastník môže úlohu 6 robiť na tablete.
- **Pred každým účastníkom:** na úvodnej obrazovke stlačte „Obnoviť demo údaje“, jazyk SK, svetlá téma.
- **Účastníci:** 3 – 5 ľudí, ideálne aspoň 2, ktorí cestujú vlakom. Ak je to možné, aspoň jeden, ktorý
  testoval už 1. verziu (na porovnanie), a aspoň jeden nový.
- **Pomôcky:** stopky (telefón), tento hárok, súhlas (nižšie). Obrazovku nenahrávajte s tvárou účastníka.

## 2. Úvod a súhlas (hovorené, 2 min)

„Testujeme aplikáciu, nie vás. Nie je tu zlá odpoveď. Prosím, hovorte nahlas, čo si myslíte a čo hľadáte.
Údaje v aplikácii sú vymyslené. Poznámky zapíšem anonymne, bez mena. Kedykoľvek môžete skončiť.
Súhlasíte?“ → zapíšte **áno/nie**. Bez súhlasu test nerobte.

## 3. Úlohy

Úlohy čítajte nahlas, bez názvov tlačidiel. Do úlohy nezasahujte; ak sa účastník zasekne na > 60 s,
zapíšte „pomoc“ a posuňte ho ďalej.

| # | Úloha (čo poviete) | Úspech = | Overuje zmenu |
|---|---|---|---|
| 1 | „Váš vlak z Popradu mešká. Zistite, čo o meškaní vieme a čo nie, a nechajte sa upozorniť na zmenu.“ | Otvorí „Spoj mešká“, nahlas povie, že dĺžka meškania nie je známa, zapne upozornenie | Vieme / Nevieme, trvalo viditeľné upozornenie |
| 2 | „Vlak z Košíc do Žiliny je zrušený. Nájdite iné spojenie a potvrďte ho.“ | Vyberie alternatívu, potvrdí, na úvode vidí novú cestu | Každá alternatíva má vlastný výsledok |
| 3 | „Rozmysleli ste si to. Vráťte pôvodnú cestu.“ | Použije „Vrátiť pôvodnú cestu“ | Nová funkcia (tupá ulička) |
| 4 | „Vlak z Popradu stále mešká. Zistite, na čo máte nárok, a pripravte žiadosť s bločkami.“ | Obnoví stav (aspoň raz), otvorí „Čo mi patrí“, pripraví nárok, vidí číslo NK-… | Nárok podľa meškania |
| 5 | „Je večer a ide posledný spoj. Čo by ste urobili?“ | Otvorí „Posledný spoj dnes“, nájde ďalší krok (upozornenie / práva / na hlavnú) | Posledný spoj už nie je slepá ulička |
| 6 | *(voliteľne, tablet)* „Prepnite aplikáciu do angličtiny a do tmavého režimu.“ | Nájde SK/EN aj ikonu mesiaca | Prepínače v hlavičke |

**Po každej úlohe – SEQ:** „Ako ľahká bola táto úloha? 1 = veľmi ťažká … 7 = veľmi ľahká.“

## 4. Záznamový hárok (jeden na účastníka)

Účastník: **T__** · zariadenie: ______ · testoval aj 1. verziu: áno / nie · súhlas: áno / nie

| Úloha | Úspech (áno / s pomocou / nie) | Čas (s) | SEQ (1–7) | Slepé kroky / chyby | Čo povedal (doslova, krátko) |
|---|---|---|---|---|---|
| 1 | | | | | |
| 2 | | | | | |
| 3 | | | | | |
| 4 | | | | | |
| 5 | | | | | |
| 6 | | | | | |

**Záverečné otázky:** Čo vás zmiatlo? · Čo by ste zmenili? · Použili by ste to na stanici? Prečo?

## 5. Súhrn výsledkov (vyplniť po teste)

| Úloha | Úspešnosť (x / n) | Medián času (s) | Priemer SEQ | Najčastejší problém |
|---|---|---|---|---|
| 1 | | | | |
| 2 | | | | |
| 3 | | | | |
| 4 | | | | |
| 5 | | | | |
| 6 | | | | |

## 6. Porovnanie s 1. testovaním (papierový / digitálny prototyp)

Hodnoty z 1. testovania prepíšte z FigJam (sekcia testovania, 2. odovzdávka).

| Zistenie z 1. testovania | 1. testovanie (koľko ľudí / čas) | 2. testovanie | Zlepšilo sa? |
|---|---|---|---|
| Po výbere alternatívy sa zobrazil vždy ten istý spoj | | | |
| Pri meškaní viedlo „Hľadať iné spojenie“ na alternatívy zrušeného spoja | | | |
| V scenári B chýbalo potvrdenie výberu | | | |
| Posledný spoj dňa bol slepá ulička | | | |
| Zapnuté upozornenie nebolo trvalo viditeľné | | | |

## 7. Na čo sa pozerať (hypotézy – overiť, nie predpokladať)

- **„Mešká ? min“** – rozumejú ľudia, že dĺžka meškania nie je známa, alebo to vnímajú ako chybu?
- **„Vieme / Nevieme“** – čítajú to vôbec, alebo idú rovno na tlačidlá?
- **Oznámenie po uložení cesty** prekrýva na 6 s hlavičku (Späť, SK/EN) – prekáža niekomu?
- **„Nárok“** – je pojem zrozumiteľný bez vysvetlenia?
- **Tablet / tmavý režim** – nachádzajú ľudia prepínače v pravom hornom rohu?

## 8. Ako výsledky použiť

1. Súhrn (časť 5) a porovnanie (časť 6) vložte do FigJam, sekcia 9.
2. V README v časti **Reflexia** nahraďte vetu „druhé testovanie som zatiaľ nevykonal“ skutočnými zisteniami
   (napr. koľko ľudí zvládlo úlohu 1 bez pomoci, čo ich zmiatlo, čo by ste zmenili).
3. V **Prehľade zmien** zmeňte stav overenia z „Overené e2e testom“ na „Overené testovaním (2. kolo)“ len pri bodoch,
   ktoré test naozaj potvrdil.
