---
title: "Boekhouden in tien minuten"
navTitle: "Boekhouden in tien minuten"
description: "Het hele idee achter boekhouden op één pagina, voor wie het nooit heeft geleerd. Met een kleine bakkerij die je zelf kunt runnen."
sourceHash: "d15c51860822"
---
Je hoeft geen accountant te zijn om Manager te gebruiken. Je hebt wel een globaal beeld nodig van wat de getallen op het scherm betekenen, want Manager laat ze je vanaf de eerste dag zien. Deze pagina geeft je dat beeld.

## Welke vragen boekhouden beantwoordt

Een boekhouding beantwoordt twee vragen:

1. **Hoe staat het bedrijf er op dit moment voor?** Wat heeft het, en wie heeft daar aanspraak op?
2. **Hoe heeft het over een periode gepresteerd?** Heeft het meer verdiend dan het heeft verbruikt?

Elke vraag heeft een eigen rapport. Het eerste is de **balans**. Het tweede is de **winst- en verliesrekening**. In Manager staan ze allebei op het eerste scherm dat je ziet, het tabblad `Summary`, naast elkaar.

## Vijf soorten rekeningen

Alles wat je vastlegt, wordt ingedeeld in **rekeningen**. Een rekening is niets meer dan een stapel met een naam, zoals “geld op de bank” of “huur”. Elke rekening hoort bij een van vijf soorten:

| Soort | Wat erin zit | Voorbeelden | Rapport |
|---|---|---|---|
| **Activa** | Wat het bedrijf heeft | Geld op de bank, geld dat klanten je schuldig zijn, voorraad, apparatuur | Balans |
| **Vreemd vermogen** | Wat het bedrijf aan anderen schuldig is | Onbetaalde facturen van leveranciers, leningen, belasting die je voor de overheid hebt geïnd | Balans |
| **Eigen vermogen** | Wat er voor de eigenaren overblijft | Geld dat de eigenaren hebben ingebracht, plus winst die in het bedrijf is gebleven | Balans |
| **Opbrengsten** (in Manager: Inkomsten) | Wat het bedrijf heeft verdiend | Verkopen, ontvangen rente | Winst- en verliesrekening |
| **Kosten** (in Manager: Uitgaven) | Wat het bedrijf heeft verbruikt om dat te verdienen | Huur, lonen, de kostprijs van de goederen die het heeft verkocht | Winst- en verliesrekening |

## De ene regel

Alles wat het bedrijf heeft, komt ergens vandaan. Iemand heeft het uitgeleend, de eigenaren hebben het ingebracht, of het bedrijf heeft het verdiend. Daarom geldt altijd:

**Activa = Vreemd vermogen + Eigen vermogen**

Die zin heet de balansvergelijking. Hij is de reden dat een balans “in evenwicht” is. Je hoeft er niet zelf voor te zorgen dat hij klopt: als elke gebeurtenis goed is vastgelegd, kan hij niet onwaar zijn.

Winst is van de eigenaren, dus **winst is een deel van het eigen vermogen**. Als het bedrijf 100 verdient, groeien de activa met 100 en het eigen vermogen ook. Dat is het verband tussen de twee rapporten.

## Elke gebeurtenis raakt twee rekeningen

Omdat de vergelijking moet blijven kloppen, kan er nooit op maar één plek iets veranderen. Als er geld op de bank binnenkomt, is daar altijd een reden voor: een klant heeft betaald, er is een lening binnengekomen, de eigenaar heeft geld gestort. Het vastleggen van beide kanten van elke gebeurtenis heet **dubbel boekhouden**.

De twee kanten hebben vreemde namen: **debet** en **credit**. Zie ze voorlopig als “linkerkant” en “rechterkant”. De volgende handleiding, [Debet en credit](/concepts/debits-and-credits/), legt ze goed uit.

## Probeer het: run een bakkerij

Klik in willekeurige volgorde op de gebeurtenissen hieronder. Let op twee dingen: de boeking die wordt vastgelegd, en de twee balken die altijd even lang blijven.

