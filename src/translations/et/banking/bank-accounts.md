---
title: "Panga- ja kassakontod"
description: "Lisa oma pangakontod, sularahakassad ja krediitkaardid ning saa aru, milliseid saldosid Manager iga konto kohta näitab."
sourceHash: "cf1b30d7cb99"
---
Panga- või kassakonto on Manageris iga koht, kus ettevõte raha hoiab: arvelduskonto, hoiukonto, sularahakassa, väikekulude kassa, makseteenus nagu PayPal või krediitkaart. Manager käsitleb neid kõiki ühtemoodi.

Kui sa pole seda veel teinud, lülita vahekaart `Bank and Cash Accounts` sisse nupuga `Customize`.

## Konto lisamine

1. Ava `Bank and Cash Accounts` ja klõpsa `New Bank or Cash Account`.
2. Täida vorm ja klõpsa `Create`.

| Väli | Mida sisestada |
|---|---|
| `Name` | Nimi, millega sa kontot kutsud, näiteks „ANZ ärikonto“ või „Poe kassa“ |
| `Code` | Lühike kood, kui soovid |
| `Currency` | Kuvatakse ainult siis, kui sul on välisvaluutasid. Baasvaluuta puhul jäta tühjaks |
| `Division` | Kuvatakse ainult siis, kui kasutad osakondi |
| `Control account` | Kuvatakse ainult siis, kui oled pangakontode jaoks loonud kohandatud kontrollkontosid. Selle abil saad näidata krediitkaarti kohustisena: vaata [Kontrollkontod](/accountants/control-accounts/) |
| `International Bank Account Number (IBAN)` | Märgi, kui soovid sisestada IBAN-i |
| `Can have pending transactions` | Märgi kontode puhul, kus makse võidakse kirjendada enne, kui pank selle töötleb. Selgitus on allpool |
| `Credit limit` | Märgi, kui soovid sisestada arvelduskrediidi või kaardi limiidi |
| `Inactive` | Peidab suletud konto loenditest |

Uue konto saldo on null. Kontol juba oleva raha sisestamiseks ava `Settings` → `Starting Balances` → `Bank and Cash Accounts`. Vaata [Algsaldod](/accountants/starting-balances/).

::: note Lisa ainult ettevõttele kuuluvad kontod
Ära lisa isiklikku pangakontot ega isiklikku kaarti, mida kasutatakse ettevõtte jaoks ainult aeg-ajalt. Kirjenda sellega ostetu hoopis [kuluaruandena](/purchases/expense-claims/) (Manageris „Majanduskulude võlad“).
:::

Esimese konto lisamisel tekib sinu kontoplaani kaks kontot: `Cash & cash equivalents`, mis võtab bilansis kokku kõik sinu panga- ja kassakontod, ning `Inter Account Transfers`, mida selgitab juhend [Kontodevahelised ümberkanded](/banking/transfers/).

## Raha sisse, raha välja

Panga- või kassakonto liikumisi kirjendavad kolm vahekaarti:

| Vahekaart | Mida kirjendab |
|---|---|
| `Receipts` | Laekunud raha |
| `Payments` | Makstud raha |
| `Inter Account Transfers` | Ühelt sinu kontolt teisele kantud raha |

Vaata [Laekumised ja tasumised](/banking/receipts-and-payments/).

## Veerud

| Veerg | Tähendus |
|---|---|
| `Uncategorized Receipts`, `Uncategorized Payments` | Imporditud tehingud, millele on veel vaja määrata konto. Nendega tegelemiseks klõpsa arvul |
| `Cleared balance` | Nende tehingute kogusumma, mille pank on töödelnud. See peaks ühtima sinu pangakonto väljavõttega |
| `Pending deposits` | Raha, mille oled kirjendanud laekununa, kuid mida pank pole veel töödelnud |
| `Pending withdrawals` | Maksed, mille oled kirjendanud, kuid mida pank pole veel töödelnud |
| `Actual balance` | `Cleared balance` + `Pending deposits` − `Pending withdrawals`. Nii palju on kontol siis, kui kõik on pangast läbi käinud. See on saldo sinu raamatupidamises |
| `Last Bank Reconciliation` | Konto viimase saldeerimise kuupäev |

Nupuga `Edit columns` saad valida, milliseid veerge näidatakse.

## Ootel ja pangas kajastunud tehingud

