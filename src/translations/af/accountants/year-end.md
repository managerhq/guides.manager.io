---
title: "Jaareinde en teruggehoue verdienste"
description: "Manager het geen afsluitingsinskrywing nie. Hoe teruggehoue verdienste werk, wat om aan die einde van 'n finansiële jaar te doen, en 'n kontrolelys."
navTitle: "Jaareinde"
sourceHash: "44fa56712d7b"
---
In baie rekeningkundige stelsels “sluit jy die jaar af”: 'n proses skuif die jaar se wins na teruggehoue verdienste en stel inkomste- en uitgawerekeninge terug op nul. Manager het nie so 'n proses nie, want dit het dit nie nodig nie.

## Hoe dit werk

Elke bedrag wat na 'n inkomste- of uitgawerekening geboek word, word op dieselfde oomblik ook by `Retained earnings` op die balansstaat ingereken.

Dus:

- **Die balansstaat sluit altyd die wins tot op datum in.** Op enige datum is `Retained earnings` alle wins en verlies wat ooit tot op daardie datum aangeteken is, plus enigiets wat direk na `Retained earnings` geboek is.
- **Die inkomstestaat tel net 'n datumreeks op.** Vir 1 Januarie tot 31 Desember toon dit daardie jaar. 'n Nuwe jaar begin by nul omdat jy ander datums vra.

::: owner
Dink aan 'n motor. Die odometer toon elke kilometer wat ooit gery is: dit is teruggehoue verdienste. Die ritmeter toon die kilometers sedert jy laas gekies het om te begin tel: dit is die inkomstestaat. Om 'n nuwe jaar te begin, is om die ritmeter se knoppie te druk. Niks gebeur met die odometer nie.
:::

Op die oortjie `Summary` is `Net profit (loss)` aan die regterkant reeds binne `Retained earnings` aan die linkerkant.

## Wat “oorrol” in Manager beteken

Een ding: verander die datums waarna jy kyk.

1. Klik op die oortjie `Summary` op `Edit`.
2. Merk `Show balances for specified period`.
3. Stel `From` op die eerste dag van die nuwe finansiële jaar.
4. Klik op `Update`.

Vir verslae skep jy 'n nuwe verslag, of kloon verlede jaar s'n en verander die datums.

## Om die jaar se wins afsonderlik van vroeër jare te sien

Die balansstaat toon een syfer vir `Retained earnings`. Om te sien hoe dit saamgestel is, gebruik `Reports` → `Statement of Changes in Equity`. Vir teruggehoue verdienste toon dit die saldo aan die begin van die tydperk, die wins of verlies vir die tydperk, ander bewegings, en die saldo aan die einde.

## Om wins na die eienaars te skuif

Wat met die wins gebeur, hang af van die soort besigheid. Niks hiervan is outomaties nie.

| Besigheid | Wat gewoonlik gebeur | Hoe |
|---|---|---|
| Eenmansaak | Die wins behoort aan die eienaar. Baie laat dit in `Retained earnings`; sommige skuif dit na die eienaar se kapitaalrekening | Joernaalinskrywing: debiteer `Retained earnings`, krediteer `Capital Accounts` → eienaar |
| Vennootskap | Die wins word volgens die ooreenkoms tussen die vennote verdeel | Joernaalinskrywing: debiteer `Retained earnings`, krediteer elke vennoot se kapitaalrekening |
| Maatskappy | Die wins bly in `Retained earnings` totdat 'n dividend verklaar word | Joernaalinskrywing: debiteer `Retained earnings`, krediteer 'n rekening “Dividende betaalbaar” |

Uitgewerkte voorbeelde is in [Joernaalinskrywings](/accountants/journal-entries/).

## 'n Eenvoudiger opstelling vir eenmansake

As jy die enigste eienaar is, is al die wins joune, en so ook alles in `Retained earnings`. Dan kan jy heeltemal sonder kapitaalrekeninge en jaareindoordragte klaarkom.

1. Gaan na `Settings` → `Chart of Accounts`, klik op `Edit` langs `Retained earnings` en herbenoem dit, byvoorbeeld na “Eienaarsekwiteit”.
2. Wanneer jy geld in die besigheid sit, teken die kwitansie teen daardie rekening aan. Wanneer jy geld uithaal, teken die betaling daarteen aan.
3. Gee daardie lyne 'n konsekwente beskrywing, soos “Onttrekkings” en “Fondse bygedrae”.

Die balansstaat het dan 'n enkele lyn onder eienaarsbelang. Om te sien hoeveel jy vanjaar onttrek het, skep 'n `Statement of Changes in Equity` vir die jaar: bewegings op die rekening word volgens beskrywing getotaliseer, dus verskyn al die lyne met die beskrywing “Onttrekkings” as een syfer langs die jaar se wins.

Dit pas net by 'n besigheid met een eienaar. Met vennote of aandeelhouers moet jy elke persoon se deel ken, en dit is waarvoor [kapitaalrekeninge](/assets/capital-accounts/) is.

## Kontrolelys vir die jaareinde

| Stap | Gids |
|---|---|
| Rekonsilieer elke bankrekening met sy staat op die jaareinddatum | [Bankrekonsiliasie](/banking/reconciliation/) |
| Maak `Suspense` en ongekategoriseerde banktransaksies skoon | [Die Opskort-rekening](/accountants/suspense/) |
| Gaan `Aged Receivables` na. Skryf skuld af wat nie betaal sal word nie | [Kliënte](/sales/customers/) |
| Gaan `Aged Payables` na. Kyk of daar verskaffersfakture is wat nog nie ingevoer is nie | [Verskaffers](/purchases/suppliers/) |
| Tel die voorraad. Skryf tekorte af. Voer `Inventory Cost Correction` uit | [Voorraadkosteberekening](/inventory/costing/) |
| Voer die waardevermindering vir die jaar in | [Vaste bates en waardevermindering](/assets/fixed-assets/) |
| Voer toevallings en vooruitbetalings in | [Joernaalinskrywings](/accountants/journal-entries/) |
| Voer wisselkoerse vir die jaareinddatum in, as jy buitelandse geldeenhede het | [Stel geldeenhede op](/currencies/setup/) |
| Vergelyk `Tax payable` met jou belastingopgawes | [Belastingverslae](/tax/tax-reports/) |
| Stel die inkomstestaat, balansstaat en proefbalans op | [Finansiële state](/reports/financial-statements/) |
| Maak 'n rugsteun en bewaar dit | [Rugsteun en herstel](/admin/backup/) |
| Stel die sluitdatum op die jaareinddatum | [Sluitdatum](/accountants/lock-date/) |
| Skuif die tydperk van `Summary` na die nuwe jaar | Hierbo |
