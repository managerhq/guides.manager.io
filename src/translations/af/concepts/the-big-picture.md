---
title: "Rekeningkunde in tien minute"
navTitle: "Rekeningkunde in tien minute"
description: "Die hele idee van boekhouding op een bladsy, vir mense wat dit nog nooit bestudeer het nie. Met 'n klein bakkery wat jy self kan bedryf."
sourceHash: "d15c51860822"
---
Jy hoef nie 'n rekenmeester te wees om Manager te gebruik nie. Jy het wel 'n breë beeld nodig van wat die getalle op die skerm beteken, want Manager wys hulle van die eerste dag af vir jou. Hierdie bladsy gee jou daardie beeld.

## Wat boekhouding beantwoord

Om boek te hou, beantwoord twee vrae:

1. **Waar staan die besigheid op die oomblik?** Wat het dit, en wie het 'n aanspraak daarop?
2. **Hoe het dit oor 'n tydperk gevaar?** Het dit meer verdien as wat dit opgebruik het?

Elke vraag het sy eie verslag. Die eerste is die **balansstaat**. Die tweede is die **inkomstestaat**. In Manager is albei op die eerste skerm wat jy sien, die oortjie `Summary`, langs mekaar.

## Vyf soorte rekeninge

Alles wat jy aanteken, word in **rekeninge** gesorteer. 'n Rekening is bloot 'n hopie met 'n naam, soos “geld in die bank” of “huur”. Elke rekening behoort tot een van vyf soorte:

| Soort | Wat dit bevat | Voorbeelde | Verslag |
|---|---|---|---|
| **Bates** | Wat die besigheid het | Geld in die bank, geld wat kliënte jou skuld, voorraad, toerusting | Balansstaat |
| **Laste** | Wat die besigheid aan ander skuld | Onbetaalde verskaffersfakture, lenings, belasting wat vir die regering ingevorder is | Balansstaat |
| **Eienaarsbelang** | Wat vir die eienaars oorbly | Geld wat die eienaars ingesit het, plus wins wat in die besigheid behou is | Balansstaat |
| **Inkomste** | Wat die besigheid verdien het | Verkope, rente ontvang | Inkomstestaat |
| **Uitgawes** | Wat die besigheid opgebruik het om dit te verdien | Huur, lone, die koste van die goedere wat dit verkoop het | Inkomstestaat |

## Die een reël

Alles wat die besigheid het, het iewers vandaan gekom. Iemand het dit aan die besigheid geleen, of die eienaars het dit voorsien, of die besigheid het dit verdien. Daarom is dit altyd waar:

**Bates = Laste + Eienaarsbelang**

Daardie sin word die rekeningkundige vergelyking genoem. Dit is die rede waarom 'n balansstaat “balanseer”. Dit is nie iets wat jy waar hoef te maak nie: as elke gebeurtenis behoorlik aangeteken word, kan dit nie onwaar wees nie.

Wins behoort aan die eienaars, dus is **wins deel van eienaarsbelang**. Wanneer die besigheid 100 verdien, groei sy bates met 100 en eienaarsbelang ook. Dit is die skakel tussen die twee verslae.

## Elke gebeurtenis raak twee rekeninge

Omdat die vergelyking waar moet bly, kan niks op net een plek verander nie. As geld in die bank aankom, is daar altyd 'n rede: 'n kliënt het betaal, 'n lening het ingekom, die eienaar het fondse bygevoeg. Om albei kante van elke gebeurtenis aan te teken, word **dubbelinskrywingboekhouding** genoem.

Die twee kante het vreemde name, **debiet** en **krediet**. Beskou hulle vir eers as “linkerkant” en “regterkant”. Die volgende gids, [Debiete en krediete](/concepts/debits-and-credits/), verduidelik hulle behoorlik.

## Probeer dit: bedryf 'n bakkery

Klik in enige volgorde op die gebeurtenisse hieronder. Hou twee dinge dop: die inskrywing wat aangeteken word, en die twee stawe wat altyd ewe lank bly.

