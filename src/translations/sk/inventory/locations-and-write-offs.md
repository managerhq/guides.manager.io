---
title: "Sklady, prenosy a odpisy"
description: "Sledujte zásoby na viacerých miestach, presúvajte ich medzi nimi a zaznamenávajte zásoby, ktoré sa stratili, poškodili alebo spotrebovali."
sourceHash: "83c1ffe0bb75"
---
## Sklady

Ak máte zásoby na viacerých miestach, napríklad v sklade a v predajni, v dvoch skladoch alebo v dodávke, Manager dokáže sledovať množstvo na sklade na každom z nich.

### Nastavenie skladov

Prejdite na `Settings` → `Inventory Locations`. Vždy existuje jeden vstavaný sklad, predvolený, ktorý môžete premenovať. Ďalšie pridáte kliknutím na `New Inventory Location`. Každý má `Name` a nepovinný `Code`.

Keď pridáte prvé sklady, všetko, čo už máte, je v predvolenom sklade. Spočítajte, čo sa kde nachádza, a potom to presuňte [prenosmi skladových položiek](#inventory-transfers).

Keď sklad prestanete používať, upravte ho a zaškrtnite `Inactive`. Zmizne zo zoznamov a jeho história zostane.

### Používanie skladov

Len čo máte viac ako jeden sklad, doklady, ktoré tovar fyzicky presúvajú, sa pýtajú kam alebo odkiaľ:

| Doklad | Pole |
|---|---|
| Príjemka | `To` |
| Dodací list | `From` |
| Predajná faktúra so zaškrtnutým `Also acts as delivery note` | `Inventory Location` |
| Nákupná faktúra so zaškrtnutým `Also acts as goods receipt` | `Inventory Location` |
| Príjem, platba alebo nárok na výdavok so skladovou položkou | `Inventory Location` |
| Odpis skladových položiek, výrobný príkaz | `Inventory Location` |

Ak pole necháte prázdne, použije sa predvolený sklad.

### Zobrazenie množstiev podľa skladu

- Na karte `Inventory Items` kliknite pri položke na hodnotu v stĺpci `Qty on hand`.
- `Reports` → `Inventory Quantity by Location`.

Sklady sa týkajú iba údaja `Qty on hand`. Vlastníctvo a obstarávacia cena sa sledujú za položku ako celok: priemerná obstarávacia cena je rovnaká bez ohľadu na to, kde sa položka nachádza.

## Prenosy skladových položiek

Prenos presúva zásoby z jedného skladu do druhého. Nemení to, koľko vlastníte, ani akú to má hodnotu, a nedotýka sa vašich účtov.

Zapnite kartu `Inventory Transfers` cez `Customize`. Kliknite na `New Inventory Transfer`.

| Pole | Čo zadať |
|---|---|
| `Date` | Kedy sa tovar presunul |
| `Reference` | Nepovinné |
| `From` | Sklad, ktorý tovar opustil |
| `To` | Sklad, do ktorého tovar prišiel |
| Riadky | `Item`, `Qty` |

`Qty on hand` sa v jednom sklade zníži a v druhom zvýši. Súčet sa nemení.

Prenos presúva všetko, čo sa na mieste fyzicky nachádza, či to ešte vlastníte, alebo ste to už vyfakturovali zákazníkovi.

## Odpisy skladových položiek

Odpis odstraňuje zásoby, ktoré ubudli z iného dôvodu ako predajom:

- poškodený, exspirovaný alebo ukradnutý tovar,
- manko zistené pri inventúre,
- tovar spotrebovaný samotnou firmou alebo rozdaný ako vzorky.

Zapnite kartu `Inventory Write-offs`. Kliknite na `New Write-off`.

| Pole | Čo zadať |
|---|---|
| `Date` | Kedy strata vznikla alebo sa zistila |
| `Reference` | Nepovinné |
| `Inventory Location` | Kde sa zásoby nachádzali |
| `Description` | Dôvod |
| Riadky | `Inventory Item`, `Qty` |
| `Account` | Nákladový účet, na ktorý sa obstarávacia cena zaúčtuje. Pri bežných stratách ponechajte predvolený |
| `Tax Code` | Ak vaše daňové predpisy vyžadujú daň z tovaru použitého na vlastnú spotrebu |
| `Project`, `Division` | Ak ich používate |

### Čo odpis urobí

`Qty on hand` aj `Qty owned` sa znížia. Obstarávacia cena položiek v ich jednotkovej obstarávacej cene k tomuto dátumu sa odúčtuje z účtu `Inventory on hand`.

Odpis 3 kusov s jednotkovou obstarávacou cenou 6.00:

| Účet | Debet | Kredit |
|---|--:|--:|
| Odpisy skladových položiek | 18.00 | |
| Skladové zásoby | | 18.00 |

### Výber iného účtu

| Situácia | Účet |
|---|---|
| Rozdané vzorky | Nákladový účet pre marketing |
| Tovar spotrebovaný v kancelárii | Príslušný nákladový účet |
| Zásoby, z ktorých sa stalo vybavenie firmy | `Fixed assets, at cost`, potom daný majetok |
| Tovar, ktorý si vzal majiteľ | `Capital Accounts` → majiteľ, ako osobný výber |

## Nájdené zásoby: zaúčtovanie prebytku

Niekedy máte viac, ako uvádzajú vaše záznamy: pri inventúre sa nájdu kusy navyše, dodávateľ dodal viac, ako fakturoval, alebo sa znovu objaví tovar, ktorý ste odpísali. Karta na zaúčtovanie prebytkov neexistuje. Použite účtovný zápis.

1. `Journal Entries` → `New Journal Entry`.
2. Zaškrtnite `Column` → `Item` a `Column` → `Qty`.
3. V prvom riadku vyberte skladovú položku. Účet sa zmení na `Inventory on hand`. Zadajte nájdené množstvo do poľa `Qty` a hodnotu týchto kusov do poľa `Debit`.
4. V druhom riadku zaúčtujte rovnakú sumu na stranu Kredit účtu, ktorý používate na úpravy zásob. Obvyklou voľbou je účet, na ktorý idú vaše odpisy, aby sa prebytky a manká z inventúr vzájomne započítali na jednom mieste.

Manager hodnotu za vás nevypočíta. Určíte ju vy:

| Situácia | Hodnota, ktorú použiť |
|---|---|
| Kusy navyše nájdené pri inventúre | Množstvo × aktuálna hodnota `Average cost` danej položky. Priemer zostane rovnaký |
| Skôr odpísaný tovar, ktorý sa znovu objavil | Suma pôvodného odpisu, aby sa presne stornoval |
| Položka, ktorá sa dlho nekupovala | Množstvo × aktuálna cena dodávateľa, ak to vaše účtovné predpisy dovoľujú |

Zaúčtovanie prebytku 2 lámp v priemernej obstarávacej cene 196.06:

| Účet | Debet | Kredit |
|---|--:|--:|
| Skladové zásoby (Stolová lampa, množstvo 2) | 392.12 | |
| Odpisy skladových položiek | | 392.12 |

Jedným účtovným zápisom môžete zaúčtovať prebytok viacerých položiek: pre každú pridajte riadok na strane Debet a jeden riadok na strane Kredit so súčtom.

## Inventúry

Zásoby počítajte pravidelne: aspoň na konci roka.

1. Pridajte do zoznamu `Inventory Items` stĺpec `Qty on hand` a kliknite na `Copy to clipboard`, aby ste ho mohli vložiť do tabuľkového procesora ako inventúrny hárok.
2. Spočítajte zásoby.
3. Pre každú položku, pri ktorej je spočítané množstvo **nižšie** ako údaj v Manageri, zadajte odpis na rozdiel.
4. Pri každej položke, pri ktorej je spočítané množstvo **vyššie**, najprv zistite prečo. Zvyčajne nebol zadaný nákup alebo príjemka, alebo bol predaj zadaný dvakrát. Opravte to. Ak nenájdete žiadnu príčinu, prebytok zaúčtujte. Pozrite [Nájdené zásoby: zaúčtovanie prebytku](#stock-you-find-writing-on).
5. Spustite `Inventory Cost Correction`.

Ak chcete zadať veľa riadkov odpisu naraz, použite `Batch Create`. Pozrite [Zoznamy a hromadné nástroje](/customize/lists-and-bulk-tools/).
