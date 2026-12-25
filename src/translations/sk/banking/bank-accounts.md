---
title: "Bankové a hotovostné účty"
description: "Pridajte svoje bankové účty, pokladne a kreditné karty a zistite, čo znamenajú zostatky, ktoré Manager pri každom z nich zobrazuje."
sourceHash: "cf1b30d7cb99"
---
Bankový alebo hotovostný účet je v Manageri každé miesto, kde firma drží peniaze: bežný účet, sporiaci účet, pokladňa, príručná pokladňa, platobná služba ako PayPal alebo kreditná karta. Manager s nimi všetkými pracuje rovnako.

Ak ste to ešte neurobili, zapnite kartu `Bank and Cash Accounts` cez `Customize`.

## Pridanie účtu

1. Otvorte kartu `Bank and Cash Accounts` a kliknite na `New Bank or Cash Account`.
2. Vyplňte formulár a kliknite na `Create`.

| Pole | Čo zadať |
|---|---|
| `Name` | Ako účet nazývate, napríklad „Firemný účet v ANZ“ alebo „Pokladňa v predajni“ |
| `Code` | Nepovinný krátky kód |
| `Currency` | Zobrazuje sa, len ak máte cudzie meny. Pri domácej mene nechajte prázdne |
| `Division` | Zobrazuje sa, len ak používate divízie |
| `Control account` | Zobrazuje sa, len ak ste pre bankové účty vytvorili vlastné kontrolné účty. Pomocou neho vykážete kreditnú kartu ako záväzok: pozrite [Kontrolné účty](/accountants/control-accounts/) |
| `International Bank Account Number (IBAN)` | Zaškrtnite, ak chcete zaznamenať IBAN |
| `Can have pending transactions` | Zaškrtnite pri účtoch, kde možno platbu zaznamenať skôr, než ju banka spracuje. Vysvetlenie nájdete nižšie |
| `Credit limit` | Zaškrtnite, ak chcete zaznamenať povolené prečerpanie alebo limit karty |
| `Inactive` | Skryje zrušený účet zo zoznamov |

Nový účet má nulový zostatok. Peniaze, ktoré na ňom už sú, zadáte cez `Settings` → `Starting Balances` → `Bank and Cash Accounts`. Pozrite [Počiatočné zostatky](/accountants/starting-balances/).

::: note Pridávajte len účty, ktoré patria firme
Nepridávajte osobný bankový účet ani osobnú kartu, ktoré sa na firemné účely používajú len občas. To, čo ste nimi zaplatili, zaznamenajte radšej ako [nárok na výdavok](/purchases/expense-claims/).
:::

Pridaním prvého účtu vzniknú vo vašom rozvrhu účtov dva účty: `Cash & cash equivalents`, ktorý v súvahe sčítava všetky vaše bankové a hotovostné účty, a `Inter Account Transfers`, vysvetlený v návode [Prevody medzi účtami](/banking/transfers/).

## Peniaze dnu, peniaze von

Pohyby na bankovom alebo hotovostnom účte zaznamenávajú tri karty:

| Karta | Čo zaznamenáva |
|---|---|
| `Receipts` | Prijaté peniaze |
| `Payments` | Zaplatené peniaze |
| `Inter Account Transfers` | Peniaze presunuté z jedného vášho účtu na druhý |

Pozrite [Príjmy a platby](/banking/receipts-and-payments/).

## Stĺpce

| Stĺpec | Význam |
|---|---|
| `Uncategorized Receipts`, `Uncategorized Payments` | Importované transakcie, ktorým ešte treba priradiť účet. Kliknutím na číslo ich vybavíte |
| `Cleared balance` | Súčet transakcií, ktoré banka spracovala. Mal by sa zhodovať s vaším bankovým výpisom |
| `Pending deposits` | Peniaze, ktoré ste zaznamenali ako prijaté, ale banka ich ešte nespracovala |
| `Pending withdrawals` | Platby, ktoré ste zaznamenali, ale banka ich ešte nespracovala |
| `Actual balance` | `Cleared balance` + `Pending deposits` − `Pending withdrawals`. Toľko bude na účte, keď všetko prebehne. Toto je zostatok vo vašom účtovníctve |
| `Last Bank Reconciliation` | Dátum posledného odsúhlasenia daného účtu |

Cez `Edit columns` si vyberiete, ktoré stĺpce sa zobrazia.

