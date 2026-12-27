---
title: "Dodávatelia"
description: "Pridajte firmy, od ktorých nakupujete na faktúru so splatnosťou, a sledujte, koľko každej z nich dlhujete."
sourceHash: "d66bb6988759"
---
Dodávateľ je v Manageri niekto, kto vám posiela faktúry, ktoré platíte neskôr. Na to, čo platíte hneď na mieste, záznam dodávateľa nepotrebujete: zaevidujte [platbu](/banking/receipts-and-payments/) a meno jednoducho napíšte.

Zapnite kartu `Suppliers` cez `Customize`.

## Pridajte dodávateľa

Otvorte `Suppliers`, kliknite na `New Supplier`, vyplňte formulár a kliknite na `Create`.

| Pole | Čo robí |
|---|---|
| `Name` | Názov dodávateľa |
| `Code` | Nepovinné. Môžete ho písať namiesto názvu |
| `Credit limit` | Najvyššia suma, ktorú vám dodávateľ dovolí dlhovať. Manager ukazuje, koľko ešte zostáva |
| `Currency` | Zobrazí sa, ak máte cudzie meny. Objednávky, faktúry a ťarchopisy pre dodávateľa sú potom v tejto mene |
| `Address` | Tlačí sa na nákupných objednávkach |
| `Email` | Použije sa, keď nákupnú objednávku posielate e-mailom |
| `Division` | Zobrazí sa, ak používate divízie |
| `Control account` | Zobrazí sa, ak ste pre dodávateľov vytvorili vlastné kontrolné účty |
| `Inactive` | Skryje dodávateľa v zoznamoch |

Dodávateľa, ktorý má transakcie, nemožno vymazať, pretože transakcie by o svojho dodávateľa prišli. Namiesto toho zaškrtnite `Inactive`. Neaktívni dodávatelia zostávajú na konci zoznamu `Suppliers`, vyblednutí, a tam ich môžete upraviť a zaškrtnutie znova zrušiť.

Pole `Code` je užitočné nielen na rýchle zadávanie: odlíši dvoch dodávateľov s rovnakým názvom alebo dve objednávajúce oddelenia jednej firmy, ktoré ste nastavili ako samostatných dodávateľov. Ak chcete o dodávateľovi evidovať čokoľvek ďalšie, napríklad kontaktnú osobu, pridajte [vlastné pole](/customize/custom-fields/).

## Ako čítať zoznam

| Stĺpec | Význam |
|---|---|
| `Accounts payable` | Koľko dodávateľovi práve dlhujete, v jeho mene. Kliknutím zobrazíte transakcie |
| `Status` | `Paid`, keď je zostatok nulový, `Unpaid`, keď dlhujete vy jemu, `Overpaid`, keď dlhuje on vám |
| `Available credit` | `Credit limit` mínus `Accounts payable` |
| `Qty to receive` | Tovar, ktorý dodávateľ vyfakturoval, ale ešte neprišiel |
| `Qty awaiting invoice` | Tovar, ktorý prišiel, ale dodávateľ ho ešte nevyfakturoval |
| `Withholding tax payable` | Daň, ktorú ste zrazili z platieb dodávateľovi a ešte ju dlhujete daňovému úradu |
| `Purchase Invoices`, `Purchase Orders`, `Purchase Quotes`, `Debit Notes`, `Goods Receipts`, `Payments` | Počet každého druhu dokladov. Kliknutím ich zobrazíte |

Súčet stĺpca `Accounts payable` je riadok `Accounts payable` vo vašej súvahe.

## Výkazy a veková štruktúra

| Výkaz | Zobrazuje |
|---|---|
| `Aged Payables` | Nezaplatené dodávateľské faktúry podľa toho, ako dlho sú po splatnosti. Použite ho na plánovanie úhrad |
| `Supplier Summary` | Počiatočný zostatok, vyfakturované a zaplatené sumy a záverečný zostatok každého dodávateľa za obdobie |
| `Supplier Statements (Unpaid Invoices)` | Nezaplatené faktúry jedného dodávateľa |
| `Supplier Statements (Transactions)` | Všetko s jedným dodávateľom za obdobie, na porovnanie s výpisom, ktorý vám poslal |

Dodávateľské výkazy slúžia pre vašu vlastnú potrebu. Dodávateľovi sa posielajú len zriedka.

Vo výkaze `Supplier Statements (Transactions)` sú strany Debet a Kredit uvedené z pohľadu toho, čo dlhujete: faktúra je na strane Kredit, pretože dlh zvyšuje, a platba na strane Debet.

Vo výkaze je len to, čo prešlo cez účet `Accounts payable`. Faktúra, ktorú ste zaplatili obyčajnou platbou na nákladový účet, v ňom nie je, ani keď ste dodávateľa vybrali v poli `Payee`.

## Keď dodávateľov vôbec nepotrebujete

Ak každú faktúru platíte hneď, ako príde, môžete karty `Suppliers` a `Purchase Invoices` vynechať a každú faktúru zaevidovať ako platbu na nákladový účet. Prídete o možnosť vidieť, koľko dlhujete, pretože nikdy nič nedlhujete dlho.

Oba spôsoby môžete kombinovať: faktúry pri dodávateľoch, ktorí vám dávajú splatnosť, a obyčajné platby za nákupy v obchode, energie a všetko, čo platíte kartou. Majte na pamäti, že obyčajná platba nespotrebuje zálohu ani preplatok, ktorý u dodávateľa máte, a nie je súčasťou histórie tohto dodávateľa. Na to zadajte nákupnú faktúru a zaplaťte ju.

Dodávateľov a nákupné faktúry používajte, keď:

- faktúry platíte až nejaký čas po ich prijatí,
- chcete, aby sa náklady započítali do mesiaca, do ktorého patria, a nie do mesiaca, v ktorom platíte,
- kupujete zásoby na faktúru so splatnosťou, alebo
- potrebujete zoznam toho, čo dlhujete.