Het voorbeeld begint klein, met vijf gebeurtenissen. Als je dat begrijpt, gebruik je de knop “+ … toevoegen” bovenaan het voorbeeld om de twee rapporten erbij te halen, daarna verkopen op rekening en lenen, en daarna voorraad.

<div data-widget="ledger"></div>

Wat de moeite waard is om te proberen:

In de eenvoudige versie:

- Klik op `Owner puts in 10,000`. Er is 10,000 aan geld en er is niets verdiend. **Geld dat binnenkomt is niet hetzelfde als opbrengsten.**
- Klik op `Buy an oven for 3,000`. De balken veranderen niet van lengte. **Iets kopen dat lang meegaat, is geen kostenpost.** Je ruilt het ene actief voor het andere.
- Klik op `Sell 400 of bread for cash` en daarna op `Pay 600 rent`. Opbrengsten laten de kant van de eigenaren groeien, kosten laten die krimpen.

Haal de twee rapporten erbij, herhaal die klikken en kijk in welk rapport elke gebeurtenis terechtkomt.

Nadat je krediet en leningen hebt toegevoegd:

- Klik op `Borrow 5,000 from the bank`. Het geld neemt toe en de winst niet. Lenen is ook geen opbrengst.
- Klik op `Invoice a café 1,200 for cakes`. De winst stijgt, hoewel er geen geld is binnengekomen. **Je verdient opbrengsten op het moment dat je verkoopt, niet op het moment dat je betaald wordt.**
- Klik op `The café pays 1,200`. Het geld neemt toe. De winst verandert niet.
- Klik op `Owner takes out 500`. Het geld neemt af. De winst verandert niet. **Geld dat de eigenaar opneemt, is geen kostenpost.**

Nadat je voorraad hebt toegevoegd:

- Klik op `Buy 800 of flour on credit`. Nog geen kosten: het meel is een actief dat bij jou op de plank ligt.
- Klik op `Invoice a café 1,200 for cakes`. Deze keer verplaatst de verkoop ook 500 aan ingrediënten van de plank naar de kosten, zodat de winst met 700 stijgt en niet met 1,200.

::: manager Hoe dit er in Manager uitziet
Boekingen zoals hierboven typ je nooit zelf. Je vult een ontvangst, een betaling, een verkoopfactuur of een inkoopfactuur in, en Manager maakt de boeking. De rekeningen `Cash & cash equivalents`, `Accounts receivable` en `Accounts payable` van de bakkerij zijn rekeningen die Manager voor je aanmaakt. Zie [Hoe Manager de boekhouding voor je bijhoudt](/concepts/documents-not-journals/).
:::

## Hetzelfde voorbeeld in een tabel

Lees je liever dan dat je klikt, dan is hier één route door de maand van de bakkerij.

| Gebeurtenis | Activa | Vreemd vermogen | Eigen vermogen | Winst tot nu toe |
|---|--:|--:|--:|--:|
| De eigenaar brengt 10,000 in | 10,000 | 0 | 10,000 | 0 |
| 5,000 lenen van de bank | 15,000 | 5,000 | 10,000 | 0 |
| Een oven kopen voor 3,000 | 15,000 | 5,000 | 10,000 | 0 |
| Voor 800 meel kopen op rekening | 15,800 | 5,800 | 10,000 | 0 |
| Een café 1,200 factureren (het gebak kost 500) | 16,500 | 5,800 | 10,700 | 700 |
| Het café betaalt 1,200 | 16,500 | 5,800 | 10,700 | 700 |
| 600 huur betalen | 15,900 | 5,800 | 10,100 | 100 |

In elke rij zijn de activa gelijk aan het vreemd vermogen plus het eigen vermogen.

## Wat je moet onthouden

- De **balans** is een foto op één datum. De **winst- en verliesrekening** is een film van een periode.
- Activa = Vreemd vermogen + Eigen vermogen, altijd.
- Winst is de groei van het eigen vermogen die het bedrijf zelf heeft verdiend.
- Geld en winst zijn verschillende dingen. [Winst is geen geld](/concepts/profit-vs-cash/) legt uit waarom.
