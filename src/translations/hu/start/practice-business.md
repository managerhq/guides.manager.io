---
title: "Gyakorlás egy tesztcégben"
navTitle: "Gyakorlás egy tesztcégben"
description: "Hozzon létre egy második céget a kísérletezéshez, hogy a hibák semmibe se kerüljenek. Mit érdemes kipróbálni, és hogyan gyakorolhat a valódi könyvelése másolatán."
sourceHash: "08933ee0bd37"
---
A Managert megtanulni, vagy egy addig nem használt funkciót kipróbálni olyan cégben a legbiztonságosabb, amelynek nincs tétje. Minden kiadásban annyi céget tarthat, amennyit csak akar, és mindegyik külön fájl. Amit az egyikben tesz, az a másikra semmilyen hatással nincs.

## Hozzon létre egyet

**Üres tesztcég.** A `Businesses` képernyőn kattintson a `Add Business`, majd az `Create New Business` gombra, és adjon neki olyan nevet, amelyet nem lehet összetéveszteni a valódival, például „Teszt”. Üresen indul, mint minden új cég.

**A valódi cége másolata.** Ez a jobb megoldás, ha azt szeretné látni, hogyan hatna egy változtatás a saját számaira. Készítsen [biztonsági mentést](/admin/backup/) a valódi cégről, importálja, és a másolatot azonnal nevezze át: lásd [Cég másolása](/admin/moving-data/#copy-a-business).

::: warning Tudja, melyikben van
A képernyő bal felső sarkában álló név az a cég, amelyben éppen dolgozik. Ellenőrizze, mielőtt bármit rögzítene, különösen akkor, ha a tesztcég másolat, és ugyanúgy néz ki, mint a valódi.
:::

## Amit érdemes kipróbálni

- Kapcsoljon be egy lapot, amelyben nem biztos, és nézze meg, mivel bővül a program, mielőtt a valódi cégében bekapcsolná. Lásd: [A lapok kiválasztása](/start/tabs/).
- Rögzítsen egy tranzakciót, és nézze meg az `Summary` lapon, mely számlák mozdultak el. Ezután nyissa meg a számot, hogy lássa a mögötte álló könyvelési tételt.
- Figyelje meg, mikor jelennek meg a beépített számlák. Hozzon létre egy befektetett eszközt, rögzítsen számlázható időt, vagy vegyen fel egy adókódot, és közben figyelje a [számlatükröt](/accountants/chart-of-accounts/).
- Jelölje be az `Summary` lapon az `Show balances on cash basis` lehetőséget, és hasonlítsa össze. Lásd: [Az Összesítés lap](/reports/summary/).
- Állítson össze egy csoportokra tagolt számlatükröt, mielőtt elkötelezné magát mellette.
- Tervezzen egy [egyéni mezőt](/customize/custom-fields/) vagy egy [témát](/customize/themes-and-footers/), és nézze meg a vele készülő bizonylatokat.
- Próbáljon el egy [kötegelt műveletet](/customize/lists-and-bulk-tools/) vagy egy bankszámlakivonat-importálást, mielőtt valódi adatokon futtatná.
- Gyakorolja a biztonsági mentés készítését és visszaállítását.

## Tippek

- Minden lépés után nézze meg az `Summary` lapot. Így tanulható meg a leggyorsabban, mit csinálnak az egyes tranzakciófajták.
- Kevés tranzakcióval dolgozzon. Egy számla és egy pénzbevétel világosan megmutatja a hatást. Ötven elrejti.
- Töröljön ki egy tranzakciót, és figyelje, ahogy a számok visszaállnak.

## Amikor végzett

Távolítsa el a tesztcéget a `Businesses` képernyőn a `Remove Business` gombbal, vagy tartsa meg a következő alkalomra. Lásd: [Cég eltávolítása](/admin/backup/#removing-a-business).
