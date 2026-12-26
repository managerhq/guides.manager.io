---
title: "Om betaal te word"
description: "Teken 'n kliënt se betaling teen 'n faktuur aan. Deelbetalings, een betaling vir verskeie fakture, deposito's, en hoe Manager betalings vanself paar."
sourceHash: "1d26f8855b38"
---
Wanneer 'n kliënt 'n faktuur betaal, teken jy 'n kwitansie aan. Die kwitansie gaan na `Accounts receivable`, nie na 'n verkooprekening nie: die verkoop is reeds getel toe jy die faktuur uitgereik het. As jy dit weer as verkope aanteken, word dit twee keer getel.

## Die vinnige manier

1. Maak die faktuur oop met `View`.
2. Klik op `Copy to` → `New Receipt`.
3. Manager vul die kliënt, die rekening, die faktuur en die uitstaande saldo in. Stel die `Date`, kies die rekening in `Received in`, en verander die bedrag as dit 'n deelbetaling is.
4. Klik op `Create`.

## Die lang manier

Op 'n nuwe kwitansie:

1. `Paid by`: `Customer`, en kies die kliënt.
2. Op die lyn, `Account`: `Accounts receivable`.
3. Nog twee velde verskyn. `Customer`: kies die kliënt. `Invoice`: kies die faktuur, of laat dit op `Automatic` staan.
4. Voer die bedrag in.

## Wat dit aan jou rekeninge doen

| Rekening | Debiet | Krediet |
|---|--:|--:|
| Kontant en kontantekwivalente (die bankrekening) | 1,100.00 | |
| Rekeninge ontvangbaar (die kliënt) | | 1,100.00 |

Wins word nie geraak nie.

## Deelbetalings

Voer die bedrag in wat werklik ontvang is. Die faktuur bly `Coming due` of `Overdue` met 'n kleiner `Balance due`. Teken die volgende betaling op dieselfde manier aan.

## Een betaling vir verskeie fakture

Jy kan óf:

- 'n lyn vir elke faktuur byvoeg, elk met `Accounts receivable`, die kliënt, die faktuur en die bedrag vir daardie faktuur; óf
- een lyn gebruik, `Invoice` op `Automatic` laat staan, en Manager die geld laat versprei.

Vanaf 'n verslag `Customer Statements (Unpaid Invoices)` skep `Copy to` → `New Receipt` 'n kwitansie met een lyn vir elke onbetaalde faktuur.

## Outomatiese paring

Wanneer geld aan 'n kliënt gekrediteer word sonder dat 'n faktuur genoem word, pas Manager dit vir jou toe:

1. Dit neem die kliënt se onbetaalde fakture in volgorde van **vervaldatum**, die vroegste eerste. Fakture wat op dieselfde dag verval, gaan in volgorde van verwysing.
2. Dit betaal die eerste een af en dra dan wat oorbly na die volgende een oor.
3. Enigiets wat oorbly wanneer alle fakture betaal is, bly as 'n krediet op die kliënt se rekening en word deur hul volgende faktuur gebruik.

As jy 'n faktuur op die lyn noem, geld dit vir daardie bedrag in plaas van die outomatiese paring.

Probeer dit. Die kliënt hieronder het drie onbetaalde fakture. Voer 'n ontvangde bedrag in en kyk waarheen dit gaan. Gebruik dan die knoppie “+ Voeg by” bo-aan om 'n faktuur op die kwitansielyn te noem.

<div data-widget="allocation"></div>

Dieselfde paring geld vir kredietnotas waarop geen faktuur gekies is nie, en aan die aankoopkant vir betalings wat jy aan verskaffers maak.

::: tip Wanneer om die faktuur te noem
Laat dit outomaties wanneer die kliënt eenvoudig betaal wat hulle skuld, die oudste eerste. Noem die faktuur wanneer die kliënt vir jou sê watter een hulle betaal, veral as hulle 'n ouer een betwis.
:::

## Deposito's en vooruitbetalings

'n Kliënt betaal voordat jy gefaktureer het.

1. Teken die kwitansie aan na `Accounts receivable` → die kliënt. Daar is geen faktuur om te kies nie.
2. Die kliënt se `Status` word `Overpaid` en hul saldo is negatief: jy skuld hulle goedere of hul geld terug.
3. Wanneer jy die faktuur uitreik, word die deposito outomaties daarop toegepas.

