---
title: "Počiatočné zostatky"
description: "Ako preniesť existujúcu firmu do Managera. Výber počiatočného dátumu a zadanie toho, čo ste v ten deň mali a čo ste dlhovali."
sourceHash: "54928ee58f72"
---
Úplne nová firma nemá čo prenášať: tento návod preskočte. Firma, ktorá už existuje, má v deň, keď začne používať Manager, zostatky na bankových účtoch, nezaplatené faktúry, zásoby, vybavenie a dlhy. To sú jej počiatočné zostatky.

## Zvoľte si počiatočný dátum

Vyberte deň, od ktorého sa bude každá transakcia zadávať do Managera. Najjednoduchší je prvý deň účtovného roka, pretože údaje môžete prevziať zo súvahy ku koncu minulého roka. Vyhovuje aj prvý deň ktoréhokoľvek mesiaca.

Vaše počiatočné zostatky sú zostatky **ku koncu predchádzajúceho dňa**.

Manager nemá pole pre počiatočný dátum. Počiatočné zostatky sa jednoducho umiestnia pred každú datovanú transakciu. Počiatočný dátum dodržíte tak, že nebudete zadávať bežné transakcie so skorším dátumom.

## Kde sa počiatočné zostatky zadávajú

Prejdite na `Settings` → `Starting Balances`. Obrazovka obsahuje sekciu pre každý druh účtu, ktorý môže mať počiatočný zostatok. Otvorte sekciu a kliknite na `New Starting Balance`.

| Sekcia | Čo zadávate |
|---|---|
| `Bank and Cash Accounts` | Účet a jeho `Cleared balance`: zostatok na bankovom výpise k začiatku |
| `Sales Invoices` | Pri faktúre, ktorá bola pred začiatkom čiastočne zaplatená: faktúru a údaj `Partial payment` |
| `Purchase Invoices` | To isté pri dodávateľských faktúrach |
| `Inventory Items` | Množstvá a údaj `Average cost` pre každú položku |
| `Fixed Assets` | Údaje `Acquisition cost` a `Accumulated depreciation` pre každý majetok |
| `Intangible Assets` | Obstarávaciu cenu a oprávky |
| `Investments` | Množstvo a údaj `Market price` |
| `Employees` | Či je zostatok `Debit` alebo `Credit`, a sumu |
| `Capital Accounts` | `Debit` alebo `Credit` a sumu |
| `Special Accounts` | `Debit` alebo `Credit` a sumu |
| `Balance Sheet Accounts` | Pri účtoch, ktoré ste vytvorili sami: `Debit` alebo `Credit` a sumu |
| `Exchange Rates` | Kurz každej cudzej meny k začiatku |

Výnosové a nákladové účty nemajú počiatočné zostatky. Začínajú od nuly.

::: tip Debet alebo kredit?
Aktíva sú debetné. Záväzky a vlastný kapitál sú kreditné. Úver, ktorý dlhujete, je teda kredit. Mzda, ktorú dlhujete zamestnancovi, je kredit. Peniaze, ktoré zamestnanec dlhuje vám, sú debet.
:::

## Bankové účty

Do poľa `Cleared balance` zadajte zostatok uvedený na bankovom výpise ku koncu dňa pred vaším počiatočným dátumom.

Ak šeky, ktoré ste vystavili, alebo vklady, ktoré ste urobili, ešte neboli na výpise, zadajte každý z nich ako bežnú platbu alebo príjem s dátumom, keď vznikol, a nechajte ho ako čakajúci. Pozrite si [Odsúhlasenie bankového účtu](/banking/reconciliation/).

Na kontrolu si pozrite kartu `Bank and Cash Accounts`. Údaj `Cleared balance` by sa mal rovnať výpisu a údaj `Actual balance` zostatku vo vašom starom účtovníctve, pričom rozdiel tvoria údaje `Pending deposits` a `Pending withdrawals`.

## Zákazníci a dodávatelia

Zákazník nemá jeden „otvárací zostatok“. Manager potrebuje vedieť, ktoré faktúry sú nezaplatené, aby bolo možné priradiť k nim platby a aby boli správne výpisy a výkazy o starnutí.

1. Každú faktúru, ktorá bola na začiatku nezaplatená, vytvorte na karte `Sales Invoices` s jej **pôvodným** dátumom vystavenia, dátumom splatnosti a referenciou.
2. Ak bola faktúra čiastočne zaplatená, prejdite na `Settings` → `Starting Balances` → `Sales Invoices`, kliknite na `New Starting Balance`, vyberte faktúru a do poľa `Partial payment` zadajte už prijatú sumu.

To isté urobte pre dodávateľov na karte `Purchase Invoices`.

Zákazník, ktorý vám zaplatil vopred alebo ktorému ste dlhovali vrátenie peňazí, sa zadáva ako dobropis.

