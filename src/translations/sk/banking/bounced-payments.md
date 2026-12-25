---
title: "Vrátené a stornované platby"
description: "Čo robiť, keď sa šek zákazníka vráti nepreplatený alebo keď banka vezme späť vklad, ktorý ste už zaznamenali."
navTitle: "Vrátené platby"
sourceHash: "15e4fd83a520"
---
Zaznamenali ste príjem od zákazníka. Potom sa šek vráti nepreplatený alebo banka vklad stornuje. Zákazník vám stále dlhuje a vaše účtovníctvo to musí ukazovať.

Ktorú z troch opráv použiť, závisí od jedinej otázky: **objavili sa tie peniaze vôbec niekedy na vašom bankovom výpise?**

| Čo sa stalo v banke | Čo urobiť v Manageri |
|---|---|
| Zatiaľ nič. Šek sa predloží znova | Nechajte príjem ako čakajúci |
| Nič. Šek je bezcenný a na váš výpis sa nikdy nedostal | Vymažte príjem |
| Vklad sa na výpise objavil a potom ho banka vzala späť | Zaznamenajte storno ako platbu |

## Nechajte ho ako čakajúci

Tento postup použite, keď je problém dočasný a banka šek prijme znova.

Upravte príjem, v poli `Cleared` nastavte `On a later date` a dátum nechajte prázdny. Príjem má teraz stav `Pending`. Keď šek napokon prejde, zadajte dátum.

Funguje to len pri bankovom účte, ktorý má zaškrtnuté `Can have pending transactions`. Pozrite [Bankové a hotovostné účty](/banking/bank-accounts/).

## Vymažte príjem

Šek, ktorý banka nikdy nepreplatila, je to isté ako žiadna platba. Ak sa na vašom bankovom výpise nikdy neobjavil, príjem vymažte. Faktúra bude opäť neuhradená.

::: warning Nie pri predaji za hotovosť
Ak bol príjem predajom za hotovosť, bez predajnej faktúry, je tento príjem jediným záznamom o predaji a o tovare, ktorý odišiel zo skladu. Jeho vymazaním vymažete predaj. Namiesto toho ho stornujte podľa postupu nižšie.
:::

## Zaznamenajte storno

Ak banka vklad zaznamenala a potom ho vzala späť, na výpise máte dva riadky: peniaze dnu a peniaze von. Vaše účtovníctvo potrebuje oba, inak sa účet nepodarí [odsúhlasiť](/banking/reconciliation/).

Pôvodný príjem ponechajte. Na peniaze, ktoré odišli, zaznamenajte platbu:

| Pole | Čo zadať |
|---|---|
| `Date` | Dátum, keď banka vklad stornovala |
| `Paid from` | Bankový účet |
| `Payee` | `Customer` a vyberte zákazníka |
| `Account` | `Accounts receivable`, potom zákazník a potom tá istá faktúra, ku ktorej bol príjem priradený |
| Suma | Suma šeku |
| `Description` | Napríklad „Šek 1234 vrátený nepreplatený“ |

| Účet | Debet | Kredit |
|---|--:|--:|
| Pohľadávky (zákazník) | 550.00 | |
| Hotovosť a ekvivalenty hotovosti (bankový účet) | | 550.00 |

Faktúra je opäť neuhradená, a ak už uplynul dátum jej splatnosti, zobrazuje sa ako po splatnosti.

Ak importujete bankové výpisy, storno príde samo ako nekategorizovaná platba. Kategorizujte ho rovnakým spôsobom.

### Ak nebola vystavená faktúra

Pri predaji za hotovosť nie je faktúra, ktorú by bolo možné znovu otvoriť, a možno ani záznam zákazníka. Vytvorte zákazníka a potom zaznamenajte platbu na účet `Accounts receivable` a zákazníka, bez faktúry. Predaj a pohyb zásob zostanú, ako boli, a zákazník vám teraz tie peniaze dlhuje.

Keď zaplatí riadne, zaznamenajte príjem na účet `Accounts receivable` a zákazníka. Ak nezaplatí nikdy, odpíšte zostatok ako nedobytnú pohľadávku: pozrite [Účtovné zápisy](/accountants/journal-entries/#write-off-a-bad-debt).

## Poplatok banky

Poplatok, ktorý vám banka za vrátený šek účtuje, je samostatná platba: `Payee` je banka, účet je váš nákladový účet bankových poplatkov.

Ak poplatok prenášate na zákazníka, vystavte naň samostatnú predajnú faktúru. Nepridávajte ho k stornu.
