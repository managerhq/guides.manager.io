---
title: "Laoarvestuse probleemid ja nende lahendamine"
navTitle: "Laoarvestuse probleemid"
description: "Negatiivsed kogused, nulliga võrduv müüdud kaupade kulu, saldo kontol „Negative inventory clearing“ ja kogused, mis kunagi ei vähene."
sourceHash: "2d39c5898243"
---
Enamik laoarvestuse probleeme tuleb ühest kolmest põhjusest: vales järjekorras sisestatud dokumendid, märkeruut „toimib ka“ või aegunud ühikute omahinnad. Sellel lehel on loetletud sümptomid ja igaühe lahendus.

## „Kaupa laos“ ei vähene kunagi (või ei suurene kunagi)

**Sümptom.** Oled müünud kuid ja `Qty on hand` ei ole muutunud. `Qty to deliver` on suur.

**Põhjus.** Sinu müügiarvetel ei ole märgitud `Also acts as delivery note` ja sa ei sisesta saatelehti. Sama asi ostude poolel: `Qty to receive` on suur, sest ostuarvetel ei ole märgitud `Also acts as goods receipt`.

**Lahendus.**

1. Edaspidiseks märgi ruut vahekaartide `Sales Invoices` ja `Purchase Invoices` `Form Defaults` all.
2. Olemasolevate arvete puhul kasuta nendel vahekaartidel funktsiooni `Batch Update`, et märkida ruut kõigil korraga. Vaata [Loendid ja hulgitööriistad](/customize/lists-and-bulk-tools/).

Vaata [Kogused, mida Manager jälgib](/inventory/quantities/).

## Müüdud kaupade kulu on null või kasum tundub liiga suur

**Sümptom.** `Inventory - cost` on null või liiga väike. `Inventory Profit Margin` näitab marginaali, mis on 100% lähedal.

**Põhjus.** Artiklitel ei ole ühiku omahinda või on ühikute omahinnad aegunud.

**Lahendus.** Käivita `Inventory Cost Correction`: `Settings` → `Inventory Unit Costs` → `Inventory Cost Correction`, seejärel `Apply Changes`. Vaata [Laoartiklite omahind](/inventory/costing/).

## „Kogus laos“ (omanduses) või „Kaupa laos“ (füüsiliselt laos) on negatiivne

**Sümptom.** Kogus on alla nulli ja kuvatud punasega.

**Põhjus.** Sinu kirjete järgi oled müünud või väljastanud rohkem, kui oled kunagi ostnud või vastu võtnud. Manager laseb sel juhtuda, sest päriselus sisestatakse müük sageli enne ostu. Tavalised põhjused:

| Põhjus | Lahendus |
|---|---|
| Ostu ei ole veel sisestatud | Sisesta see |
| Ostu kuupäev on müügist hilisem | Paranda kuupäev |
| Ost sisestati teise artikli alla | Ava ost muutmiseks ja vali õige artikkel |
| Müük sisestati kaks korda | Kustuta duplikaat |
| Kaup oli laos juba enne, kui hakkasid Managerit kasutama | Sisesta artiklile algsaldo |
| Ühikud ei klapi: ostetud karpidena, müüdud ükshaaval | Kasuta järjekindlalt ühte ühikut või teisenda tootmistellimusega |

Klõpsa kogusel, et näha tehinguid kuupäevade järjekorras ja leida, kus see esimest korda negatiivseks läks.

::: note Sularahamüük kaubale, mida sul veel ei ole
Laekumine võtab kauba alati kohe riiulilt ära. Kui võtad makse vastu millegi eest, mis on laost otsas, läheb artikkel miinusesse ja veergu `Qty to deliver` ei ilmu midagi, mis tuletaks meelde, et klient ikka veel ootab. Pea ise arvet selle üle, mida võlgned. Või kirjenda müük müügiarvena, millel ei ole märgitud `Also acts as delivery note`, ja selle arve vastu laekumine: kaup on siis näha veerus `Qty to deliver`, kuni selle üle annad.
:::

## Saldo kontol „Negative inventory clearing“

**Sümptom.** Konto nimega `Negative inventory clearing` näitab vahekaardil `Summary` saldot.

**Mis see on.** Kui artikli omanduses olev kogus on null või negatiivne, ei ole riiulil midagi, mida konto `Inventory on hand` saaks hinnata. Artikliga veel seotud maksumus näidatakse selle asemel kontol `Negative inventory clearing`, nii et `Inventory on hand` näitab alati ainult selle kauba väärtust, mis sulle tegelikult kuulub.

Sealne saldo tähendab: nende artiklite kogus on null või väiksem ja nende maksumus ei ole tasaarvestatud.

**Lahendus.**

1. Klõpsa saldol. Manager loetleb asjaomased artiklid.
2. Tegele põhjusega: tavaliselt on see puuduv või hilinenud ost, nagu ülalolevas tabelis.
3. Klõpsa `Recalculate`, et käivitada `Inventory Cost Correction`.

Kui artiklil on jälle laovaru ja selle omahinnad on ümber arvutatud, kaob saldo iseenesest.

Kui väike summa jääb alles artiklile, mida sa enam laos ei hoia, on samal ekraanil nupp `New Journal Entry`. See valmistab ette kande, mis viib valitud saldod kontole `Inventory - cost`.

## „Kulud kokku“ vahekaardil „Laoartiklid“ ei lange bilansiga kokku

**Kontrolli.**

- `Negative inventory clearing`: sealsed summad ei sisaldu kontol `Inventory on hand`.
- Kohandatud kontrollkontod: teisele kontrollkontole määratud artiklid on bilansis teisel real.
- Kuupäevad: vahekaart näitab tänast seisu; sinu bilanss võib olla muu kuupäeva seisuga.

`Reports` → `Inventory Value Summary` võrdleb iga artikli algväärtust, liikumisi ja lõppväärtust.

## Artikli keskmine omahind tundub vale

Klõpsa artikli veeru `Total cost` või `Qty owned` arvul, et loetleda iga tehing koos selle summaga.

| Mida näed | Tähendus |
|---|---|
| Ost, millel on kogus, aga ei ole summat, või summa, aga ei ole kogust | Valesti sisestatud rida. Paranda dokument |
| Välisvaluutas ost kummalise väärtusega | Selle arve vahetuskurss on vale |
| Ostuarve, millel on maksu sisaldavad hinnad, aga ei ole käibemaksu koodi | Maks on arvatud omahinna sisse |
| Lähestikku kuupäevadel on müükide kulu arvestatud väga erinevate ühiku omahindadega | Ühikute omahinnad sisestati käsitsi või on korrigeerimine tegemata. Käivita `Inventory Cost Correction` |

## Muutsin vana ostu ja müüdud kaupade kuluga ei juhtunud midagi

Ühikute omahindu uuendatakse ainult siis, kui käivitad `Inventory Cost Correction`. Käivita see.

Kui periood on lukustatud, selle ühikute omahindu ei muudeta. Vaata [Perioodi lukustamise kuupäev](/accountants/lock-date/).

## Ma ei saa laoartiklit kustutada

Seda on kasutatud vähemalt ühel dokumendil. Manager loetleb need. Selle asemel märgi artiklil `Inactive`: see kaob loenditest, aga selle ajalugu jääb alles.
