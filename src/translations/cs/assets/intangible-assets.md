---
title: "Nehmotný majetek a amortizace"
navTitle: "Nehmotný majetek"
description: "Software, licence, patenty a goodwill. Stejný princip jako u dlouhodobého majetku, jen pro věci, na které si nelze sáhnout."
sourceHash: "d767ff305c8a"
---
Nehmotný majetek je něco hodnotného, co nemá fyzickou podobu a vydrží déle než rok: zakoupený software, licence, patent, ochranná známka, franšízový poplatek, goodwill z koupě podniku.

Stejně jako u dlouhodobého majetku se jeho pořizovací cena rozkládá na dobu použitelnosti. U nehmotného majetku se tomuto rozkládání říká **amortizace** místo odpisů. Vše ostatní funguje stejně.

| Dlouhodobý majetek | Nehmotný majetek |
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

1. Karty `Intangible Assets` a `Amortization Entries` zapněte přes `Customize`.
2. Vytvořte majetek: `New Intangible Asset`, s vyplněnými poli `Item name` a `Amortization rate`.
3. Zaznamenejte nákup platbou nebo nákupní fakturou. Na řádku vyberte `Intangible assets, at cost` a poté majetek.
4. Na konci každého období zaznamenejte amortizaci pomocí `New Amortization Entry`, nebo ji nechte vypočítat v `Reports` → `Amortization Calculation Worksheet` a v sestavě klikněte na `New Amortization Entry`.
5. Když je majetek prodán nebo už nemá žádnou hodnotu, upravte jej, zaškrtněte `Disposed intangible asset` a zadejte datum. Pokud jste jej prodali, zaznamenejte nejprve příjem na `Intangible assets, at cost` → majetek, přesně jako u dlouhodobého majetku.

Podrobnosti ke každému kroku najdete v návodu [Dlouhodobý majetek a odpisy](/assets/fixed-assets/); názvy jen zaměňte podle tabulky výše.

Pokud jste majetek vlastnili už před tím, než jste začali používat Manager, zadejte jeho pořizovací cenu a dosavadní amortizaci v `Settings` → `Starting Balances` → `Intangible Assets`.

::: note Majetek, který nevznikl nákupem
Ne každý nehmotný majetek se kupuje jednou transakcí. Část ceny podniku, který kupujete, může být goodwill nebo seznam zákazníků. Náklady na vývoj, které jste nejprve zaúčtovali do nákladů, může být později nutné vést jako majetek, například jako patent. V takových případech částku převede [účetní zápis](/accountants/journal-entries/): Má dáti `Intangible assets, at cost` → majetek, Dal účet, na kterém je náklad veden nyní. Kdy je to přípustné, určují vaše účetní standardy.
:::

## Co se počítá

| Obvykle nehmotný majetek | Obvykle náklad |
|---|---|
| Software koupený natrvalo s víceletou licencí | Měsíční předplatné softwaru |
| Patent nebo ochranná známka, za jejichž získání jste zaplatili | Poplatky za obnovení |
| Franšízový nebo licenční poplatek na několik let | Roční licenční poplatky |
| Goodwill zaplacený při koupi podniku | Reklama, školení |

Účetní a daňová pravidla pro nehmotný majetek se liší. Zeptejte se svého účetního, které z vašich nákladů podmínky splňují.
