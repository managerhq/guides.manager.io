---
title: "Vaste bates en waardevermindering"
description: "Teken toerusting, voertuie en geboue aan, versprei hul koste oor die jare wat jy hulle gebruik, en hanteer die verkoop of afdanking daarvan."
sourceHash: "60f9b8881bfa"
---
'n Vaste bate is iets wat die besigheid koop om etlike jare lank te gebruik: 'n voertuig, 'n masjien, 'n rekenaar, meubels, 'n gebou. Die koste daarvan is nie 'n uitgawe van die jaar waarin jy dit koop nie. Dit word oor die nuttige lewensduur daarvan versprei. Die deel wat elke jaar afgeskryf word, word **waardevermindering** genoem.

::: owner
Jy koop 'n bakkie vir 20,000 en verwag om dit vyf jaar lank te gebruik. As die hele 20,000 teen vanjaar se wins getel word, sou vanjaar verskriklik lyk en die volgende vier te goed, hoewel die bakkie in elke jaar ewe hard gewerk het. Waardevermindering ken 'n deel aan elke jaar toe.
:::

## Die drie rekeninge

| Rekening | Soort | Bevat |
|---|---|---|
| `Fixed assets, at cost` | Bate | Wat jy vir die bates betaal het |
| `Fixed assets, accumulated depreciation` | Bate (negatief) | Alle waardevermindering wat tot dusver afgeskryf is |
| `Fixed assets - depreciation` | Uitgawe | Waardevermindering wat in die tydperk afgeskryf is |

**Boekwaarde** = koste − opgehoopte waardevermindering. Dit is die bedrag waarteen die bate op die balansstaat gewys word.

## 1. Skep die bate

Skakel `Fixed Assets` aan met `Customize`. Klik op `New Fixed Asset`.

| Veld | Wat om in te voer |
|---|---|
| `Item code` | Opsioneel: 'n batenommer |
| `Item name` | Byvoorbeeld “Afleweringsbakkie, ABC-123” |
| `Description` | Opsioneel: reeksnommer, ligging |
| `Depreciation rate` | Persent per jaar. Word deur die werkblad vir waardevermindering gebruik |
| `Division` | As jy afdelings gebruik |
| Kontrolerekeninge | As jy pasgemaaktes geskep het, vir koste en vir opgehoopte waardevermindering |
| `Custom depreciation expense account` | Om hierdie bate se waardevermindering teen 'n ander uitgawerekening te boek |

Daar is geen kosteveld nie. Die koste kom van die transaksie waarmee jy dit gekoop het.

## 2. Teken die aankoop aan

Op die betaling of aankoopsfaktuur vir die bate:

1. Kies op die lyn die rekening `Fixed assets, at cost`.
2. Kies die bate in die veld `Fixed asset` wat verskyn.
3. Voer die bedrag in.

| Rekening | Debiet | Krediet |
|---|--:|--:|
| Vaste bates teen kosprys (Afleweringsbakkie) | 20,000.00 | |
| Kontant en kontantekwivalente | | 20,000.00 |

Die bate se `Acquisition cost` word nou op die oortjie `Fixed Assets` gewys.

Die skep van die bate teken niks in jou rekeninge aan nie. Totdat jy die aankoop invoer, staan dit sonder koste op die oortjie `Fixed Assets`. Watter dokument jy gebruik, hang af van hoe jy betaal het:

| Hoe jy dit gekoop het | Teken aan |
|---|---|
| Dadelik uit 'n bank- of kontantrekening betaal | Betaling |
| Op krediet by 'n verskaffer | [Aankoopsfaktuur](/purchases/purchase-invoices/) |
| Iemand het uit eie sak betaal | [Uitgawe-eis](/purchases/expense-claims/) |
| Met 'n lening wat die verkoper regstreeks betaal het | [Joernaalinskrywing](/accountants/journal-entries/): debiteer `Fixed assets, at cost` → die bate, krediteer die leningsrekening |

::: note Terugbetalings van 'n lening is nie deel van die bate nie
Wanneer 'n lening vir 'n bate betaal, skep eers 'n lasterekening vir die lening. Terugbetalings gaan na daardie leningsrekening, en die rente na 'n uitgawerekening. Hulle verander nie die bate se koste, waardevermindering of boekwaarde nie.
:::

Latere koste wat die bate verbeter, soos 'n nuwe enjin, word op dieselfde manier bygetel. Herstelwerk en diens is gewone uitgawes.