Die voorbeeld begin klein, met vyf gebeurtenisse. Wanneer dit sin maak, gebruik die knoppie “+ Voeg by” bo-aan om die twee verslae in te bring, dan verkope op krediet en lenings, en dan voorraad.

<div data-widget="ledger"></div>

Dinge wat die moeite werd is om te probeer:

In die eenvoudige weergawe:

- Klik op `Owner puts in 10,000`. Kontant is 10,000 en niks is verdien nie. **Geld wat inkom, is nie dieselfde as inkomste nie.**
- Klik op `Buy an oven for 3,000`. Die stawe se lengte verander nie. **Om iets te koop wat hou, is nie 'n uitgawe nie.** Dit ruil een bate vir 'n ander.
- Klik op `Sell 400 of bread for cash` en dan op `Pay 600 rent`. Inkomste laat die eienaars se kant groei, 'n uitgawe laat dit krimp.

Nadat jy die twee verslae bygevoeg het, herhaal daardie klikke en kyk in watter verslag elke gebeurtenis beland.

Nadat jy krediet en lenings bygevoeg het:

- Klik op `Borrow 5,000 from the bank`. Kontant styg en wins nie. Om te leen is ook nie inkomste nie.
- Klik op `Invoice a café 1,200 for cakes`. Wins styg al het geen geld aangekom nie. **Jy verdien inkomste wanneer jy die verkoping maak, nie wanneer jy betaal word nie.**
- Klik op `The café pays 1,200`. Kontant styg. Wins verander nie.
- Klik op `Owner takes out 500`. Kontant daal. Wins verander nie. **Geld wat die eienaar neem, is nie 'n uitgawe nie.**

Nadat jy voorraad bygevoeg het:

- Klik op `Buy 800 of flour on credit`. Nog geen uitgawe nie: die meel is 'n bate op jou rak.
- Klik op `Invoice a café 1,200 for cakes`. Hierdie keer skuif die verkoping ook 500 se bestanddele van die rak na 'n uitgawe, sodat wins met 700 styg, nie met 1,200 nie.

::: manager Hoe dit in Manager lyk
Jy tik nooit inskrywings soos dié hierbo nie. Jy vul 'n kwitansie, 'n betaling, 'n verkoopsfaktuur of 'n aankoopsfaktuur in, en Manager maak die inskrywing. Die bakkery se `Cash & cash equivalents`, `Accounts receivable` en `Accounts payable` is rekeninge wat Manager vir jou skep. Sien [Hoe Manager die boeke vir jou hou](/concepts/documents-not-journals/).
:::

## Dieselfde voorbeeld in 'n tabel

As jy eerder lees as klik, is hier een roete deur die bakkery se maand.

| Gebeurtenis | Bates | Laste | Eienaarsbelang | Wins tot dusver |
|---|--:|--:|--:|--:|
| Eienaar sit 10,000 in | 10,000 | 0 | 10,000 | 0 |
| Leen 5,000 by die bank | 15,000 | 5,000 | 10,000 | 0 |
| Koop 'n oond vir 3,000 | 15,000 | 5,000 | 10,000 | 0 |
| Koop 800 se meel op krediet | 15,800 | 5,800 | 10,000 | 0 |
| Faktureer 'n kafee 1,200 (koeke kos 500) | 16,500 | 5,800 | 10,700 | 700 |
| Die kafee betaal 1,200 | 16,500 | 5,800 | 10,700 | 700 |
| Betaal 600 huur | 15,900 | 5,800 | 10,100 | 100 |

In elke ry is bates gelyk aan laste plus eienaarsbelang.

## Wat om te onthou

- Die **balansstaat** is 'n foto op een datum. Die **inkomstestaat** is 'n film van 'n tydperk.
- Bates = Laste + Eienaarsbelang, altyd.
- Wins is die groei in eienaarsbelang wat die besigheid self verdien het.
- Kontant en wins is verskillende dinge. [Wins is nie kontant nie](/concepts/profit-vs-cash/) verduidelik hoekom.