Tot dan is die geld nie inkomste nie. Dit is in jou bankrekening, maar jy skuld die kliënt daarvoor.

Dinge om dop te hou:

- **Moenie 'n `Item` op die depositolyn kies nie**, selfs al is die deposito vir goedere. 'n Item sou 'n verkoop aanteken. Die verkoop word later deur die faktuur aangeteken.
- **Belasting.** 'n Deposito dra gewoonlik geen `Tax Code` nie, want niks is nog gelewer nie. Sommige belastingowerhede belas wel deposito's by ontvangs. Gaan die reël na wat by jou geld.
- **Iemand anders betaal die deposito.** Stel `Paid by` op `Other` en tik die betaler se naam in. Op die lyn `Accounts receivable` kan jy dan enige kliënt kies.
- **Die deposito word net deur 'n faktuur gebruik.** As jy die verkoop later as 'n gewone kwitansie na 'n inkomsterekening aanteken, bly die deposito onaangeraak op die kliënt se rekening. Reik 'n faktuur vir die verkoop uit, en teken 'n kwitansie daarteen aan vir die deel wat die deposito nie gedek het nie.
- **Die kliënt het ouer onbetaalde fakture.** 'n Deposito wat so aangeteken word, word eerste op hulle toegepas, die oudste vervaldatum eerste, wat dalk nie is wat julle ooreengekom het nie. Om dit te voorkom, hou die deposito uit `Accounts receivable` soos hierna beskryf.

### Hou 'n deposito apart

As 'n deposito nie deur ander fakture ingesluk mag word nie, of as jy wil hê deposito's moet as hul eie syfer op die balansstaat verskyn, hou dit in 'n [spesiale rekening](/assets/special-accounts/).

1. Skep 'n spesiale rekening vir die kliënt se deposito, in 'n kontrolerekening onder laste soos “Kliëntedeposito's gehou”.
2. Teken die kwitansie na daardie spesiale rekening aan in plaas van na `Accounts receivable`. Die kliënt se fakture bly onbetaal en die spesiale rekening wys wat jy hou.
3. Wanneer jy die werk faktureer, voeg 'n lyn vir dieselfde spesiale rekening by die faktuur, met die deposito as 'n negatiewe bedrag. Die faktuurtotaal is wat die kliënt nog moet betaal, en die spesiale rekening keer terug na nul.

::: example
'n Kliënt met twee onbetaalde fakture betaal 5,000 as 'n deposito op 'n nuwe bestelling. As dit na `Accounts receivable` aangeteken word, sou die 5,000 die twee ou fakture afbetaal. As dit na die spesiale rekening aangeteken word, bly die ou fakture verskuldig. Die bestelling word later teen 12,000 gefaktureer met 'n tweede lyn van −5,000 na die spesiale rekening, dus vra die faktuur 7,000.
:::

Dit is opsioneel. Vir die meeste besighede is die eenvoudige manier hierbo genoeg.

## Oorbetalings

As 'n kliënt meer betaal as wat hulle skuld, teken aan wat jy ontvang het. Die ekstra bly as 'n krediet op hul rekening. Los dit vir die volgende faktuur of [betaal dit terug](/sales/credit-notes/).

## Wanneer die paring jou verras

### 'n Nuwe faktuur is reeds gedeeltelik betaal

Jy skep 'n faktuur en sy `Balance due` is dadelik laer as sy totaal. Die kliënt het 'n krediet op hul rekening gehad, en Manager het dit gebruik. Gewoonlik is dit reg: jy behoort nie 'n kliënt te vra vir geld wat jy reeds hou nie.

As jy nie 'n krediet verwag het nie, vind uit waar dit vandaan kom:

1. Klik op die faktuur se `Balance due`. Die lys wys watter kwitansie of kredietnota toegepas is.
2. Vir die volle prentjie, klik op die kliënt se `Accounts receivable`-syfer op die oortjie `Customers`, of skep 'n verslag `Customer Statements (Transactions)` vir hulle.

Die gewone oorsake:

