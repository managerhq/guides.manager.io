---
title: "Joernaalinskrywings"
description: "Wanneer om 'n joernaalinskrywing te gebruik, wanneer nie, hoe om die vorm in te vul, en algemene aansuiwerings met uitgewerkte voorbeelde."
sourceHash: "f523927e0799"
---
'n Joernaalinskrywing is die enigste plek in Manager waar jy self debiete en krediete intik. Dit is vir aansuiwerings wat geen ander dokument dek nie.

## Wanneer om een te gebruik, en wanneer nie

Gebruik die oortjie wat vir die doel gemaak is wanneer daar een is. Dit gee jou nommering, statusse, state en verslae wat 'n joernaalinskrywing nie gee nie.

| Moenie 'n joernaalinskrywing gebruik vir | Gebruik eerder |
|---|---|
| Geld wat ontvang of betaal is | `Receipts`, `Payments` |
| Die skuif van geld tussen jou rekeninge | `Inter Account Transfers` |
| Verkope en aankope op krediet | `Sales Invoices`, `Purchase Invoices` |
| Lone | `Payslips` |
| Waardevermindering | `Depreciation Entries` |
| Voorraadverliese | `Inventory Write-offs` |
| Openingsaldo's | `Settings` → `Starting Balances` |

Gebruik 'n joernaalinskrywing vir:

- Toevallings en vooruitbetalings aan die einde van 'n tydperk
- Die regstelling van 'n bedrag wat in die verkeerde rekening geplaas is, wanneer jy nie die oorspronklike kan wysig nie
- Die toewysing van wins aan vennote se kapitaalrekeninge
- Die verklaring van 'n dividend
- Die aanteken van rente wat by 'n lening gevoeg is
- Die afskryf van 'n oninbare skuld
- Herklassifikasie tussen balansstaatrekeninge

## Vul die vorm in

Maak `Journal Entries` oop en klik op `New Journal Entry`.

| Veld | Wat om in te voer |
|---|---|
| `Date` | Die datum waarop die aansuiwering van toepassing is |
| `Reference` | 'n Nommer. Merk `Automatic reference` sodat Manager die inskrywings vir jou nommer |
| `Narration` | Waarom die inskrywing gemaak word. Skryf dit vir die persoon wat dit oor twee jaar lees |
| `Currency` | Net as die inskrywing in 'n buitelandse geldeenheid is |

Elke lyn het:

