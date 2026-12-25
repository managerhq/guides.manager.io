---
title: "Dátum uzamknutia"
description: "Zabráňte tomu, aby sa transakcie v uzavretom období pridávali, menili alebo mazali."
sourceHash: "39a4e0c0ca23"
---
Keďže Manager zostavuje výkazy z vašich dokladov, zmena starého dokladu zmení staré výkazy. Kým je obdobie otvorené, je to užitočné, no len čo ste za obdobie odovzdali výkazy, je to nebezpečné. Dátum uzamknutia chráni uzavreté obdobia.

## Nastavenie

1. Prejdite na `Settings` → `Lock Date`.
2. Zaškrtnite `Lock accounting periods`.
3. Do poľa `Until` zadajte posledný deň obdobia, ktoré chcete chrániť.
4. Kliknite na `Update`.

Kým je dátum uzamknutia nastavený, v hornej časti firmy sa zobrazuje visiaci zámok. Keď naň prejdete myšou, uvidíte dátum. Kliknutím naň prejdete priamo na formulár `Lock Date`.

## Čo blokuje

Transakcie s dátumom **zhodným s dátumom uzamknutia alebo skorším** nemožno:

- vytvoriť,
- vymazať ani
- upraviť spôsobom, ktorý by zmenil účty.

V uzamknutej transakcii stále môžete opraviť veci, ktoré neovplyvňujú čísla, napríklad popis.

Blokuje aj:

- výmenné kurzy a jednotkové obstarávacie ceny zásob s dátumom v uzamknutom období,
- funkciu `Batch Delete` pri uzamknutých transakciách,
- importované riadky bankového výpisu s dátumom zhodným s dátumom uzamknutia alebo skorším, ktoré sa preskočia.

Funkcia `Inventory Cost Correction` prepočítava len dátumy po dátume uzamknutia.

## Kedy ho posunúť

| Kedy | Nastavte dátum uzamknutia na |
|---|---|
| Podali ste daňové priznanie za obdobie | Posledný deň tohto obdobia |
| Váš účtovník dokončil ročnú účtovnú závierku | Dátum konca roka |
| Dokončili a skontrolovali ste mesiac | Posledný deň tohto mesiaca, ak chcete kontrolu po mesiacoch |

## Zmena v uzamknutom období

Ak musíte v uzamknutom období niečo opraviť:

1. Prejdite na `Settings` → `Lock Date` a posuňte dátum späť alebo zrušte zaškrtnutie políčka.
2. Urobte zmenu.
3. Dátum uzamknutia nastavte znova.

Kým je uzamknutie vypnuté, visiaci zámok sa zobrazuje otvorený, aby vám pripomínal, že ho treba znova zapnúť.

Dátum uzamknutia je poistka proti omylom, nie bezpečnostná bariéra: zmeniť ho môže každý, kto môže otvoriť nastavenie `Lock Date`. V serverovej a cloudovej verzii dajte toto povolenie len ľuďom, ktorí ho majú mať. Pozrite si [Používatelia a povolenia](/admin/users-and-permissions/).

::: warning Pred odomknutím sa zamyslite
Ak už čísla za obdobie dostal daňový úrad, banka alebo akcionári, zmena znamená, že účtovníctvo už nezodpovedá tomu, čo bolo vykázané. Často je lepšie urobiť opravu v bežnom období a poznamenať si dôvod.
:::