::: warning Staré faktúry a tohtoročný zisk
Faktúra s dátumom pred vaším počiatočným dátumom nesie svoj príjem k tomuto skoršiemu dátumu. Ak karta `Summary` zobrazuje celé obdobie bez obmedzenia, tento príjem je zahrnutý v údaji o zisku. Ak ho chcete vynechať, nastavte obdobie Súhrnu na aktuálny účtovný rok: na karte `Summary` kliknite na `Edit`, zaškrtnite `Show balances for specified period` a nastavte dátumy. Pozrite si [Karta Súhrn](/reports/summary/).
:::

## Zásoby

Pre každú položku v časti `Settings` → `Starting Balances` → `Inventory Items`:

1. Vyberte položku v poli `Inventory Item`.
2. Zaškrtnite `Qty on hand` a zadajte množstvo na každom mieste uskladnenia.
3. Ak ste nakúpili tovar, ktorý ešte nedorazil, zaškrtnite `Qty to receive` a zadajte ho podľa dodávateľov. Ak ste predali tovar, ktorý ste ešte neodovzdali, zaškrtnite `Qty to deliver` a zadajte ho podľa zákazníkov.
4. Do poľa `Average cost` zadajte priemernú obstarávaciu cenu za jednotku. Manager zobrazí údaje `Qty owned` a `Total cost`.

Potom k položke pridajte jednotkovú obstarávaciu cenu, aby vaše prvé predaje mali priradené náklady: pozrite si [Oceňovanie zásob](/inventory/costing/).

::: warning Aj staré faktúry hýbu zásobami
Nezaplatená faktúra, ktorú zadáte s pôvodným dátumom, stále započítava svoje skladové položky. Stará predajná faktúra odoberie svoje jednotky zo skladu a stará nákupná faktúra svoje jednotky na sklad pridá, a to nad rámec počiatočného zostatku. Počiatočné množstvo položky je teda množstvo **pred** týmito faktúrami:

- k tomu, čo ste spočítali, pripočítajte jednotky zo starých nezaplatených predajných faktúr a
- vynechajte jednotky zo starých nezaplatených nákupných faktúr.

Ak už bol tovar odovzdaný alebo prijatý, zaškrtnite na starej faktúre `Also acts as delivery note` alebo `Also acts as goods receipt`. Potom skontrolujte, či sa údaj `Qty on hand` na karte `Inventory Items` rovná tomu, čo bolo k vášmu počiatočnému dátumu skutočne na regáli.
:::

## Dlhodobý majetok

Každý majetok najprv vytvorte na karte `Fixed Assets`. Potom v časti `Starting Balances` → `Fixed Assets` zadajte jeho pôvodnú obstarávaciu cenu do poľa `Acquisition cost` a oprávky do počiatočného dátumu do poľa `Accumulated depreciation`. Rozdielom je jeho zostatková cena.

## Všetko ostatné v súvahe

Úvery, dlžná daň, výdavky budúcich období, náklady budúcich období: vytvorte účet v rozvrhu účtov a potom zadajte jeho zostatok v sekcii `Balance Sheet Accounts`.

Pri účte `Tax payable` je najjednoduchšie zadať to, čo ste na začiatku dlhovali daňovému úradu, ako kredit na tomto účte.

## Ako sa to vyrovná

Každý počiatočný zostatok automaticky zaúčtuje svoju druhú stranu na účet `Retained earnings`. Nikdy nezadávate vyrovnávaciu sumu a nič nie je „nevyvážené“, kým ste v polovici práce.

Keď zadáte všetko, účet `Retained earnings` sa rovná aktívam mínus záväzky mínus kapitál vlastníkov k začiatku, a tak to má byť.

## Skontrolujte si prácu

1. Otvorte `Reports` → `Balance Sheet` a vytvorte výkaz s dátumom dňa pred vaším počiatočným dátumom.
2. Porovnajte ho riadok po riadku so záverečnou súvahou z vášho starého systému.
3. Porovnajte súčet účtu `Accounts receivable` s vaším starým zoznamom nezaplatených zákazníckych faktúr a účtu `Accounts payable` s nezaplatenými dodávateľskými faktúrami.

Ak sa účet `Retained earnings` líši od starého systému, niečo chýba alebo je zadané na nesprávnej strane, prípadne stará súvaha nebola vyrovnaná. Nájdite príčinu a opravte príslušný počiatočný zostatok. Neúčtujte opravu na účet `Retained earnings`, aby ste čísla prinútili súhlasiť: chyba sa tým skryje a iný účet zostane nesprávny.

## Ak váš starý systém vie exportovať skúšobnú bilanciu

Použite ju ako kontrolný zoznam. Každý súvahový riadok v nej sa musí dostať do Managera cez niektorú z uvedených sekcií. Výsledkové riadky v skúšobnej bilancii ku koncu roka sú už obsiahnuté v zadržaných ziskoch a nezadávajú sa.

Ak začínate v priebehu roka a chcete mať v Manageri tohtoročné výnosy a náklady k danému dňu, buď zadajte transakcie od začiatku roka, alebo zaúčtujte jeden účtovný zápis s dátumom dňa pred vaším počiatočným dátumom so súčtami každého výnosového a nákladového účtu od začiatku roka, vyrovnaný oproti účtu `Retained earnings`.