| Kolom | Wat om in te voer |
|---|---|
| `Account` | Die rekening. Kontrolerekeninge vra na die kliënt, verskaffer, werknemer, bate en so meer |
| `Description` | Opsionele besonderhede vir die lyn |
| `Debit` of `Credit` | Die bedrag, net aan een kant |
| `Tax Code` | Net as die lyn in belastingverslae moet verskyn. Sien [Lyne met 'n belastingkode](#lines-with-a-tax-code) |
| `Project`, `Division` | As jy hulle gebruik en die rekening hulle toelaat |

Klik op `Add line` vir meer lyne. 'n Inskrywing het ten minste twee nodig.

**Debiete moet gelyk wees aan krediete.** Manager toon die verskil as `Out of balance` terwyl jy werk. In die lys toon 'n kolom `Status` óf `Balanced` óf `Unbalanced`. Enige verskil in 'n ongebalanseerde inskrywing word na `Suspense` geboek sodat die boeke as geheel steeds balanseer.

Opsies onder die lyne:

- `Column` → `Item`, `Description`, `Qty`: ekstra kolomme, vir inskrywings wat voorraaditems skuif, soos [om voorraad wat jy vind, by te skryf](/inventory/locations-and-write-offs/#stock-you-find-writing-on).
- `For tax purposes, this is`: of lyne met 'n belastingkode in belastingverslae as verkope of as aankope tel.
- `Cash transaction for cash flow statement purposes`: merk dit as die inskrywing 'n kontantbeweging verteenwoordig.

### Lyne met 'n belastingkode

Op 'n joernaalinskrywing is 'n bedrag met 'n belastingkode altyd die bedrag **met belasting ingesluit**. Manager verdeel dit: die netto deel gaan na die rekening op die lyn en die belastingdeel gaan na die belastingrekening, aan dieselfde kant. Lyne sonder 'n belastingkode word ten volle geboek.

Wanneer enige lyn 'n belastingkode het, verskyn `For tax purposes, this is`. Kies `sale or sale adjustment` of `purchase or purchase adjustment` sodat die belasting aan die regte kant van jou belastingverslae beland.

::: example Om 'n belaste uitgawe na 'n vaste bate te skuif
'n Rak vir 'n nuwe vragmotor het 100.00 gekos, met 10% belasting ingesluit, en is as 'n motorvoertuiguitgawe aangeteken met die belasting teruggeëis. Jou rekenmeester besluit dat die hele 100.00, belasting ingesluit, by die koste van die vragmotor hoort en dat die belasting nie teruggeëis kan word nie.

| Rekening | Belastingkode | Debiet | Krediet |
|---|---|--:|--:|
| Vaste bates teen kosprys → die vragmotor | | 100.00 | |
| Motorvoertuig uitgawes | 10% | | 100.00 |

`For tax purposes, this is` → `purchase or purchase adjustment`. Die vragmotor se koste styg met 100.00. Die uitgawe daal met 90.91, wat in die eerste plek daarna geboek is, en die 9.09 belasting wat teruggeëis is, word omgekeer.
:::

## Uitgewerkte voorbeelde

Die bedrae is voorbeelde. Rekeningname wat nie Manager se ingeboude name is nie, is rekeninge wat jy self sou skep.

### Laat 'n uitgawe toeval

Elektrisiteit wat in Desember gebruik is, 400, sal in Januarie gefaktureer word.

| Rekening | Debiet | Krediet |
|---|--:|--:|
| Elektrisiteit | 400.00 | |
| Opgeloopte uitgawes | | 400.00 |

Gedateer 31 Desember. Wanneer die rekening in Januarie aankom, voer die aankoopsfaktuur teen “Opgeloopte uitgawes” in, in plaas van teen `Electricity`.

### Teken 'n vooruitbetaling aan

Op 1 Oktober het jy 1,200 vir 'n jaar se versekering betaal en die betaling teen “Vooruitbetaalde uitgawes” aangeteken. Op 31 Desember is drie maande opgebruik.

| Rekening | Debiet | Krediet |
|---|--:|--:|
| Versekering | 300.00 | |
| Vooruitbetaalde uitgawes | | 300.00 |

### Skryf 'n oninbare skuld af

'n Kliënt sal nooit faktuur 1042 vir 950 betaal nie.

| Rekening | Debiet | Krediet |
|---|--:|--:|
| Oninbare skulde | 950.00 | |
| Rekeninge ontvangbaar → die kliënt → faktuur 1042 | | 950.00 |

Die faktuur word dan as betaal getoon. Die inkomste bly waar dit eerste aangeteken is, dus toon jou verkoopsyfers steeds die verkoping, en die uitgawe in “Oninbare skulde” kanselleer dit uit.

'n Afskrywing is vir geld wat jy nie kan invorder nie. Teruggestuurde goedere, prysverminderings en waarborgterugbetalings is [kredietnotas](/sales/credit-notes/), nie oninbare skulde nie.

**As die faktuur belasting ingesluit het**, hang die inskrywing af van jou belastingreëls. Vra jou rekenmeester watter een geld. Neem 'n faktuur van 350.00 plus 10% belasting, altesaam 385.00.

*Die belasting is steeds betaalbaar al is jy nooit betaal nie.* Skryf die volle 385.00 sonder 'n belastingkode af. Die 35.00 belasting word deel van jou verlies.

| Rekening | Debiet | Krediet |
|---|--:|--:|
| Oninbare skulde | 385.00 | |
| Rekeninge ontvangbaar → die kliënt → die faktuur | | 385.00 |

*Die belasting kan teruggeëis word.* Voer dieselfde bedrae in, plaas die faktuur se belastingkode op die lyn “Oninbare skulde” en stel `For tax purposes, this is` op `sale or sale adjustment`. Manager boek 350.00 na “Oninbare skulde” en trek 35.00 van `Tax payable` af.

| Rekening | Belastingkode | Debiet | Krediet |
|---|---|--:|--:|
| Oninbare skulde | 10% | 385.00 | |
| Rekeninge ontvangbaar → die kliënt → die faktuur | | | 385.00 |

**As die kliënt tog betaal**, moenie die afskrywing skrap nie. Maak die teenoorgestelde inskrywing op die dag waarop jy daarvan hoor: debiteer `Accounts receivable` vir die kliënt en faktuur, krediteer “Oninbare skulde”, met dieselfde belastingkode as jy een gebruik het. Die faktuur is weer onbetaal en jy teken die kwitansie op die gewone manier daarteen aan.

### Verreken wat 'n kliënt jou skuld teen wat jy hulle skuld

'n Besigheid is sowel jou kliënt as jou verskaffer. Hulle skuld jou 1,000 op 'n verkoopsfaktuur en jy skuld hulle 200 op 'n aankoopsfaktuur. Julle kom ooreen om die een teen die ander te verreken.

| Rekening | Debiet | Krediet |
|---|--:|--:|
| Rekeninge betaalbaar → die verskaffer → die aankoopsfaktuur | 200.00 | |
| Rekeninge ontvangbaar → die kliënt → die verkoopsfaktuur | | 200.00 |

Die bedrag is die kleinste van die twee saldo's. Die aankoopsfaktuur word as betaal getoon en op die verkoopsfaktuur is daar nog 800 om in te vorder.

As verskeie fakture betrokke is, laat `Invoice` op albei lyne op `Automatic`. Manager pas die bedrag eerste toe op die fakture met die vroegste vervaldatums.

'n Joernaalinskrywing is 'n interne rekord met niks om aan die ander party te stuur nie, dus kom skriftelik met hulle oor die verrekening ooreen. As julle eerder dokumente wil uitruil, reik 'n [kredietnota](/sales/credit-notes/) aan hulle as kliënt uit en voer 'n [debietnota](/purchases/debit-notes/) vir hulle as verskaffer in, elk vir die bedrag wat verreken word.

### Voeg rente by 'n lening

Die bank het 85 rente by jou leningsaldo gevoeg.

| Rekening | Debiet | Krediet |
|---|--:|--:|
| Rente-uitgawe | 85.00 | |
| Banklening | | 85.00 |

### Verdeel wins tussen vennote

'n Wins van 60,000 vir die jaar word gelykop tussen twee vennote verdeel.

| Rekening | Debiet | Krediet |
|---|--:|--:|
| Teruggehoue verdienste | 60,000.00 | |
| Kapitaalrekeninge → Vennoot A → Winsaandeel | | 30,000.00 |
| Kapitaalrekeninge → Vennoot B → Winsaandeel | | 30,000.00 |

Sien [Kapitaalrekeninge](/assets/capital-accounts/).

### Verklaar 'n dividend

| Rekening | Debiet | Krediet |
|---|--:|--:|
| Teruggehoue verdienste | 10,000.00 | |
| Dividende betaalbaar | | 10,000.00 |

Wanneer dit later betaal word, is dit 'n betaling teen “Dividende betaalbaar”.

## Herhalende joernaalinskrywings

Vir 'n inskrywing wat jy elke maand maak, soos die vrystelling van 'n vooruitbetaling, stel 'n herhalende joernaalinskrywing op onder `Settings` → `Recurring Transactions`. Sien [Herhalende transaksies](/customize/recurring-transactions/).

## Om 'n inskrywing om te keer

Manager het geen “keer om”-knoppie nie. Om 'n toevalling in die volgende tydperk om te keer, maak die inskrywing met `View` oop, klik op `Clone`, verander die datum en ruil die debiet- en kredietbedrae om.
