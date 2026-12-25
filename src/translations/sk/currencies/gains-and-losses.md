---
title: "Kurzové zisky a straty"
description: "Odkiaľ sa berie suma na účte Zisk (strata) z pohybov menových kurzov, aký je rozdiel medzi realizovaným a nerealizovaným ziskom a ako sumu skontrolovať."
sourceHash: "4ab156596423"
---
Ak máte zostatky v cudzej mene, váš výkaz ziskov a strát obsahuje riadok s názvom `Foreign exchange gains (losses)`. Nikdy naň neúčtujete. Táto stránka vysvetľuje, ako k nemu Manager dospeje.

## Výpočet

Zakaždým, keď sa zostavuje výkaz k nejakému dátumu, Manager urobí pre každý bankový účet, zákazníka, dodávateľa, zamestnanca a špeciálny účet v cudzej mene toto:

1. Sčíta zostatok v **cudzej mene** k dátumu výkazu.
2. Sčíta, v akej hodnote je tento zostatok zaznamenaný v **domácej mene**, podľa kurzu, ktorým bola zadaná každá transakcia.
3. Prepočíta zostatok v cudzej mene **záverečným kurzom**: posledným výmenným kurzom platným k dátumu výkazu alebo skôr.
4. Rozdiel medzi bodmi 3 a 2 je zisk alebo strata.

Súvaha vykazuje zostatok v hodnote podľa záverečného kurzu. Zisk alebo strata ide na účet `Foreign exchange gains (losses)`.

Za obdobie ukazuje výkaz ziskov a strát **zmenu** tejto sumy medzi dňom pred začiatkom obdobia a dňom, keď sa obdobie končí.

::: example
Na bankovom účte v eurách je 5,000 EUR. Eurá prišli, keď bol kurz 1.08, takže účtovníctvo ich vedie v hodnote 5,400 USD.

| Dátum výkazu | Záverečný kurz | Hodnota v súvahe | Zisk (strata) k danému dňu |
|---|--:|--:|--:|
| 31. marec | 1.10 | 5,500 | 100 |
| 30. apríl | 1.07 | 5,350 | (50) |

Výkaz ziskov a strát za apríl ukazuje stratu 150: pohyb z +100 na −50.
:::

## Realizované a nerealizované

| | Význam |
|---|---|
| **Nerealizovaný** | Zostatok je stále otvorený. Zisk existuje na papieri a s ďalším kurzom sa zmení |
| **Realizovaný** | Zostatok bol vyrovnaný alebo zmenený na inú menu. Zisk je konečný |

Výkaz ziskov a strát tieto dve časti **neoddeľuje**. `Foreign exchange gains (losses)` je súčet.

Realizovanú časť zobrazíte cez `Reports` → `Realized Currency Gains and Losses`. Výkaz uvádza vyrovnania spolu s údajmi `Acquisition cost`, `Settlement amount` a `Realized Gain`. Nerealizovaná časť je suma z výkazu ziskov a strát mínus súčet tohto výkazu.

::: accountant
Výkaz realizovaných rozdielov spája všetky zostatky **podľa meny**, nie podľa účtu, a každé zníženie tohto spoločného zostatku oceňuje jeho priemerným kurzom. Prevod medzi dvoma účtami v tej istej cudzej mene preto nie je realizáciou. Ak vaše daňové predpisy vyžadujú inú metódu, napríklad metódu FIFO (prvý dnu, prvý von) podľa faktúr, vypočítajte ju mimo Managera.
:::

## Kurz, na ktorom záleží najviac: záverečný kurz

Hodnota každého zostatku v cudzej mene v súvahe závisí od posledného výmenného kurzu platného k dátumu výkazu alebo skôr. Ak je váš posledný kurz eura z januára a zostavíte súvahu k júnu, eurá sa ocenia januárovým kurzom.

Pred zostavením výkazov ku koncu obdobia zadajte kurz k poslednému dňu obdobia. Pozrite [Nastavenie mien](/currencies/setup/).

Ak neexistuje vôbec žiadny kurz, Manager použije počiatočný výmenný kurz, a ak nie je ani ten, použije 1.

## Prečo sa suma mení, keď nič nemením

Lebo sa zakaždým počíta nanovo. Pridaním nového výmenného kurzu sa zmení záverečný kurz pre každý výkaz s rovnakým alebo neskorším dátumom. Je to zámer: takto zostávajú zostatky v aktuálnej hodnote.

Výkazy za minulé obdobie sa nemenia, pokiaľ nepridáte alebo neupravíte kurz s dátumom v tomto období alebo pred ním, alebo neupravíte transakcie v ňom. Zabránite tomu [dátumom uzamknutia](/accountants/lock-date/).

## Kontrola zostatku

1. Na karte `Summary` kliknite na kontrolný účet, napríklad `Accounts receivable`.
2. Kliknite na zostatok zahraničného zákazníka.
3. Zoznam transakcií ukazuje každú sumu v mene zákazníka aj v domácej mene a precenenie ako samostatný riadok.

Nulový zostatok v cudzej mene pri nenulovom zostatku v domácej mene je normálny: táto suma v domácej mene je realizovaný zisk alebo strata z vyrovnaných transakcií.

## Časté problémy

| Príznak | Pravdepodobná príčina |
|---|---|
| Obrovský zisk alebo strata | Pre menu neexistuje výmenný kurz (takže sa použila 1), kurz bol zadaný obrátene alebo bol doklad uložený s nesprávnym kurzom |
| Úplne uhradená faktúra stále vykazuje malý zostatok | Príjem nemal sumu v mene, takže sa použil kurz z tabuľky. Upravte príjem a zadajte sumu v cudzej mene |
| Zostatok bankového účtu v cudzej mene sa v Manageri líši od zostatku v banke | Porovnávajte v **cudzej** mene. Hodnota v domácej mene sa nikdy nebude zhodovať s ničím, čo ukazuje banka |
| Zisky sa objavujú pri účte, o ktorom si myslíte, že je v domácej mene | Má nastavené pole `Currency`. Skontrolujte záznam |

## Účtujem niekedy precenenie účtovným zápisom?

Nie. A neúčtujte ho ani „pre istotu“: Manager by aj tak vykonal vlastné precenenie a zisk by sa započítal dvakrát.