Mõni tehing võtab aega. Kirjutad tšeki välja 28. kuupäeval ja tarnija viib selle panka 4. kuupäeval. Võtad reedel vastu kaardimakseid ja raha jõuab sinu kontole esmaspäeval.

Kui kontol on märgitud `Can have pending transactions`, on igal selle konto laekumisel, tasumisel ja ümberkandel väli `Cleared`. Selle sõnaga tähistab Manager tehingut, mille pank on töödelnud ja mis on pangakonto väljavõttel kajastunud.

| Valik | Tähendus |
|---|---|
| `On the same date` | Pank töötles tehingu tehingu kuupäeval |
| `On a later date` | Sisesta kuupäev, mil tehing ilmus pangakonto väljavõttele. Kuni sa veel ootad, jäta kuupäev tühjaks: tehingu staatus on siis `Pending` |

Sinu raamatupidamises läheb tehing arvesse tehingu enda kuupäevast. Pangakonto väljavõttega võrdlemisel läheb see arvesse pangas kajastumise kuupäevast. Just sellel erinevusel põhineb [panga saldeerimine](/banking/reconciliation/).

Sularahakassa puhul jäta `Can have pending transactions` märkimata. Sularaha ei ole kunagi ootel. Märkimata võid selle jätta ka pangakontol, mida täidad ainult väljavõtete importimisega: imporditud tehingud loetakse alati pangas kajastunuks nende enda kuupäeval.

### Kui ootel tehing jõuab panka

Klõpsa vahekaardil `Bank and Cash Accounts` konto real arvul, mis on veerus `Pending deposits` või `Pending withdrawals`. Manager loetleb tehingud, mis on veel ootel. Klõpsa panka jõudnud tehingu juures `Edit` ja sisesta väljavõttel olev kuupäev.

## Kassakontod

Loo kassakonto iga koha jaoks, kus hoiad sularaha: „Poe kassa“, „Väikekulude kassa“. Sularahamüügid kirjenda laekumistena kassasse ja päevakassa panka viimine kontodevahelise ümberkandena kassast pangakontole.

Loe sularaha regulaarselt üle ja võrdle seda Manageris oleva saldoga. Kui need erinevad, kirjenda tasumine (kassas on puudujääk) või laekumine (kassas on ülejääk) kontole, mille nimi on näiteks „Kassa üle- ja puudujäägid“.

## Krediitkaardid

Ettevõttele kuuluv krediitkaart on negatiivse saldoga pangakonto. Ostud on tasumised kaardilt, seega saldo väheneb. Tagasimaksed ja kaardiarve tasumine suurendavad seda uuesti.

1. Lisa kaart pangakontona. Kaardi limiidi sisestamiseks märgi `Credit limit`.
2. Kirjenda iga ost tasumisena kaardilt.
3. Kirjenda kaardiarve tasumine kontodevahelise ümberkandena pangakontolt kaardile.

Kui olid Manageri kasutama hakates kaardil juba võlgu, sisesta kaardi algsaldo negatiivse summana.

Kaarti saab bilansis näidata kahel viisil. Mõlemad on õiged.

| Kus kaarti näidatakse | Kuidas | Milleks sobib |
|---|---|---|
| Konto `Cash & cash equivalents` sees, seda vähendades | Ära tee midagi. See on vaikimisi nii | Näed ühe pilguga, kui palju raha sul pärast kaardivõla tasumist alles jääb |
| Kohustisena | Loo kohustiste alla pangakontode jaoks kohandatud kontrollkonto, näiteks nimega „Krediitkaardid“, ja vali see kaardi väljal `Control account`. Vaata [Kontrollkontod](/accountants/control-accounts/) | Näed eraldi, mis sul on ja mida sa võlgned. Parem, kui sa ei tasu kaardivõlga iga kuu täielikult |

Vahekaardil `Bank and Cash Accounts` on kaardi saldo mõlemal juhul negatiivne. Vahekaardil `Summary` kohustiste all näidatakse sama saldot positiivse võlasummana.

## Väljavõtete importimine käsitsi sisestamise asemel

Kui sinu pank võimaldab väljavõtteid alla laadida, saad need importida ja ridadele kontod määrata, selle asemel et iga laekumist ja tasumist käsitsi sisestada. Vaata [Pangakonto väljavõtete importimine](/banking/import-bank-statements/).
