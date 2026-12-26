---
title: "Voorraadkosteberekening"
description: "Hoe Manager uitwerk wat die goedere wat jy verkoop het jou gekos het. Gemiddelde koste, eenheidskoste, en die Koste Korreksie vir Voorraad wat jy moet laat loop."
sourceHash: "88594c6d35e8"
---
Wanneer jy 'n item verkoop, moet Manager weet wat daardie item jou gekos het, sodat dit die wins kan wys. As jy dieselfde item met verloop van tyd teen verskillende pryse gekoop het, watter prys geld dan?

## Gemiddelde koste

Manager gebruik 'n **bewegende geweegde gemiddelde**. Alle eenhede van 'n item word as een poel hanteer. Elke aankoop voeg sy hoeveelheid en sy koste by die poel. Die koste van een eenheid is die poel se totale koste gedeel deur sy hoeveelheid. Elke verkoop neem eenhede teen daardie gemiddelde uit.

::: example
Jy koop 10 teen 5.00 en dan 10 teen 7.00. Jy het 20 eenhede wat 120.00 gekos het, so die gemiddelde is 6.00. Jy verkoop 8: hul koste is 48.00. Jy het nog 12 eenhede teen 6.00, wat 72.00 werd is.
:::

Probeer dit. Koop teen verskillende pryse en verkoop, en hou die gemiddelde dop.

<div data-widget="average-cost"></div>

Dinge om op te let:

- 'n Aankoop teen 'n nuwe prys skuif die gemiddelde vir alles in voorraad.
- 'n Verkoop skuif nie die gemiddelde nie.
- Die verkoopprys het niks met koste te doen nie.

## Waar Manager die koste hou: eenheidskoste

Manager stoor die koste per eenheid van elke item as 'n gedateerde lys, onder `Settings` → `Inventory Unit Costs`. Elke inskrywing het 'n `Date`, 'n `Inventory Item` en 'n `Unit cost` in jou basisgeldeenheid.

Wanneer jy 'n item verkoop, afskryf of in produksie gebruik, soek Manager die item se eenheidskoste **op of voor die datum van die transaksie** op en gebruik die mees onlangse een. 'n Inskrywing bly van krag totdat een met 'n later datum dit vervang.

| As | Dan |
|---|---|
| Die item het 'n eenheidskoste op of voor die verkoopdatum | Koste van die verkoop = hoeveelheid × daardie eenheidskoste |
| Die item het glad nie 'n eenheidskoste nie | Koste van die verkoop = nul. Hoeveelhede skuif steeds. Jou wins is oorskat totdat jy dit regstel |

## Koste Korreksie vir Voorraad

Eenheidskoste word **nie** outomaties bygewerk elke keer wanneer jy koop nie. Jy werk hulle by deur `Inventory Cost Correction` te laat loop.

Dit lees deur elke aankoop, verkoop, afskrywing en produksiebestelling vir elke item in datumvolgorde, werk die bewegende gemiddelde by elke punt uit, en vergelyk die resultaat met die eenheidskoste wat jy het. Dan wys dit vir jou wat dit voorstel om te verander.

### Laat dit loop

1. Gaan na `Settings` → `Inventory Unit Costs` en klik `Inventory Cost Correction`. Of klik op die oortjie `Inventory Items` op `Recalculate` bokant die kolom `Total cost`.
2. Manager lys die eenheidskoste wat dit sou skep, bywerk of skrap, item vir item.
3. Los dié wat jy aanvaar gemerk en klik `Apply Changes`.

Jou verslae verander dadelik: koste van verkope, wins en die waarde van voorraad gebruik almal die nuwe eenheidskoste.

### Wanneer om dit te laat loop

- Voordat jy na die wins vir 'n tydperk kyk: minstens maandeliks.
- Nadat jy aankope met 'n datum in die verlede ingevoer of reggestel het.
- Nadat jy produksiebestellings ingevoer het.
- Aan die einde van die jaar, voordat jy die tydperk sluit.

### Hoekom dit nie outomaties is nie

