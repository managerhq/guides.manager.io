---
title: "Transaksies in buitelandse geldeenhede"
description: "Fakture, kwitansies, betalings en oorplasings waarby 'n buitelandse geldeenheid betrokke is, insluitend die betaling van 'n buitelandse faktuur uit 'n bankrekening in die basisgeldeenheid."
sourceHash: "0b6732fe6993"
---
Om 'n transaksie in 'n buitelandse geldeenheid in te voer is dieselfde as om enige ander een in te voer, met een of twee ekstra velde. Watter velde verskyn, hang af van die geldeenhede van die betrokke partye en rekeninge.

## Dieselfde geldeenheid aan albei kante

'n Eurokliënt betaal in jou eurobankrekening in. 'n Euroverskaffer word daaruit betaal.

Die dokument is in euro. 'n Veld `Exchange rate` verskyn bo-aan.

- Laat dit leeg en Manager vul die jongste koers uit jou tabel `Exchange Rates` op of voor die dokumentdatum in.
- Of tik die werklike koers.

Die koers word op die dokument gestoor en bly daarby. As jy die tabel later verander, verander gestoorde dokumente nie.

Dieselfde geld vir fakture: 'n verkoopsfaktuur aan 'n eurokliënt is in euro en het 'n `Exchange rate`.

## Verskillende geldeenhede: die veld Valutabedrag

Dikwels is die twee kante in verskillende geldeenhede. 'n Eurokliënt betaal, en die geld beland as dollars in jou dollarbankrekening.

Wanneer 'n lyn se rekening aan iemand behoort wie se geldeenheid van die dokument se geldeenheid verskil, verskyn 'n ekstra veld op daardie lyn, met die ander geldeenheid se kode as byskrif. Noem dit die **valutabedrag**.

Jy vul dan albei bedrae in, wat presies die inligting op jou bankstaat en die faktuur is:

| Veld | Vul in |
|---|---|
| Die lyn se bedrag | Wat in die bankrekening beweeg het, in die bankrekening se geldeenheid |
| Die valutabedrag | Wat daarmee vereffen word, in die kliënt of verskaffer se geldeenheid |

Die wisselkoers volg uit die twee bedrae. Jy hoef dit nooit self uit te werk nie.

Dit verskyn op lyne na `Accounts receivable`, `Accounts payable`, `Employee clearing account`, spesiale rekeninge en bankrekeninge.

### Voorbeeld: 'n eurofaktuur wat in 'n dollarrekening inbetaal word

Jy het 'n eurokliënt 1,000 EUR gefaktureer. Jou bank krediteer 1,150 USD.

Op die kwitansie:

- `Received in`: die USD-bankrekening.
- Lyn: `Accounts receivable` → die kliënt → die faktuur.
- Bedrag: 1,150.00.
- Valutabedrag (EUR): 1,000.00.

Die faktuur is ten volle betaal, in euro. Jou bankrekening het met 1,150 dollar gestyg.

### Voorbeeld: betaal 'n euroverskaffer uit 'n dollarrekening

Die verskaffer se faktuur is 2,000 EUR. Jou bank debiteer 2,240 USD.

Op die betaling:

- `Paid from`: die USD-bankrekening.
- Lyn: `Accounts payable` → die verskaffer → die faktuur.
- Bedrag: 2,240.00.
- Valutabedrag (EUR): 2,000.00.

### Voorbeeld: 'n kliënt in die basisgeldeenheid betaal in 'n buitelandse rekening in

'n Dollarkliënt betaal 500 USD van hul faktuur in jou eurorekening in, wat met 455 EUR gekrediteer word.

- `Received in`: die EUR-bankrekening. Bedrag: 455.00.
- Valutabedrag (USD): 500.00.

### As jy die valutabedrag leeg laat

Manager reken om met die tabel `Exchange Rates` op die dokumentdatum. Die resultaat sal selde presies met die faktuur ooreenstem, wat 'n klein saldo daarop laat. Vul die valutabedrag in wanneer jy dit ook al ken.

## Oorplasings tussen jou eie rekeninge

Op 'n [tussenrekening-oorplasing](/banking/transfers/) tussen rekeninge in verskillende geldeenhede verskyn 'n tweede `Amount` langs `Received in`. Vul in wat die een rekening verlaat het en wat in die ander aangekom het.

| Rekeninge | Jy vul in |
|---|---|
| Basisgeldeenheid ↔ buitelandse geldeenheid | Albei bedrae. Die koers volg daaruit |
| Buitelandse ↔ 'n ander buitelandse geldeenheid | Albei bedrae, plus 'n `Exchange rate` vir die geldeenheid waaruit betaal is, sodat die oorplasing in die basisgeldeenheid waardeer kan word |

## Bankkoste en die bank se marge

Jou bank se koers is gewoonlik swakker as die markkoers, en die bank kan 'n fooi hef. Teken aan wat werklik gebeur het: die bedrag wat jou rekening werklik bereik of verlaat het. Die bank se marge beland sonder enige ekstra werk in `Foreign exchange gains (losses)`. 'n Afsonderlike fooi wat op die bankstaat gewys word, is 'n afsonderlike betaling, of 'n tweede lyn op dieselfde een, na 'n rekening vir bankkoste.

## Joernaalinskrywings en uitgawe-eise

Hierdie twee het hul eie veld `Currency`. Kies 'n buitelandse geldeenheid en al die bedrae op die dokument is daarin, omgereken teen die dokument se `Exchange rate`.

## Voorraad en vaste bates wat in 'n buitelandse geldeenheid gekoop is

Voorraad en vaste bates word altyd in die basisgeldeenheid gedra. 'n Buitelandse aankoopsfaktuur word teen sy eie wisselkoers omgereken, en daardie basiswaarde word die item se koste. Dit word nie later herwaardeer nie. Maak seker dat die wisselkoers op so 'n faktuur reg is, want dit bepaal jou koste.

## Druk 'n buitelandse faktuur met 'n totaal in die basisgeldeenheid

Merk op 'n verkoopsfaktuur aan 'n buitelandse kliënt `Total amount in base currency` om die totaal ook in jou eie geldeenheid te druk. Sommige belastingowerhede vereis dit.
