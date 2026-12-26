---
title: "Predajné faktúry"
description: "Vytvorte faktúru, pochopte každú možnosť vo formulári a naučte sa čítať stavy faktúr."
sourceHash: "dc61139d94e2"
---
Predajná faktúra hovorí zákazníkovi, koľko vám dlhuje a dokedy má zaplatiť. Vo vašom účtovníctve urobí k dátumu vystavenia dve veci: zaznamená výnos a zaznamená, že vám zákazník dlhuje.

::: note Zaplatené na mieste? Faktúru nepotrebujete
Faktúra je pre zákazníka, ktorý platí neskôr. Ak zákazník zaplatí v čase predaja, zaznamenajte namiesto nej príjem a v jeho riadku vyberte účet predaja alebo položku: pozrite [Predaj za hotovosť](/banking/receipts-and-payments/#a-cash-sale). Výnimkou je predaj so zrážkovou daňou, ktorý musí byť faktúrou, aj keď je zaplatený hneď.
:::

Karty `Customers` a `Sales Invoices` zapnite cez `Customize`.

## Vytvorenie faktúry

Otvorte kartu `Sales Invoices` a kliknite na `New Sales Invoice`.

### Horná časť formulára

| Pole | Čo zadať |
|---|---|
| `Issue date` | Dátum faktúry. Výnos sa počíta od tohto dátumu |
| `Due date` | `Immediate`, `Net` s počtom dní od dátumu vystavenia alebo `By` s pevným dátumom |
| `Reference` | Číslo faktúry. Zaškrtnite `Automatic reference` a Manager použije číslo nasledujúce po najvyššom už použitom. Z existujúcich referencií sa čítajú len číslice, preto sa pri automatickom číslovaní vyhnite predponám, ako je INV-: pozrite [Zoznamy a hromadné nástroje](/customize/lists-and-bulk-tools/#reference-numbers) |
| `Customer` | Komu fakturujete. Vyplnia sa jeho platobné podmienky a fakturačná adresa |
| `Sales Quote`, `Sales Order` | Nepovinné prepojenia na ponuku alebo objednávku, z ktorej táto faktúra vznikla. Zobrazia sa po výbere zákazníka |
| `Billing address` | Od zákazníka. Pre túto faktúru ju môžete zmeniť |
| `Exchange rate` | Len pri zákazníkoch v cudzej mene |
| `Description` | Nepovinný nadpis celej faktúry |

### Riadky

| Stĺpec | Čo zadať |
|---|---|
| `Item` | Skladová položka, mimoskladová položka alebo set. Jej výberom sa vyplní popis, cena, účet a daňový kód |
| `Account` | Výnosový účet pre riadok. Vyplní sa, ak ste vybrali položku |
| `Description` | Čo účtujete |
| `Qty` | Množstvo |
| `Unit price` | Cena za jeden kus |
| `Discount` | Zobrazuje sa, ak zapnete stĺpec so zľavou. Percento alebo suma |
| `Tax Code` | Zobrazuje sa, keď máte daňové kódy |
| `Project`, `Division` | Zobrazujú sa, ak ich používate |

Súčet riadka = `Qty` × `Unit price` − `Discount`. Ďalšie riadky pridáte kliknutím na `Add line`.

Zľava zadaná v stĺpci `Discount` sa neúčtuje na vlastný účet. Zmenší riadok, takže sa zaznamená nižší výnos, presne tak, ako keby ste napísali nižšiu cenu. Ak chcete poskytnuté zľavy vidieť vo svojich účtoch ako samostatný údaj, pridajte namiesto toho osobitný riadok: vyberte účet, napríklad „Poskytnuté zľavy“, opíšte zľavu a zadajte ju ako zápornú hodnotu do poľa `Unit price`.

Položky nepotrebujete. V jednoduchej firme stačí napísať popis, vybrať účet predaja a zadať cenu. Položky šetria písanie, keď opakovane predávate to isté: pozrite [Mimoskladové položky](#non-inventory-items) nižšie.

### Možnosti

Pod riadkami je zoznam zaškrtávacích políčok. Každé zapína pre túto faktúru jednu funkciu.

| Možnosť | Čo robí |
|---|---|
| `Column` → `Line number`, `Description`, `Discount` | Zobrazí tieto stĺpce |
| `Amounts are tax inclusive` | Ceny, ktoré ste zadali, už obsahujú daň. Ak nie je zaškrtnuté, daň sa pripočíta k cene |
| `Rounding` | Zaokrúhli celkovú sumu faktúry. Rozdiel ide na účet `Rounding expense` |
| `Withholding tax` | Pre zákazníkov, ktorí musia pri platbe zraziť daň. Pozrite [Zrážková daň](/tax/withholding-tax/) |
| `Early payment discount` | Ponúkne zľavu pri zaplatení do určitého počtu dní |
| `Late payment fees` | Účtuje mesačné percento pri oneskorenej platbe. Pozrite [Poplatky za oneskorenú platbu a zľavy za skorú platbu](/sales/late-fees-and-discounts/) |
| `Total amount in base currency` | Pri faktúrach v cudzej mene vytlačí celkovú sumu aj vo vašej vlastnej mene |
| `Custom title` | Nahradí slovo „Faktúra“ v hlavičke, napríklad textom „Daňový doklad“ |
| `Custom theme` | Použije iný vzhľad. Pozrite [Témy a päty](/customize/themes-and-footers/) |
| `Hide` → `Due date`, `Balance due` | Vynechá tieto údaje na vytlačenej faktúre |
| `Show item images`, `Show tax amount column` | Pridá ich na vytlačenú faktúru |
| `Also acts as delivery note` | Pri faktúrach so skladovými položkami: tovar touto faktúrou opúšťa váš sklad. Pozrite [Množstvá, ktoré Manager sleduje](/inventory/quantities/) |
| `Footers` | Text v dolnej časti, napríklad bankové spojenie |
| `Closed invoice` | Na existujúcich faktúrach. Skryje faktúru zo zoznamov, v ktorých sa vyberá faktúra |

Kliknite na `Create`. Zobrazí sa hotová faktúra.

::: tip Nastavte to raz
Ak na každej faktúre zaškrtávete rovnaké možnosti, nastavte ich ako predvolené. V zozname `Sales Invoices` kliknite na `Form Defaults`, vyplňte formulár tak, ako má vyzerať nová faktúra na začiatku, a kliknite na `Update`. Zvyčajne sa takto nastavuje automatické číslovanie, platobné podmienky a päty. Pozrite [Zoznamy a hromadné nástroje](/customize/lists-and-bulk-tools/).
:::

## Vytvorenie z existujúceho dokladu

Faktúru zriedka potrebujete písať od začiatku.

| Východisko | Ako |
|---|---|
| Skoršia faktúra na to isté | Otvorte ju a kliknite na `Clone` |
| Ponuka, objednávka alebo dodací list | Otvorte doklad a zvoľte `Copy to` → `New Sales Invoice`. Pozrite [Ponuky a objednávky](/sales/quotes-and-orders/) |
| Nákupná faktúra na tovar, ktorý predávate ďalej | Otvorte ju a zvoľte `Copy to` → `New Sales Invoice`. Riadky sa prenesú s vašimi predajnými cenami. Vyberte zákazníka |
| Fakturovateľný čas a výdavky | Zo stĺpca `Uninvoiced` na karte `Customers`. Pozrite [Fakturovateľný čas a výdavky](/sales/billable-time/) |

::: tip Aktualizácia starej ceny
Klonovaná alebo skopírovaná faktúra preberá ceny dokladu, z ktorého vznikla. Ak ste odvtedy zmenili cenu položky, vymažte v riadku pole `Item` a vyberte tú istú položku znova. Manager vyplní aktuálnu cenu položky spolu s jej obvyklým popisom, množstvom a daňovým kódom, preto ich potom skontrolujte. Funguje to v každom formulári, ktorý má položky.
:::

## Odoslanie faktúry

Na obrazovke zobrazenia faktúry:

- `Print` ju vytlačí.
- `PDF` ju stiahne.
- `Email` ju odošle ako prílohu PDF, keď je nastavený [e-mail](/customize/email/).

## Čo faktúra robí s vašimi účtami

Faktúra na 1,000 plus 10 % daň:

| Účet | Debet | Kredit |
|---|--:|--:|
| Pohľadávky (zákazník) | 1,100.00 | |
| Predaj | | 1,000.00 |
| Splatná daň | | 100.00 |

Ak riadky obsahujú skladové položky, náklady na tento tovar sa k tomu istému dátumu presunú z účtu `Inventory on hand` na účet `Inventory - cost`. Pozrite [Oceňovanie zásob](/inventory/costing/).

## Stavy

Stĺpec `Status` vám povie, ako je na tom každá faktúra.

| Stav | Význam |
|---|---|
| `Coming due` | Nezaplatená, dátum splatnosti ešte neuplynul |
| `Overdue` | Nezaplatená, dátum splatnosti už uplynul |
| `Paid in full` | Nezostáva nič na úhradu |
| `Overpaid` | K faktúre bolo prijaté viac, než je jej celková suma |

Stĺpec `Balance due` ukazuje, čo je ešte nezaplatené. Kliknutím naň zobrazíte platby a dobropisy započítané na faktúru. Stĺpce `Days to Due Date` a `Days overdue` vám pomôžu zoradiť faktúry podľa naliehavosti.

Zaznamenanie platby opisuje návod [Prijímanie platieb](/sales/getting-paid/).

## Zmena alebo zrušenie faktúry

- **Chyba, kým zákazník na faktúru ešte nereagoval:** cez `Edit` faktúru upravte a opravte.
- **Zákazník ju už má:** faktúru ponechajte a vystavte [dobropis](/sales/credit-notes/), aby vaše aj jeho záznamy obsahovali rovnaké doklady.
- **Vytvorená omylom:** `Edit`, potom `Delete`. Faktúru, ku ktorej je priradená platba, nemožno vymazať, kým sa platba nezmení.

Ak má faktúra dátum v uzamknutom období, pozrite [Dátum uzamknutia](/accountants/lock-date/).

## Mimoskladové položky

Ak opakovane fakturujete tie isté služby, vytvorte ich raz v časti `Settings` → `Non-inventory Items`. Každá má názov, predvolený popis, predajnú cenu, výnosový účet a daňový kód. Výberom položky v riadku sa vyplnia všetky tieto údaje.

Mimoskladová položka nemá množstvo na sklade ani náklady. Na tovar, ktorý držíte na sklade, použite [skladové položky](/inventory/basics/).

## Opakujúce sa faktúry

Pre zákazníka, ktorému každý mesiac fakturujete rovnakú sumu, nastavte opakujúcu sa predajnú faktúru v časti `Settings` → `Recurring Transactions`, alebo otvorte existujúcu faktúru a použite `Copy to` → `New Recurring Sales Invoice`. Pozrite [Opakujúce sa transakcie](/customize/recurring-transactions/).

## Užitočné výkazy

| Výkaz | Zobrazuje |
|---|---|
| `Aged Receivables` | Nezaplatené faktúry podľa veku |
| `Sales Invoice Totals by Customer` | Komu ste za obdobie predali najviac |
| `Sales Invoice Totals by Item` | Čoho ste predali najviac |
| `Sales Invoice Totals by Custom Field` | Predaj zoskupený podľa vášho vlastného poľa, napríklad podľa obchodníka |

Tieto tri výkazy súčtov počítajú len predajné faktúry. Predaj zaznamenaný ako príjem bez faktúry v nich nie je, takže ich súčty môžu byť nižšie než vaše účty predaja.

Výkaz `Sales Invoice Totals by Custom Field` vie zoskupovať podľa vlastného poľa na faktúre, v riadku faktúry, pri zákazníkovi, pri skladovej položke alebo pri mimoskladovej položke. To pokryje väčšinu otázok: predaj podľa obchodníka (pole na faktúre), podľa krajiny (pole pri zákazníkovi), podľa značky (pole pri položke). Predaj, pri ktorom je pole prázdne, sa do výkazu nezahrnie. Pozrite [Vlastné polia](/customize/custom-fields/).
