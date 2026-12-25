---
title: "Tagasi lükatud ja tühistatud maksed"
navTitle: "Tagasi lükatud maksed"
description: "Mida teha, kui kliendi tšekk tagastatakse katteta või pank võtab tagasi sissemakse, mille olid juba kirjendanud."
sourceHash: "15e4fd83a520"
---
Kirjendasid kliendilt saadud laekumise. Seejärel tagastatakse tšekk katteta või pank tühistab sissemakse. Klient on sulle endiselt võlgu ja sinu raamatupidamine peab seda näitama.

Milline kolmest lahendusest sobib, sõltub ühest küsimusest: **kas raha jõudis üldse sinu pangakonto väljavõttele?**

| Mis pangas juhtus | Mida Manageris teha |
|---|---|
| Veel mitte midagi. Tšekk esitatakse uuesti | Jäta laekumine ootele |
| Mitte midagi. Tšekk on väärtusetu ega jõudnud kunagi sinu väljavõttele | Kustuta laekumine |
| Sissemakse ilmus väljavõttele ja võeti seejärel tagasi | Kirjenda tühistamine tasumisena |

## Jäta laekumine ootele

Kasuta seda siis, kui probleem on ajutine ja pank võtab tšeki uuesti vastu.

Ava laekumine muutmiseks, vali väljal `Cleared` väärtus `On a later date` ja jäta kuupäev tühjaks. Laekumise staatus on nüüd `Pending`. Kui tšekk lõpuks läbi läheb, sisesta kuupäev.

See toimib ainult pangakontol, millel on märgitud `Can have pending transactions`. Vaata [Panga- ja kassakontod](/banking/bank-accounts/).

## Kustuta laekumine

Tšekk, mida kunagi välja ei makstud, on sama mis maksmata jätmine. Kui see ei ilmunud kunagi sinu pangakonto väljavõttele, kustuta laekumine. Arve on jälle tasumata.

::: warning Mitte sularahamüügi puhul
Kui laekumine oli sularahamüük, mille taga ei ole müügiarvet, on laekumine ainus kirje müügi ja laost väljunud kauba kohta. Selle kustutamine kustutab müügi. Tühista see hoopis nii, nagu allpool kirjeldatud.
:::

## Kirjenda tühistamine

Kui pank kirjendas sissemakse ja võttis selle siis tagasi, on sinu väljavõttel kaks rida: raha sisse ja raha välja. Sinu raamatupidamises peavad olema mõlemad, muidu kontot [saldeerida](/banking/reconciliation/) ei õnnestu.

Jäta algne laekumine alles. Kirjenda kontolt lahkunud raha kohta tasumine:

| Väli | Mida sisestada |
|---|---|
| `Date` | Kuupäev, mil pank sissemakse tühistas |
| `Paid from` | Pangakonto |
| `Payee` | `Customer`, ja vali klient |
| `Account` | `Accounts receivable`, seejärel klient ja siis sama arve, millega laekumine oli seotud |
| Summa | Tšeki summa |
| `Description` | Näiteks „Tšekk 1234 tagastati katteta“ |

| Konto | Deebet | Kreedit |
|---|--:|--:|
| Laekumata müügiarved (klient) | 550.00 | |
| Raha ja raha lähendid (pangakonto) | | 550.00 |

Arve on jälle tasumata ja seda näidatakse tähtaja ületanuna, kui maksetähtaeg on möödas.

Kui impordid pangakonto väljavõtteid, saabub tühistamine iseenesest sidumata tasumisena. Määra sellele konto samal viisil.

### Kui arvet ei olnud

Sularahamüügi puhul ei ole arvet, mida uuesti avada, ja võib-olla pole ka kliendi kirjet. Loo klient ning kirjenda seejärel tasumine kontole `Accounts receivable` ja kliendile, ilma arveta. Müük ja kauba liikumine jäävad nii, nagu olid, ning klient on sulle nüüd selle raha võlgu.

Kui klient maksab korralikult ära, kirjenda laekumine kontole `Accounts receivable` ja kliendile. Kui ta ei maksagi, kanna saldo lootusetu nõudena maha: vaata [Pearaamatu kanded](/accountants/journal-entries/#write-off-a-bad-debt).

## Panga tasu

Tasu, mille pank sinult tagastatud tšeki eest võtab, on eraldi tasumine: `Payee` on pank ja konto on sinu panga teenustasude kulukonto.

Kui nõuad tasu kliendilt sisse, koosta selle kohta eraldi müügiarve. Ära lisa seda tühistamisele.