## Čakajúce a zúčtované transakcie

Niektoré transakcie trvajú dlhšie. Šek vypíšete 28. a dodávateľ ho v banke predloží 4. V piatok prijmete platby kartou a peniaze vám na účet prídu v pondelok.

Ak je pri účte zaškrtnuté `Can have pending transactions`, každý príjem, platba a prevod na tomto účte má pole `Cleared`:

| Možnosť | Význam |
|---|---|
| `On the same date` | Banka transakciu spracovala v deň transakcie |
| `On a later date` | Zadajte dátum, keď sa objavila na bankovom výpise. Kým stále čakáte, nechajte dátum prázdny: transakcia má vtedy stav `Pending` |

Vo vašom účtovníctve sa transakcia počíta od svojho vlastného dátumu. Pri porovnávaní s bankovým výpisom sa počíta od dátumu zúčtovania. Práve vďaka tomuto rozdielu funguje [odsúhlasenie bankového účtu](/banking/reconciliation/).

Pri pokladni nechajte `Can have pending transactions` nezaškrtnuté. Hotovosť nikdy nečaká. Nezaškrtnuté ho môžete nechať aj pri bankovom účte, ktorý plníte výlučne importom výpisov: importované transakcie sú vždy zúčtované k svojmu vlastnému dátumu.

### Keď sa čakajúca transakcia zúčtuje

Na karte `Bank and Cash Accounts` kliknite pri danom účte na sumu v stĺpci `Pending deposits` alebo `Pending withdrawals`. Manager vypíše transakcie, ktoré ešte čakajú. Pri tej, ktorá už do banky dorazila, kliknite na `Edit` a zadajte dátum z výpisu.

## Hotovostné účty

Pre každé miesto, kde držíte fyzickú hotovosť, vytvorte hotovostný účet: „Pokladňa v predajni“, „Príručná pokladňa“. Predaj za hotovosť zaznamenávajte ako príjmy do pokladne a odvod tržby do banky ako prevod medzi účtami z pokladne na bankový účet.

Hotovosť pravidelne prepočítavajte a porovnávajte so zostatkom v Manageri. Ak sa líšia, zaznamenajte platbu (manko) alebo príjem (prebytok) na účet, ktorý sa volá napríklad „Manká a prebytky v pokladni“.

## Kreditné karty

Kreditná karta, ktorá patrí firme, je bankový účet so záporným zostatkom. Nákupy sú platby z karty, takže zostatok klesá. Vrátené peniaze a úhrada vyúčtovania karty ho opäť zvyšujú.

1. Pridajte kartu ako bankový účet. Zaškrtnite `Credit limit`, ak chcete zaznamenať limit karty.
2. Každý nákup zaznamenajte ako platbu z karty.
3. Úhradu vyúčtovania karty zaznamenajte ako prevod medzi účtami z bankového účtu na kartu.

Ak ste v čase, keď ste Manager začali používať, už na karte niečo dlhovali, zadajte jej počiatočný zostatok ako zápornú sumu.

Kartu môžete v súvahe vykázať dvoma spôsobmi. Oba sú správne.

| Kde sa karta vykazuje | Ako | Na čo sa hodí |
|---|---|---|
| V rámci účtu `Cash & cash equivalents`, ktorý znižuje | Nerobte nič. Toto je predvolené správanie | Na prvý pohľad vidíte, koľko peňazí vám zostane po úhrade karty |
| Ako záväzok | Vytvorte medzi záväzkami vlastný kontrolný účet pre bankové účty, nazvaný napríklad „Kreditné karty“, a vyberte ho pri karte v poli `Control account`. Pozrite [Kontrolné účty](/accountants/control-accounts/) | Oddelene vidíte, čo máte a čo dlhujete. Lepšie, ak kartu nesplácate celú každý mesiac |

Na karte `Bank and Cash Accounts` je zostatok kreditnej karty záporný v oboch prípadoch. Medzi záväzkami na karte `Summary` sa ten istý zostatok zobrazuje ako kladná dlžná suma.

## Import výpisov namiesto písania

Ak vám banka umožňuje stiahnuť výpisy, môžete ich importovať a riadky kategorizovať, namiesto toho, aby ste každý príjem a platbu zadávali ručne. Pozrite [Import bankových výpisov](/banking/import-bank-statements/).