As jy die bate reeds besit het voordat jy met Manager begin het, voer die koste en waardevermindering tot op datum in onder `Settings` → `Starting Balances` → `Fixed Assets`.

## 3. Teken waardevermindering aan

Manager skryf nie outomaties waardevermindering af nie. Jy voer waardevermindering self in, gewoonlik een keer per jaar of een keer per maand.

Skakel `Depreciation Entries` aan. Klik op `New Depreciation Entry`.

| Veld | Wat om in te voer |
|---|---|
| `Date` | Die laaste dag van die tydperk |
| `Reference`, `Description` | Opsioneel |
| Lyne | `Fixed asset` en `Amount` vir elke bate |

| Rekening | Debiet | Krediet |
|---|--:|--:|
| Vaste bates - waardevermindering | 4,000.00 | |
| Vaste bates, opgehoopte waardevermindering (Afleweringsbakkie) | | 4,000.00 |

Manager tel op wat jy invoer. Klik op die oortjie `Fixed Assets` op 'n bate se syfer onder `Depreciation` om elke inskrywing te sien wat daarvoor gemaak is.

::: example Reguitlyn, maandeliks
'n Verpakkingsmasjien kos 10,500 en behoort 10 jaar te hou, wat 120 maande is. Elke maand voer jy 10,500 ÷ 120 = 87.50 in.
:::

### Laat Manager dit bereken

`Reports` → `Depreciation Calculation Worksheet` werk die bedrae vir jou uit.

1. Klik op `New Report` en voer die tydperk in.
2. Vir elke bate wys dit die waardevermindering wat dit bereken, die waardevermindering wat jy reeds vir die tydperk ingevoer het, en die verskil.
3. Klik op `New Depreciation Entry` op die verslag. Manager vul 'n waarde�verminderingsinskrywing met die verskille in, gedateer op die laaste dag van die tydperk. Gaan die syfers na, verander dié wat jy moet, en klik op `Create`.

Die werkblad gebruik die **verminderdesaldo-metode**: elke tydperk pas dit die bate se `Depreciation rate` toe op die boekwaarde aan die begin, in verhouding tot die aantal dae. Bates wat gedurende die tydperk gekoop is, word afgeskryf vanaf die dag waarop jy hulle gekoop het.

Twee dinge om te weet:

- **Werk in datumvolgorde.** Die werkblad begin by elke bate se boekwaarde op die eerste dag van die tydperk. As waardevermindering vir 'n vroeër tydperk nog nie ingevoer is nie, is daardie boekwaarde te hoog, en die resultaat ook. Voer vroeër tydperke eerste in.
- **Die koers is per 365 dae.** 'n Dag se waardevermindering is die jaarlikse koers ÷ 365, dus kom 'n skrikkeljaar effens hoër uit as 'n gewone jaar.

### Twee metodes vergelyk

| Metode | Elke jaar se bedrag | Patroon |
|---|---|---|
| Reguitlyn | Koste × koers | Elke jaar dieselfde, tot by nul |
| Verminderde saldo | Boekwaarde × koers | Eers groter, later kleiner, nooit heeltemal nul nie |

<div data-widget="depreciation"></div>

As jy die reguitlynmetode gebruik, of enige metode wat jou belastingreëls voorskryf, werk die bedrae self uit en tik hulle in die waardeverminderingsinskrywing in. Die werkblad is 'n gerief, nie 'n vereiste nie.

## Lees die oortjie Vaste Bates

| Kolom | Betekenis |
|---|---|
| `Acquisition cost` | Totaal van wat jy betaal het |
| `Depreciation` | Opgehoopte waardevermindering |
| `Book value` | Koste min waardevermindering |
| `Status` | `Active` of `Disposed` |

`Reports` → `Fixed Asset Summary` wys koste, waardevermindering en boekwaarde vir 'n tydperk: 'n vastebateregister.

## 4. Verkoop 'n bate of dank dit af

Wanneer 'n bate verkoop, afgedank, verloor of weggegee word, haal dit van die balansstaat af. Anders hou koste en opgehoopte waardevermindering aan groei met bates wat jy nie meer het nie.

Doen dit in hierdie volgorde:

