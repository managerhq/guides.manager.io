---
title: "Laatbetalingsfooie en afslag vir vroeë betaling"
description: "Hef fooie van kliënte wat laat betaal, en beloon dié wat vroeg betaal."
sourceHash: "6f0ed76f5a3a"
---
## Laatbetalingsfooie

'n Laatbetalingsfooi is 'n ekstra heffing op 'n agterstallige faktuur. In Manager is dit 'n klein dokument op sy eie wat bydra tot wat die kliënt op daardie faktuur skuld.

### Stel dit op

1. Skakel die oortjie `Late Payment Fees` aan met `Customize`.
2. Op elke faktuur waarop fooie gehef moet word, merk `Late payment fees` en voer die maandelikse persentasie in. Om dit op elke nuwe faktuur te hê, stel dit in `Form Defaults` vir verkoopsfakture.

### Hef die fooie

Manager voeg nie stilweg fooie by nie. Dit werk uit watter fooie verskuldig is en vra jou.

1. Maak die oortjie `Late Payment Fees` oop. As fooie verskuldig is, wys Manager 'n kennisgewing met die aantal wat hangend is.
2. Maak die lys van hangende fooie oop. Elke ry is 'n agterstallige faktuur met die fooi wat Manager bereken het.
3. Merk dié wat jy wil hef en klik op `New Late Payment Fee`.

Hoe die fooi bereken word:

- Die eerste fooi word verskuldig op die dag ná die faktuur se vervaldatum.
- Elke latere fooi word een maand ná die vorige een verskuldig.
- Die bedrag is die faktuur se uitstaande saldo op daardie tydstip, vermenigvuldig met die maandelikse persentasie.

::: example Fooie word saamgestel
'n Faktuur vir 100.00 hef 1.5% per maand. Die dag nadat dit verval, stel Manager 'n fooi van 1.50 voor en die uitstaande saldo word 101.50. 'n Maand later is dit steeds onbetaal, dus is die volgende fooi 1.5% van 101.50, wat 1.52 is. Elke fooi word bereken op wat verskuldig is, vroeëre fooie ingesluit.
:::

Besonderhede wat die moeite werd is om te weet:

- **Een fooi per faktuur op 'n slag.** As 'n faktuur etlike maande agter is, wys die lys van hangende fooie net sy volgende fooi. Skep dit en die lys wys die een daarna. Herhaal totdat niks meer hangend is nie. Dit is nodig omdat elke fooi van die vorige een afhang.
- **Kort maande.** “Een maand later” hou by die kalender. 'n Fooi gedateer 31 Oktober word gevolg deur 30 November, dan 30 Desember.
- **Die horlosie loop vanaf die jongste fooi op die faktuur**, insluitend een wat jy met die hand ingevoer het. 'n Handmatige fooi wat vandag gedateer is, skuif die volgende outomatiese een na 'n maand van vandag af.
- **'n Betaalde faktuur trek niks verder aan nie.** Fooie hou op wanneer die uitstaande saldo nul bereik.
- 'n Faktuur wat as `Closed invoice` gemerk is, genereer nie meer fooie nie.

::: tip Skik vir minder
As jy op 'n kleiner fooi ooreenkom om 'n ou faktuur betaal te kry, skrap die fooie wat reeds gehef is op die oortjie `Late Payment Fees`, voer die ooreengekome bedrag met die hand as een fooi in, en ontmerk `Late payment fees` op die faktuur sodat geen verdere fooie voorgestel word nie.
:::

Jy kan ook 'n fooi met die hand invoer: `New Late Payment Fee`, dan die `Date`, `Customer`, `Sales Invoice` en `Amount`.

### Wat dit doen

| Rekening | Debiet | Krediet |
|---|--:|--:|
| Rekeninge ontvangbaar (die kliënt, op daardie faktuur) | 15.00 | |
| Laat betalingsfooie (inkomste) | | 15.00 |

Die faktuur se uitstaande saldo styg met die fooi. Die inkomsterekening `Late payment fees` word deur Manager by jou tabel van rekeninge gevoeg. Jy kan dit hernoem of na 'n ander groep skuif onder `Settings` → `Chart of Accounts`.

## Afslag vir vroeë betaling

'n Afslag vir vroeë betaling is 'n aanbod: betaal binne soveel dae en betaal minder.

### Bied dit aan

Merk `Early payment discount` op die faktuur. Voer die afslag as 'n persentasie of 'n bedrag in, en die aantal dae in `If paid within`.

Die aanbod word op die faktuur gedruk. Niks verander nog in jou rekeninge nie, want jy weet nie of die kliënt dit gaan aanvaar nie.

Die dae tel vanaf die faktuur se uitreikdatum. 'n Persentasie word van die faktuurtotaal geneem, belasting ingesluit.

Dit is nie dieselfde as die kolom `Discount` op die lyne nie. 'n Lynafslag verlaag die prys vir almal, dadelik. 'n Afslag vir vroeë betaling is voorwaardelik en dek die hele faktuur.

### Wanneer die kliënt dit aanvaar

Die kliënt betaal die verminderde bedrag betyds. Teken die kwitansie aan vir wat jy werklik ontvang het.

Die faktuur het nou 'n klein saldo oor: die afslag. Manager merk op dat die faktuur binne die afslagtydperk betaal is en lys dit as 'n hangende afslag op die oortjie `Credit Notes`. Maak die lys van hangende afslag oop, merk die faktuur en klik op `New Credit Note`. Die kredietnota vereffen die oorblywende saldo en verminder jou inkomste met die afslag.

Om te kwalifiseer, moes die kliënt teen die sperdatum alles behalwe die afslag betaal het. 'n Kleiner deelbetaling verdien dit nie.

::: example
'n Faktuur vir 300.00 plus 10% belasting beloop 330.00 en bied 5% aan indien dit binne 10 dae betaal word. Die afslag is 16.50.

Die kliënt betaal 313.50 op dag 8. Jy teken 'n kwitansie van 313.50 teen die faktuur aan, wat 16.50 verskuldig laat. Manager lys die faktuur as 'n hangende afslag. `New Credit Note` skep dit:

| Rekening | Debiet | Krediet |
|---|--:|--:|
| Verkope | 15.00 | |
| Belasting betaalbaar | 1.50 | |
| Rekeninge ontvangbaar (die kliënt, op daardie faktuur) | | 16.50 |

Die faktuur is nou `Paid in full`.
:::

Die kredietnota word gedateer op die dag waarop jy dit skep. Dit gebruik dieselfde rekeninge en belastingkodes as die faktuurlyne en versprei die afslag eweredig oor hulle, sodat sowel inkomste as belasting daal.

::: warning Belasting op die afslag
Op die meeste plekke verminder 'n afslag vir vroeë betaling die belasbare prys, en dit is wat die kredietnota doen. Op sommige plekke bly belasting op die volle prys verskuldig. As dit op jou van toepassing is, wysig die kredietnota en verwyder die belastingkode van sy lyne, sodat die hele afslag van inkomste afkom. Vra jou rekenmeester watter reël geld.
:::

### Wanneer die kliënt laat betaal

Hulle skuld die volle bedrag. As hulle tog die verminderde bedrag betaal het, bly die faktuur gedeeltelik onbetaal. Vorder die verskil in of reik met die hand 'n kredietnota daarvoor uit.
