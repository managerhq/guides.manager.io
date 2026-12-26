---
title: "Voorraadprobleme en hoe om hulle reg te stel"
navTitle: "Voorraadprobleme"
description: "Negatiewe hoeveelhede, koste van verkope wat nul is, 'n saldo in Negatiewe voorraad skoonmaak, en hoeveelhede wat nooit afgaan nie."
sourceHash: "2d39c5898243"
---
Die meeste voorraadprobleme kom van een van drie oorsake: dokumente wat in die verkeerde volgorde ingevoer is, die “dien ook as”-merkblokkie, of eenheidskoste wat verouderd is. Hierdie bladsy lys die simptome en die oplossing vir elkeen.

## Aantal voorhande gaan nooit af nie (of gaan nooit op nie)

**Simptoom.** Jy verkoop al maande lank en `Qty on hand` is onveranderd. `Qty to deliver` is groot.

**Oorsaak.** `Also acts as delivery note` is nie op jou verkoopsfakture gemerk nie, en jy voer nie afleweringsnotas in nie. Die weergawe aan die aankoopkant: `Qty to receive` is groot omdat `Also acts as goods receipt` nie op aankoopsfakture gemerk is nie.

**Oplossing.**

1. Vir die toekoms, merk die merkblokkie in `Form Defaults` op die oortjies `Sales Invoices` en `Purchase Invoices`.
2. Vir bestaande fakture, gebruik `Batch Update` op daardie oortjies om die merkblokkie op almal gelyk te merk. Sien [Lyste en grootmaatgereedskap](/customize/lists-and-bulk-tools/).

Sien [Die hoeveelhede wat Manager byhou](/inventory/quantities/).

## Koste van verkope is nul, of die wins lyk te hoog

**Simptoom.** `Inventory - cost` is nul of veels te laag. `Inventory Profit Margin` wys 'n marge van byna 100%.

**Oorsaak.** Die items het geen eenheidskoste nie, of die eenheidskoste is verouderd.

**Oplossing.** Laat `Inventory Cost Correction` loop: `Settings` → `Inventory Unit Costs` → `Inventory Cost Correction`, dan `Apply Changes`. Sien [Voorraadkosteberekening](/inventory/costing/).

## Aantal besit of Aantal voorhande is negatief

**Simptoom.** 'n Hoeveelheid is onder nul en word in rooi gewys.

**Oorsaak.** Volgens jou rekords het jy meer verkoop of afgelewer as wat jy ooit gekoop of ontvang het. Manager laat dit toe, want in die werklike lewe word die verkoop dikwels voor die aankoop ingevoer. Gewone redes:

| Rede | Oplossing |
|---|---|
| Die aankoop is nog nie ingevoer nie | Voer dit in |
| Die aankoop se datum is ná die verkoop | Stel die datum reg |
| Die aankoop is onder 'n ander item ingevoer | Wysig die aankoop en kies die regte item |
| 'n Verkoop is twee keer ingevoer | Skrap die duplikaat |
| Daar was voorraad voordat jy Manager begin gebruik het | Voer 'n beginsaldo vir die item in |
| Eenhede stem nie ooreen nie: in bokse gekoop, stuksgewys verkoop | Gebruik een eenheid konsekwent, of skakel om met 'n produksiebestelling |

Klik op die hoeveelheid om die transaksies in datumvolgorde te sien en te vind waar dit die eerste keer negatief geword het.

::: note Kontantverkope van goedere wat jy nog nie het nie
'n Kwitansie haal die goedere altyd dadelik van die rak af. As jy betaling neem vir iets wat uit voorraad is, word die item negatief, en niks verskyn in `Qty to deliver` om jou te herinner dat die kliënt nog wag nie. Hou jou eie nota van wat verskuldig is. Of teken die verkoop aan as 'n verkoopsfaktuur sonder `Also acts as delivery note`, en 'n kwitansie teen daardie faktuur: die goedere wys dan in `Qty to deliver` totdat jy hulle oorhandig.
:::

## 'n Saldo in Negatiewe voorraad skoonmaak

**Simptoom.** 'n Rekening genaamd `Negative inventory clearing` wys 'n saldo op die oortjie `Summary`.

**Wat dit is.** Wanneer 'n item se hoeveelheid besit nul of negatief is, is daar niks op die rak wat `Inventory on hand` kan waardeer nie. Enige kostebedrag wat nog aan die item kleef, word eerder in `Negative inventory clearing` gewys, sodat `Inventory on hand` altyd net die waarde wys van voorraad wat jy werklik besit.

'n Saldo daar beteken: hierdie items het 'n hoeveelheid van nul of minder, en hul koste is nog nie vereffen nie.

**Oplossing.**

1. Klik op die saldo. Manager lys die betrokke items.
2. Hanteer die oorsaak: gewoonlik 'n aankoop wat ontbreek of laat is, soos in die tabel hierbo.
3. Klik `Recalculate` om `Inventory Cost Correction` te laat loop.

Sodra die item weer voorraad het en sy koste herbereken is, verdwyn die saldo vanself.

As 'n klein bedrag oorbly vir 'n item wat jy nie meer aanhou nie, het dieselfde skerm 'n knoppie `New Journal Entry`. Dit berei 'n inskrywing voor wat die gekose saldo's na `Inventory - cost` skuif.

## Totale koste op die oortjie Voorraaditems stem nie met die balansstaat ooreen nie

**Gaan na.**

- `Negative inventory clearing`: bedrae daar is nie in `Inventory on hand` nie.
- Pasgemaakte kontrolerekeninge: items wat aan 'n ander kontrolerekening toegewys is, is op 'n ander lyn van die balansstaat.
- Datums: die oortjie wys vandag se posisie; jou balansstaat is dalk vir 'n ander datum.

`Reports` → `Inventory Value Summary` rekonsilieer openingswaarde, bewegings en sluitingswaarde vir elke item.

## Die gemiddelde koste van 'n item lyk verkeerd

Klik op die item se `Total cost` of `Qty owned` om elke transaksie met sy bedrag te lys.

| Wat jy sien | Betekenis |
|---|---|
| 'n Aankoop met 'n hoeveelheid en geen bedrag nie, of 'n bedrag en geen hoeveelheid nie | 'n Lyn wat verkeerd ingevoer is. Wysig die dokument |
| 'n Aankoop in 'n buitelandse geldeenheid met 'n vreemde waarde | Die wisselkoers op daardie faktuur is verkeerd |
| 'n Aankoopsfaktuur met pryse wat belasting insluit en geen belastingkode nie | Belasting is by die koste ingesluit |
| Verkope waarvan die koste op nabygeleë datums teen baie verskillende eenheidskoste bereken is | Eenheidskoste is met die hand ingevoer, of 'n korreksie is agterstallig. Laat `Inventory Cost Correction` loop |

## Ek het 'n ou aankoop verander en niks het met koste van verkope gebeur nie

Eenheidskoste word net bygewerk wanneer jy `Inventory Cost Correction` laat loop. Laat dit loop.

As die tydperk gesluit is, sal eenheidskoste daarin nie verander word nie. Sien [Sluitdatum](/accountants/lock-date/).

## Ek kan nie 'n voorraaditem skrap nie

Dit word op ten minste een dokument gebruik. Manager lys hulle. Merk eerder `Inactive` op die item: dit verdwyn uit lyste en sy geskiedenis bly behoue.