'n Verandering aan een aankoop kan die koste van elke latere verkoop van daardie item verander, en van alles wat daaruit vervaardig is. As dit stilweg gebeur het, elke keer wanneer jy 'n dokument stoor, sou vorige syfers sonder waarskuwing geskuif het. Deur dit self te laat loop, bly jy in beheer van wanneer die syfers verander.

Dit respekteer die [sluitdatum](/accountants/lock-date/): eenheidskoste in 'n geslote tydperk word uitgelos.

### Jy kan eenheidskoste ook met die hand stel

`Settings` → `Inventory Unit Costs` → `New Inventory Unit Cost`. Nuttig vir standaardkosteberekening, of om 'n item sy eerste koste te gee op die dag wat jy begin.

## Dieselfde voorbeeld met datums

| Datum | Dokument | Hoeveelheid | Waarde | Aantal besit | Totale koste | Gemiddelde |
|---|---|--:|--:|--:|--:|--:|
| 1 Mrt. | Aankoopsfaktuur, 10 teen 5.00 | +10 | +50.00 | 10 | 50.00 | 5.00 |
| 8 Mrt. | Aankoopsfaktuur, 10 teen 7.00 | +10 | +70.00 | 20 | 120.00 | 6.00 |
| 15 Mrt. | Verkoopsfaktuur, 8 teen 12.00 | −8 | −48.00 | 12 | 72.00 | 6.00 |

`Inventory Cost Correction` skep een eenheidskoste vir die item: 15 Maart, 6.00. Die verkoop op 15 Maart word dan so geboek:

| Rekening | Debiet | Krediet |
|---|--:|--:|
| Rekeninge ontvangbaar | 96.00 | |
| Voorraad - verkope | | 96.00 |
| Voorraad - Koste | 48.00 | |
| Voorraad op hande | | 48.00 |

Totdat jy dit laat loop, het die item geen eenheidskoste nie en is die laaste twee lyne nul.

## Wat by die koste ingereken word

