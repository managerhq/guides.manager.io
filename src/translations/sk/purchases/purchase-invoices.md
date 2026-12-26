---
title: "Nákupné faktúry"
description: "Zadávajte faktúry, ktoré vám posielajú dodávatelia, aby sa náklad započítal k správnemu dátumu a aby ste vedeli, koľko dlhujete."
sourceHash: "508da6b0f6c5"
---
Nákupná faktúra je faktúra od dodávateľa, ktorú zaplatíte neskôr. Nevystavujete ju vy, ale dodávateľ. Do Managera ju zadávate preto, aby vaše účtovníctvo ukazovalo náklad aj dlh.

::: note Zaplatené na mieste? Nákupnú faktúru nepotrebujete
Ak platíte v čase nákupu, nevzniká žiadny dlh, ktorý by bolo treba zaznamenať. Zadajte namiesto nej platbu a v jej riadku vyberte nákladový účet alebo položku: pozrite [Výber účtu](/banking/receipts-and-payments/#choosing-the-account). Výnimkou je nákup so zrážkovou daňou, ktorý musí byť faktúrou, aj keď je zaplatený hneď.
:::

Zapnite `Suppliers` a `Purchase Invoices` cez `Customize`.

## Zadajte nákupnú faktúru

Otvorte `Purchase Invoices` a kliknite na `New Purchase Invoice`.

| Pole | Čo zadať |
|---|---|
| `Issue date` | Dátum vytlačený na faktúre dodávateľa |
| `Due date` | `Immediate`, `Net` s počtom dní alebo `By` s dátumom |
| `Reference` | Číslo faktúry dodávateľa |
| `Supplier` | Od koho faktúra je |
| `Purchase Quote`, `Purchase Order` | Nepovinné prepojenia |
| `Description` | Nepovinné |

Riadky:

| Stĺpec | Čo zadať |
|---|---|
| `Item` | Skladová alebo mimoskladová položka, ak ich používate. Mimoskladové položky fungujú aj pri nákupoch: pre niečo, čo kupujete pravidelne, nastavte položke v časti `Settings` → `Non-inventory Items` nákupný účet a cenu, a jej výber potom vyplní celý riadok |
| `Account` | Čo ste kúpili: nákladový účet alebo majetok, napríklad `Fixed assets, at cost` |
| `Description` | Nepovinný podrobnejší popis |
| `Qty`, `Unit price` | Množstvo a cena za kus |
| `Discount` | Ak je zapnutý stĺpec zľavy |
| `Tax Code` | Daň na riadku, ak si ju môžete uplatniť späť |
| `Project`, `Division` | Ak ich používate |

Možnosti pod riadkami:

| Možnosť | Čo robí |
|---|---|
| `Amounts are tax inclusive` | Ceny, ktoré ste zadali, obsahujú daň |
| `Freight-in` | Pripočíta dopravu a podobné náklady k obstarávacej cene skladových položiek na faktúre. Pozrite si [Oceňovanie zásob](/inventory/costing/). Ak dopravu fakturuje niekto iný ako dodávateľ tovaru, pozrite si [Dopravu fakturuje niekto iný](/inventory/costing/#freight-billed-by-someone-else) |
| `Withholding tax` | Ak pri platbe tomuto dodávateľovi musíte zraziť daň |
| `Also acts as goods receipt` | Pri skladových položkách: tovar prišiel spolu s touto faktúrou. Pozrite si [Množstvá, ktoré Manager sleduje](/inventory/quantities/) |
| `Closed invoice` | Skryje faktúru v zoznamoch, v ktorých sa vyberá faktúra |

Kliknite na `Create`.

::: warning Čísla dodávateľa alebo vlastné, nie oboje
Do poľa `Reference` môžete zadať číslo faktúry dodávateľa, alebo môžete zaškrtnúť `Automatic reference` a nechať faktúry číslovať Manager. Automatické číslovanie vezme najvyššie doteraz použité číslo a pripočíta jednotku, takže jediné číslo dodávateľskej faktúry, napríklad 884213, spôsobí, že ďalšie automatické číslo bude 884214. Vyberte si jeden spôsob a držte sa ho.
:::

Ak je faktúra podobná niektorej, ktorú ste už zadali, otvorte tú staršiu a kliknite na `Clone`. Ak ste vystavili nákupnú objednávku, otvorte ju a použite `Copy to` → `New Purchase Invoice`. Pozrite si [Nákupné ponuky, objednávky a príjemky](/purchases/purchase-orders/).

::: tip Priložte originál
Po uložení priložte na obrazovke zobrazenia sken alebo fotografiu faktúry dodávateľa. Vždy ju potom nájdete a váš účtovník si ju pozrie bez toho, aby sa musel pýtať.
:::

## Čo faktúra urobí s vašimi účtami

Faktúra za opravy na 500 plus 10 % daň:

| Účet | Debet | Kredit |
|---|--:|--:|
| Opravy a údržba | 500.00 | |
| Splatná daň | 50.00 | |
| Záväzky (dodávateľ) | | 550.00 |

Daň, ktorú ste zaplatili, znižuje sumu, ktorú dlhujete daňovému úradu. Preto sa účtuje na stranu Debet účtu `Tax payable`.

Ak je na riadku skladová položka, suma nejde do nákladov, ale na účet `Inventory on hand`. Nákladom sa stane až vtedy, keď sa tovar predá.

## Čo vybrať ako účet

| Faktúra je za | Účet |
|---|---|
| Bežný prevádzkový náklad: nájom, energie, telefón, opravy | Nákladový účet |
| Tovar na ďalší predaj, ktorý evidujete ako zásoby | Na riadku vyberte skladovú položku |
| Vybavenie, vozidlá, nábytok | `Fixed assets, at cost` a potom majetok. Majetok najprv vytvorte na karte `Fixed Assets` |
| Niečo, čo budete ďalej fakturovať zákazníkovi | `Billable expenses` a potom zákazník. Pozrite si [Fakturovateľný čas a výdavky](/sales/billable-time/) |
| Náklad, ktorý pokrýva budúce mesiace, napríklad ročné poistenie | Účet aktív „Náklady budúcich období“, ktorý sa mesiac po mesiaci rozpúšťa [účtovným zápisom](/accountants/journal-entries/) |

## Stavy

Rovnaké ako pri predajných faktúrach, len z vašej strany:

| Stav | Význam |
|---|---|
| `Coming due` | Nezaplatená, ešte nie je splatná |
| `Overdue` | Nezaplatená, po dátume splatnosti |
| `Paid in full` | Nezostáva nič na zaplatenie |
| `Overpaid` | Zaplatili ste viac, než je celková suma faktúry |

Platenie opisuje časť [Platby dodávateľom](/purchases/paying-suppliers/).

### Faktúra, ktorá ukazuje preplatok

Stav `Overpaid` pri faktúre znamená, že sa na ňu započítalo viac, než je jej celková suma. Kliknite na `Balance due` faktúry a uvidíte všetky transakcie, ktoré sa na ňu použili. Príčinou býva zvyčajne jedna z týchto možností:

| Príčina | Oprava |
|---|---|
| Platba bola zadaná s nesprávnou sumou | Upravte platbu |
| Platba bola priradená k nesprávnej faktúre | Upravte platbu a vyberte správnu faktúru |
| Naozaj ste zaplatili priveľa | Upravte platbu a rozdeľte ju na dva riadky: jeden na celkovú sumu faktúry s vybranou faktúrou, druhý na preplatok, kde v poli `Invoice` zostane možnosť `Automatic`. Preplatok pôjde na ostatné nezaplatené faktúry dodávateľa, od najstaršieho dátumu splatnosti, alebo počká ako preplatok na ďalšiu faktúru |
| Ťarchopis prišiel až po zaplatení faktúry | Buď si nechajte peniaze vrátiť a príjem zaevidujte k faktúre, alebo upravte ťarchopis a vymažte v ňom pole `Purchase Invoice`, aby sa preplatok podržal pre ďalšiu faktúru |

Povedzte dodávateľovi, čo chcete: vrátenie peňazí alebo ponechanie preplatku na vašom účte.

## Keď sa váš súčet líši od dodávateľovho o cent

Manager počíta zľavu a daň po riadkoch a každý riadok zaokrúhľuje. Niektorí dodávatelia najprv riadky sčítajú a zľavu alebo daň potom uplatnia raz. Tieto dva postupy sa môžu líšiť o cent alebo dva.

::: example
Dva riadky s 11.55 a 24.59 a zľavou 3 %.

- Po riadkoch: 11.20 + 23.85 = **35.05**
- Zo súčtu: 36.14 × 0.97 = 35.0558, po zaokrúhlení **35.06**
:::

Vaša faktúra sa musí zhodovať s faktúrou dodávateľa, inak jeho výpis a váš účet `Accounts payable` nikdy nebudú súhlasiť. V takom prípade percentuálnu zľavu nepoužívajte. Buď:

- zadajte do poľa `Unit price` ceny po zľave a k jednej z nich pripočítajte chýbajúci cent, alebo
- prepnite stĺpec `Discount` na `Exact amount` a zadajte zľavy, ktorých súčet zodpovedá číslu dodávateľa.

Na tom, ku ktorému riadku cent pripočítate, nezáleží.

Ak rozdiel vzniká z dane, zaškrtnite `Amounts are tax inclusive` a zadajte ceny s daňou z faktúry dodávateľa.

## Faktúry, ktoré sa opakujú

Nájom, predplatné a lízing možno nastaviť ako opakujúce sa nákupné faktúry v časti `Settings` → `Recurring Transactions`. Pozrite si [Opakujúce sa transakcie](/customize/recurring-transactions/).

## Rýchle zadanie mnohých faktúr

`Batch Create` na karte `Purchase Invoices` umožňuje vložiť riadky z tabuľkového procesora. Pozrite si [Zoznamy a hromadné nástroje](/customize/lists-and-bulk-tools/).
