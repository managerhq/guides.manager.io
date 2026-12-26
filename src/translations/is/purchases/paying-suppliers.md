---
title: "Greiðslur til birgja"
description: "Skráðu greiðslu reikninga frá birgjum, hlutagreiðslur, fyrirframgreiðslur og jöfnun á móti kröfum."
sourceHash: "f6985db32757"
---
Þegar þú greiðir reikning frá birgi skráir þú greiðslu á lykilinn `Accounts payable`. Kostnaðurinn var talinn þegar þú skráðir innkaupareikninginn, svo greiðslan má ekki fara aftur á gjaldalykil.

## Fljótlega leiðin

1. Opnaðu innkaupareikninginn með `View`.
2. Smelltu á `Copy to` → `New Payment`.
3. Manager fyllir út birginn, lykilinn, reikninginn og eftirstöðvarnar. Stilltu reitinn `Date` og veldu í reitnum `Paid from` bankareikninginn eða sjóðinn sem greitt er af.
4. Smelltu á `Create`.

## Lengri leiðin

Á nýrri greiðslu:

1. `Payee`: `Supplier`, og veldu birginn.
2. Á línunni, `Account`: `Accounts payable`. Veldu síðan birginn í reitnum `Supplier` og reikninginn í reitnum `Invoice`, eða láttu hann standa á `Automatic`.
3. Sláðu inn fjárhæðina.

## Hvað hún gerir

| Lykill | Debet | Kredit |
|---|--:|--:|
| Viðskiptaskuldir (birgirinn) | 550.00 | |
| Banki (bankareikningurinn) | | 550.00 |

## Margir reikningar í einni greiðslu

Bættu við línu fyrir hvern reikning, eða notaðu eina línu með `Invoice` stillt á `Automatic`. Sjálfvirk jöfnun virkar eins og hjá viðskiptamönnum: peningarnir ganga upp í ógreidda reikninga birgisins í röð eftir gjalddaga. Sjá [Að fá greitt](/sales/getting-paid/) um regluna og dæmi sem þú getur prófað.

Til að greiða allt sem þú skuldar einum birgi, þannig að hver reikningur sé tilgreindur: opnaðu `Reports` → `Supplier Statements (Unpaid Invoices)`, skoðaðu yfirlit birgisins og smelltu á `Copy to` → `New Payment`. Greiðslan hefur eina línu fyrir hvern ógreiddan reikning. Fjarlægðu línurnar sem þú ætlar ekki að greiða, veldu í reitnum `Paid from` bankareikninginn eða sjóðinn sem greitt er af og smelltu á `Create`.

## Hlutagreiðslur

Skráðu það sem þú greiddir. Reikningurinn heldur eftirstöðvunum í `Balance due`.

## Fyrirframgreiðslur

Sumir birgjar vilja fyrirframgreiðslu áður en þeir afhenda.

1. Skráðu greiðslu á `Accounts payable` → birgirinn, án reiknings.
2. Staða birgisins verður `Overpaid`: hann skuldar þér vörur eða peningana.
3. Þegar reikningurinn frá honum berst og þú skráir hann gengur fyrirframgreiðslan sjálfkrafa upp í hann.

Á fyrirframgreiðslunni:

- Ekki velja neitt í reitnum `Item`, jafnvel þótt fyrirframgreiðslan sé vegna birgðavöru. Ekkert hefur enn verið keypt. Vörurnar eru skráðar með innkaupareikningnum.
- Hafðu reitinn `Tax Code` auðan nema skattareglur þínar líti á fyrirframgreiðsluna sjálfa sem skattskylda. Spurðu bókarann þinn ef þú ert ekki viss.

Sama meðferð hentar fyrir staðfestingargjald til hótels, innágreiðslu til veitufyrirtækis eða tryggingu sem leigjandi greiðir leigusala, svo fremi sem birgirinn sendir þér reikning síðar. Fyrirframgreiðslan nýtist eingöngu á móti innkaupareikningi. Venjuleg greiðsla á gjaldalykil lætur hana standa óhreyfða.

## Staðgreiðsluafslættir

Birgir býður 5% afslátt ef þú greiðir innan 10 daga. Þú þiggur hann. Afslátturinn er verðlækkun og Manager þarf að fá að vita af honum, annars standa 5% af reikningnum eftir ógreidd.

Reikningur upp á 300.00 auk 10% skatts er 330.00. Þú greiðir 313.50. Afslátturinn er 16.50.

**Með debetreikningi.** Skráðu [debetreikning](/purchases/debit-notes/) á birginn, með reikninginn valinn í reitnum `Purchase Invoice`:

- Lína: sami gjaldalykill og á reikningnum, eða sérstakur lykill á borð við „Fengnir afslættir“ ef þú vilt sjá hversu mikið þú sparar. `Unit price` 16.50, sama gildi í `Tax Code`, og hakað við `Amounts are tax inclusive`.

Staða reikningsins lækkar í 313.50. Greiddu þá fjárhæð.

| Lykill | Debet | Kredit |
|---|--:|--:|
| Viðskiptaskuldir (birgirinn) | 16.50 | |
| Gjaldalykillinn | | 15.00 |
| VSK til greiðslu | | 1.50 |

**Án debetreiknings.** Settu afsláttinn á greiðsluna sjálfa, sem aðra línu með neikvæðri fjárhæð:

| Lína | Lykill | VSK% | Fjárhæð |
|---|---|---|--:|
| 1 | `Accounts payable` → birgirinn → reikningurinn | | 330.00 |
| 2 | Gjaldalykillinn | 10% | −16.50 |

Greiðslan er samtals 313.50, reikningurinn er greiddur að fullu og bókanirnar eru þær sömu.

Ef línur reikningsins voru með mismunandi skatthlutföllum notar þú eina afsláttarlínu fyrir hvert hlutfall.

::: warning Lækkar afslátturinn skattinn?
Víðast hvar lækkar staðgreiðsluafsláttur verðið og þar með líka skattinn sem þú getur fengið endurgreiddan, eins og hér að ofan. Sums staðar gerir hann það ekki. Slepptu þá skattkóðanum (á skjánum „VSK%“) á afsláttarlínunni. Kannaðu reglurnar sem gilda hjá þér.
:::

## Birgir veitir þér inneign

Ef birgirinn lækkar það sem þú skuldar skráir þú [debetreikning](/purchases/debit-notes/). Ef hann sendir peninga til baka skráir þú innborgun frá birginum á `Accounts payable`.

## Jöfnun á móti stöðu viðskiptamanns

Þegar sami aðili er bæði viðskiptamaður og birgir og þið semjið um að jafna stöðurnar tvær hvora á móti annarri notar þú dagbókarfærslu:

| Lykill | Debet | Kredit |
|---|--:|--:|
| Viðskiptaskuldir → birgirinn | 300.00 | |
| Viðskiptakröfur → viðskiptamaðurinn | | 300.00 |

## Að skipuleggja hvað á að greiða

`Reports` → `Aged Payables` sýnir ógreidda reikninga eftir aldri. Á flipanum `Purchase Invoices` (innkaupareikningar) getur þú raðað eftir dálkinum `Due date` eða `Days overdue`.

## Greiðslur sem berast með innlestri bankayfirlits

Ef þú greiðir í netbanka og lest inn yfirlitið kemur greiðslan inn óflokkuð. Bókaðu hana á `Accounts payable` → birgirinn. [Bókunarregla banka](/banking/bank-rules/) getur séð um það fyrir birgja sem þú greiðir reglulega.