| Dokument | Uitwerking op koste |
|---|---|
| Aankoopsfaktuur, betaling of uitgawe-eis met die item | Voeg die lynbedrag, omgereken na die basisgeldeenheid teen die dokument se wisselkoers, by `Inventory on hand` |
| `Freight-in` op 'n aankoopsfaktuur | Voeg vrag, invoerreg en soortgelyke koste by die voorraaditems op daardie faktuur, verdeel in verhouding tot elke lyn se waarde |
| 'n Aankooplyn met die item en 'n leë `Qty` | Voeg die bedrag by die item se waarde sonder om die hoeveelheid te verander. Sien [Vrag wat deur iemand anders gefaktureer word](#freight-billed-by-someone-else) |
| Debietnota | Haal die teruggestuurde bedrag uit |
| Produksiebestelling | Die voltooide item se koste is die materiaal wat gebruik is plus enige ander koste wat jy byvoeg. Sien [Stelle en produksiebestellings](/inventory/kits-and-production/) |
| Beginsaldo | Aantal besit × die gemiddelde koste wat jy invoer |

Belasting wat jy kan terugeis, is nie deel van koste nie.

### Voorbeeld van inkomende vrag

'n Aankoopsfaktuur het twee lyne: item A vir 600 en item B vir 400. Vrag is 100. Merk `Freight-in` (Manager se naam vir inkomende vrag) en voeg 'n lyn van 100 by.

- Item A se koste word 600 + 60 = 660.
- Item B se koste word 400 + 40 = 440.

### Vrag wat deur iemand anders gefaktureer word

`Freight-in` werk net wanneer die vrag op dieselfde aankoopsfaktuur as die goedere is. Dikwels is dit nie so nie: 'n vragmaatskappy, 'n doeane-agent of die doeanekantoor faktureer jou afsonderlik, of jy betaal hulle op die plek.

Voeg daardie koste self by die items. Op die aankoopsfaktuur of betaling vir die vrag:

1. Voeg 'n lyn by en kies die voorraaditem waarby die koste hoort.
2. Maak die veld `Qty` skoon, sodat dit leeg is.
3. Voer die koste as die bedrag in en sê in die beskrywing wat dit is.

Die bedrag word by die item se waarde in `Inventory on hand` gevoeg. Die hoeveelheid verander nie, so die item se gemiddelde koste styg. Voeg een lyn by vir elke item wat in die koste deel.

::: example
Jy koop 100 eenhede teen 4.00 by 'n verskaffer. 'n Koerier faktureer jou 20.00 om hulle af te lewer. Voeg op die koerier se faktuur 'n lyn by met die item, geen hoeveelheid nie en 20.00. Die item bevat nou 100 eenhede wat 420.00 gekos het: 'n gemiddelde van 4.20.
:::

Dieselfde soort lyn werk ook op die verskaffer se eie faktuur, in die plek van `Freight-in`, wanneer die koste nie in verhouding tot waarde verdeel moet word nie. 'n Swaar, goedkoop item verdien dalk 'n groter deel van die vrag as 'n ligte, duur een. Jy besluit oor die verdeling.

Die twee dokumente kan verskillende datums hê. Die ekstra koste tel vanaf die datum van die vragdokument. Laat `Inventory Cost Correction` daarna loop.

## Wanneer koste erken word

Koste van verkope word op die **faktuurdatum** aangeteken (of die kwitansiedatum, vir 'n kontantverkoop), nie op die afleweringsdatum nie. Inkomste en die koste daarvan val in dieselfde tydperk.

## 'n Beginsaldo het ook 'n eenheidskoste nodig

'n Beginsaldo stel die hoeveelheid en waarde waarmee jy begin. Dit skep nie 'n eenheidskoste nie. Nadat jy beginsaldo's ingevoer het, laat óf `Inventory Cost Correction` loop sodra jy 'n paar transaksies het, óf voeg vir elke item 'n eenheidskoste by wat op jou begindatum gedateer is en gelyk is aan sy aanvanklike gemiddelde koste.

## Die veld Waarderingsmetode

Elke item het 'n `Valuation method` met die keuses `First in, first out`, `Weighted average cost` en `Manual` (die skerm wys “Handleiding”; bedoel word “met die hand”). Dit teken aan watter metode jy vir die item gebruik en kan as 'n kolom gewys word. `Inventory Cost Correction` bereken 'n bewegende geweegde gemiddelde.

Die verslag `Inventory Costing Calculation Worksheet` kan jou eindvoorraad op 'n datum waardeer volgens óf eerste in, eerste uit óf geweegde gemiddelde. Dit is 'n berekeningshulpmiddel en verander nie jou rekeninge nie.

## Vir rekenmeesters

::: accountant
- Die stelsel is deurlopend (perpetueel). Aankope word na die voorraadkontrolerekening gekapitaliseer; koste van verkope word op die verkoopdatum teen die gedateerde eenheidskoste vrygestel.
- Eenheidskoste is 'n tydreeks in die stamdata, nie 'n laag op transaksievlak nie. Wanneer 'n eenheidskoste-rekord verander of geskrap word, word elke uitvloei in sy venster herbereken.
- Die korreksie loop chronologies deur elke item, hou lopende hoeveelheid en waarde by, stel die eenheidskoste op elke dag met uitvloeie op waarde ÷ hoeveelheid, en voeg opeenvolgende gelyke koste saam. Dit herhaal totdat kettings van produksiebestellings konvergeer.
- Uitvloeie wat die hoeveelheid onder nul sou bring, se koste word bereken sodra latere invloeie 'n nie-negatiewe hoeveelheid herstel.
- Wanneer 'n verslag opgestel word, word die oorblywende waarde van enige item met 'n nul of negatiewe hoeveelheid besit na `Negative inventory clearing` geskuif. Sien [Voorraadprobleme](/inventory/troubleshooting/).
- `Inventory Value Summary` behoort ooreen te stem met die voorraadkontrolerekeninge op die balansstaat.
:::
