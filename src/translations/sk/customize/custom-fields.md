---
title: "Vlastné polia"
description: "Pridajte si do formulárov vlastné polia: číslo objednávky na faktúrach, daňové identifikačné číslo pri zákazníkoch, sériové číslo na riadkoch."
---
Formuláre v Manageri obsahujú polia, ktoré potrebuje každá firma. Vlastné polia vám umožnia pridať tie, ktoré potrebuje len tá vaša.

Príklady:

- „Číslo objednávky“ na predajných faktúrach
- „Daňové identifikačné číslo“ pri zákazníkoch a dodávateľoch
- Rozbaľovací zoznam „Obchodník“ na predajných faktúrach, aby ste mohli vykazovať predaj podľa osôb
- „Sériové číslo“ na každom riadku faktúry
- Dátum „Koniec záruky“ pri dlhodobom majetku
- Fotografia výrobku pri skladových položkách

## Vytvorenie vlastného poľa

Prejdite na `Settings` → `Custom Fields`. Polia sú usporiadané podľa druhu:

| Druh | Čo obsahuje | Príklad |
|---|---|---|
| `Text Custom Fields` | Jeden riadok, odsek alebo výber z rozbaľovacieho zoznamu | Číslo objednávky, poznámky, obchodník |
| `Number Custom Fields` | Číslo | Hmotnosť, hodiny |
| `Date Custom Fields` | Dátum | Koniec záruky |
| `Checkbox Custom Fields` | Áno alebo nie | „Podpísaná zmluva doručená“ |
| `Multiple Value Custom Fields` | Niekoľko možností zo zoznamu | Štítky |
| `Image Custom Fields` | Obrázok | Fotografia výrobku, podpis |

Otvorte požadovaný druh a kliknite na `New Custom Field`.

| Nastavenie | Čo robí |
|---|---|
| `Name` | Označenie poľa vo formulári |
| `Placement` | Na ktorých formulároch sa pole zobrazí. Jedno pole možno umiestniť na viaceré: pole „Daňové identifikačné číslo“ pri zákazníkoch aj dodávateľoch |
| `Position` | Číslo. Polia s nižším číslom sú vyššie |
| `Description` | Pomocný text zobrazený pod poľom |
| `Show custom field on printed documents` | Vytlačí pole na doklade |
| `Show at the top of printed documents` | Vytlačí ho v hornej časti dokladu namiesto dolnej |
| `Exclude from copying or cloning` | Hodnota sa neprenesie, keď doklad klonujete alebo kopírujete do iného druhu dokladu |
| `Inactive` | Skryje pole bez toho, aby ste prišli o už zadané hodnoty |

Pri textových poliach si navyše vyberiete typ (jeden riadok, odsek, rozbaľovací zoznam) a pri rozbaľovacom zozname aj možnosti, každú na samostatnom riadku.

## Kam možno polia umiestniť

Do podrobností o firme; k bankovým účtom, zákazníkom, dodávateľom, zamestnancom, skladovým položkám, mimoskladovým položkám, dlhodobému a nehmotnému majetku, kapitálovým a špeciálnym účtom, daňovým kódom a priečinkom; a takmer na každý druh dokladu.

Pri predajných ponukách, objednávkach, faktúrach, prijatých dobropisoch, dodacích listoch, vydaných dobropisoch, príjmoch skladových položiek a prenosoch skladových položiek môžete pole umiestniť buď na doklad ako celok, alebo na **každý riadok**.

## Čo sa dá s vlastným poľom robiť

| Použitie | Ako |
|---|---|
| Zobraziť ho ako stĺpec v zozname | `Edit columns` na karte |
| Vyhľadávať podľa neho | Pole `Search` prehľadáva aj jeho obsah |
| Filtrovať a sčítavať podľa neho | [Rozšírený dopyt](/reports/custom-reports/) |
| Tlačiť ho na dokladoch | `Show custom field on printed documents`, alebo ho vložte do [päty či témy](/customize/themes-and-footers/) |
| Nastaviť mu predvolenú hodnotu | `Form Defaults` na karte |
| Vykazovať podľa neho predaj | `Reports` → `Sales Invoice Totals by Custom Field` |
| Vyplniť ho naraz pri mnohých záznamoch | `Batch Update`: pozrite [Zoznamy a hromadné nástroje](/customize/lists-and-bulk-tools/) |

## Vlastné polia zákazníka sa prenášajú na jeho doklady

Pole pri zákazníkovi, napríklad jeho daňové identifikačné číslo, možno tlačiť na jeho faktúrach pomocou päty alebo témy, takže ho zadáte len raz.

## Číselné polia na riadkoch

Číselné vlastné pole umiestnené na riadkoch zobrazí na vytlačenom doklade súčet na konci stĺpca. Ak súčet nedáva zmysel, ako pri poli „Šírka“, začiarknite pri poli možnosť `Hide total amount`.

## Vlastné pole, projekt, divízia alebo účet?

| Chcete | Použite |
|---|---|
| Zaznamenať doplňujúci údaj a prípadne podľa neho filtrovať | Vlastné pole |
| Vidieť zisk zo zákazky | [Projekt](/accountants/divisions-and-projects/) |
| Vidieť výkaz ziskov a strát a súvahu za pobočku | [Divíziu](/accountants/divisions-and-projects/) |
| Vidieť súčet v účtovných výkazoch | Účet |

## Staršie firmy

Firmy vytvorené dávno môžu mať svoje polia v časti `Settings` → `Obsolete Features` → `Classic Custom Fields`. Nové polia vytvárajte v časti `Custom Fields`.