| Oorsaak | Oplossing |
|---|---|
| Die kliënt het werklik te veel of vooruit betaal | Niks. Dit is korrek |
| 'n Kwitansie is teen die verkeerde kliënt aangeteken | Wysig die kwitansie en kies die regte kliënt |
| 'n Kwitansie of kredietnota wat vir een faktuur bedoel was, is op `Automatic` gelaat, en daardie faktuur was nie die oudste nie | Wysig dit en kies die faktuur |

### 'n Faktuur wys `Overpaid`

Meer is op die faktuur toegepas as sy totaal, dus is sy `Balance due` negatief. Klik op die `Balance due` om alles te sien wat daarop toegepas is, en wysig dan die transaksie wat verkeerd is.

| Oorsaak | Oplossing |
|---|---|
| Die kliënt het meer as die faktuur betaal | Wysig die kwitansie en verdeel dit in twee lyne: die faktuurbedrag met die faktuur gekies, en die res met `Invoice` op `Automatic` gelaat. Die res gaan na hul ander onbetaalde fakture of bly as 'n krediet |
| 'n Kwitansie noem die verkeerde faktuur | Wysig die kwitansie en kies die regte een |
| 'n Kredietnota noem 'n faktuur wat reeds betaal was | Niks is verkeerd met die kliënt se saldo nie. Om die krediet na ander fakture te laat skuif, wysig die kredietnota en maak `Sales Invoice` skoon |
| Jy het 'n faktuur op een kwitansie genoem en die kliënt het 'n ander een bedoel | Sien die voorbeeld |

::: example Die verkeerde faktuur genoem
'n Kliënt het twee onbetaalde fakture: 'n ouer een vir 5,000 en 'n nuwer een vir 150.

1. Hulle betaal 150 sonder om te sê waarvoor dit is. Jy teken dit teen die ouer faktuur aan, wat nou 4,850 verskuldig wys.
2. Hulle betaal 5,000 en sê dit is vir die ouer faktuur. Jy teken dit so aan.

Die ouer faktuur is nou met 150 `Overpaid` en die nuwer een wys steeds 150 verskuldig, al skuld die kliënt niks. Die eerste kwitansie was die fout. Wysig dit en maak die veld `Invoice` skoon. Manager skuif die 150 na die faktuur wat dit nog nodig het, en albei wys `Paid in full`.
:::

'n Faktuur wat `Overpaid` is, beteken nie dat die kliënt se totaal verkeerd is nie. Die kliënt se `Accounts receivable` is in albei gevalle dieselfde. Dit beteken dat die geld teen die verkeerde dokument staan. Ruim dit op voordat jy state stuur.

## Betaling deur iets anders as geld

| Situasie | Hoe om dit aan te teken |
|---|---|
| Die kliënt het goedere teruggestuur of julle het op 'n vermindering ooreengekom | 'n [Kredietnota](/sales/credit-notes/) |
| Die kliënt het belasting van die betaling teruggehou | [Terughoudingsbelasting](/tax/withholding-tax/) |
| Jy skuld dieselfde party geld as 'n verskaffer en julle kom ooreen om te verreken | 'n Joernaalinskrywing: debiteer `Accounts payable` → verskaffer, krediteer `Accounts receivable` → kliënt |
| Die skuld gaan nooit betaal word nie | Skryf dit af: sien [Joernaalinskrywings](/accountants/journal-entries/) |
| Die bank het 'n fooi van die betaling afgetrek | Twee lyne op die kwitansie: `Accounts receivable` vir die volle faktuurbedrag, en 'n negatiewe lyn na 'n uitgawerekening vir bankkoste vir die fooi |

## Betalings wat in 'n bankinvoer aankom

Wanneer jy 'n bankstaat invoer, kom 'n kliënt se betaling as 'n ongekategoriseerde kwitansie aan. Kategoriseer dit na `Accounts receivable` → die kliënt. 'n [Bankreël](/banking/bank-rules/) kan dit doen vir kliënte wat gereeld betaal.

## Gaan na wie betaal het

- Oortjie `Sales Invoices`: sorteer volgens `Status` of `Days overdue`.
- Oortjie `Customers`: die kolom `Accounts receivable`.
- `Reports` → `Aged Receivables`.
