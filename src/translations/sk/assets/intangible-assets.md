---
title: "Nehmotný majetok a amortizácia"
navTitle: "Nehmotný majetok"
description: "Softvér, licencie, patenty a goodwill. Rovnaký princíp ako pri dlhodobom majetku, len pre veci, ktorých sa nedá dotknúť."
sourceHash: "d767ff305c8a"
---
Nehmotný majetok je niečo hodnotné, čo nemá fyzickú podobu a vydrží dlhšie než rok: kúpený softvér, licencia, patent, ochranná známka, franšízový poplatok, goodwill z kúpy podniku.

Podobne ako pri dlhodobom majetku sa jeho cena rozkladá na dobu jeho použiteľnosti. Pri nehmotnom majetku sa toto rozkladanie nazýva **amortizácia**, nie odpisovanie. Všetko ostatné funguje rovnako.

| Dlhodobý majetok | Nehmotný majetok |
|---|---|
| Karta `Fixed Assets` | Karta `Intangible Assets` |
| Karta `Depreciation Entries` | Karta `Amortization Entries` |
| `Fixed assets, at cost` | `Intangible assets, at cost` |
| `Fixed assets, accumulated depreciation` | `Intangible assets, accumulated amortization` |
| `Fixed assets - depreciation` | `Intangible assets - amortization` |
| `Fixed assets - loss on disposal` | `Intangible assets - loss on disposal` |
| `Depreciation rate` | `Amortization rate` |
| `Depreciation Calculation Worksheet` | `Amortization Calculation Worksheet` |
| `Fixed Asset Summary` | `Intangible Asset Summary` |

## Postup

1. Zapnite `Intangible Assets` a `Amortization Entries` cez `Customize`.
2. Vytvorte majetok: `New Intangible Asset`, s poľami `Item name` a `Amortization rate`.
3. Zaevidujte nákup platbou alebo nákupnou faktúrou. Na riadku vyberte `Intangible assets, at cost` a potom majetok.
4. Na konci každého obdobia zaevidujte amortizáciu cez `New Amortization Entry`, alebo ju nechajte vypočítať cez `Reports` → `Amortization Calculation Worksheet` a vo výkaze kliknite na `New Amortization Entry`.
5. Keď sa majetok predá alebo už nemá žiadnu hodnotu, upravte ho, zaškrtnite `Disposed intangible asset` a zadajte dátum. Ak ste ho predali, najprv zaevidujte príjem na `Intangible assets, at cost` → majetok, presne ako pri dlhodobom majetku.

Podrobnosti ku každému kroku nájdete v časti [Dlhodobý majetok a odpisy](/assets/fixed-assets/), názvy len zameňte podľa tabuľky vyššie.

Ak ste majetok vlastnili už predtým, než ste začali s Managerom, zadajte jeho obstarávaciu cenu a doterajšiu amortizáciu v časti `Settings` → `Starting Balances` → `Intangible Assets`.

::: note Majetok, ktorý nevznikol nákupom
Nie každý nehmotný majetok sa kupuje jednou transakciou. Časťou ceny podniku, ktorý kupujete, môže byť goodwill alebo zoznam zákazníkov. Náklady na vývoj, ktoré ste najprv zaúčtovali do nákladov, možno bude neskôr potrebné vykázať ako majetok, napríklad ako patent. V takých prípadoch sumu presunie [účtovný zápis](/accountants/journal-entries/): debet `Intangible assets, at cost` → majetok, kredit účet, na ktorom je náklad teraz. O tom, kedy je to prípustné, rozhodujú vaše účtovné štandardy.
:::

## Čo sem patrí

| Zvyčajne nehmotný majetok | Zvyčajne náklad |
|---|---|
| Softvér kúpený jednorazovo s viacročnou licenciou | Mesačné predplatné softvéru |
| Patent alebo ochranná známka, za ktorých nadobudnutie ste zaplatili | Poplatky za obnovenie |
| Franšízový alebo licenčný poplatok na niekoľko rokov | Ročné licenčné poplatky |
| Goodwill zaplatený pri kúpe podniku | Reklama, školenia |

Účtovné a daňové pravidlá pre nehmotný majetok sa líšia. Opýtajte sa svojho účtovníka, ktoré z vašich nákladov podmienky spĺňajú.