1. **Skryf waardevermindering af** tot op die vervreemdingsdatum, as dit jou beleid is om dit te doen.
2. **As jy dit verkoop het, teken eers die verkoop aan.** Voer 'n kwitansie in (of 'n verkoopsfaktuur, as die koper later betaal) wat op of voor die vervreemdingsdatum gedateer is. Kies op die lyn die rekening `Fixed assets, at cost` en dan die bate, en voer die verkoopprys in. Dit verminder die bedrag waarteen die bate in jou boeke staan.
3. **Merk dit as vervreem.** Wysig die bate, merk `Disposed fixed asset`, voer die `Date of disposal` (die vervreemdingsdatum) in en klik op `Update`.

Op die vervreemdingsdatum verwyder Manager wat ook al vir die bate oor is in `Fixed assets, at cost` en in `Fixed assets, accumulated depreciation`, en plaas die verskil in die uitgawerekening `Fixed assets - loss on disposal`. Om 'n ander rekening te gebruik, kies dit in die veld `Account` wat langs die datum verskyn.

Omdat die verkoopprys reeds van die bate afgetrek is, is die bedrag wat `Fixed assets - loss on disposal` bereik die boekwaarde min die verkoopprys: jou verlies op die verkoop. As jy vir meer as die boekwaarde verkoop het, is dit 'n negatiewe uitgawe, wat 'n wins is. As jy die bate afgedank en niks daarvoor gekry het nie, is dit die hele boekwaarde.

::: example
Die bakkie het 20,000 gekos en het 12,000 se opgehoopte waardevermindering, dus is die boekwaarde 8,000. Jy verkoop dit vir 9,500.

Die kwitansie:

| Rekening | Debiet | Krediet |
|---|--:|--:|
| Kontant en kontantekwivalente | 9,500.00 | |
| Vaste bates teen kosprys (Afleweringsbakkie) | | 9,500.00 |

Die vervreemding, deur Manager gedoen:

| Rekening | Debiet | Krediet |
|---|--:|--:|
| Vaste bates, opgehoopte waardevermindering (Afleweringsbakkie) | 12,000.00 | |
| Vaste bates teen kosprys (Afleweringsbakkie) | | 10,500.00 |
| Vaste bates - verlies op vervreemding | | 1,500.00 |

'n Krediet van 1,500 in 'n uitgawerekening: 'n wins van 1,500 op die verkoop.
:::

::: warning Teken die verkoop aan voordat jy die merkblokkie merk
'n Vervreemde bate kan nie meer op nuwe transaksies gekies word nie, en net bedrae wat op of voor die vervreemdingsdatum gedateer is, word by die vervreemding ingesluit. As jy die bate reeds vervreem het, verwyder óf die merk, voer die verkoop in en merk dit weer, óf teken die kwitansie regstreeks teen `Fixed assets - loss on disposal` aan. Die winssyfer is in albei gevalle dieselfde.
:::

`Reports` → `Fixed Asset Summary` wys die hele verhaal vir 'n tydperk. Vir elke bate verskyn aankope onder `Acquisition cost`, 'n verkoop wat soos hierbo aangeteken is onder `Consideration received`, en die bedrae wat by vervreemding verwyder is onder `Profit (loss)`. 'n Verkoop wat regstreeks teen `Fixed assets - loss on disposal` aangeteken is, verskyn nie op hierdie verslag nie, want dit is nie teen die bate geboek nie.

'n Vervreemde bate bly op die oortjie `Fixed Assets` met die status `Disposed`, en die geskiedenis daarvan word behou.

## Om die hele koste in die eerste jaar af te skryf

Sommige belastingreëls laat jou toe om die volle koste van 'n bate af te trek in die jaar waarin jy dit koop. Skep steeds die bate en teken die aankoop aan soos hierbo. Voer dan 'n waardeverminderingsinskrywing vir die hele koste in. Die bate bly op jou register met 'n boekwaarde van nul, en dit is wat jy wil hê: jy besit dit steeds, en as jy dit later verkoop, is die verkoopprys 'n wins.

As sulke reëls vereis dat die bate 'n aantal jare in gebruik moet bly, hou tred daarmee met [pasgemaakte velde](/customize/custom-fields/) op vaste bates, byvoorbeeld die datum waarop dit in gebruik geneem is, die metode wat gebruik is en die datum waarop die tydperk eindig. As kolomme gewys, maak hulle van die oortjie `Fixed Assets` 'n register wat jy kan nagaan voordat jy enigiets vervreem.

## Items van lae waarde

Die meeste besighede stel 'n drempel waaronder 'n aankoop bloot 'n uitgawe is, selfs al hou dit jare lank: 'n krammasjien, 'n stoel. Jou belastingreëls stel dalk hierdie drempel vir jou vas.
