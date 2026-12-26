---
title: "Die hoeveelhede wat Manager byhou"
navTitle: "Soorte hoeveelhede"
description: "Aantal voorhande, Aantal besit, Aantal vir aflewering, Aantal vir ontvangs, Hoeveelheid gereserveer en die res. Wat elkeen beteken, wat dit verander, en 'n simulator om dit uit te probeer."
sourceHash: "7a78d14c9cc2"
---
Die meeste voorraadstelsels hou een getal per item: hoeveel daar is. Manager hou verskeie, want “hoeveel het ons?” het meer as een eerlike antwoord.

Gestel jy het gister 'n kliënt vir 10 stoele gefaktureer en die stoele staan nog in jou pakhuis en wag vir die koerier. Hoeveel stoele het jy? Tien staan daar. Nie een van hulle is joune nie. Manager wys albei feite.

## Twee vrae

**Wie besit dit?** Eienaarskap verander met **fakture**. 'n Aankoopsfaktuur maak goedere joune. 'n Verkoopsfaktuur maak hulle die kliënt s'n. Eienaarskap is waaroor jou rekeninge omgee: die waarde van voorraad op jou balansstaat is die waarde van wat jy besit.

**Waar is dit?** Ligging verander met **goedere-ontvangste en afleweringsnotas**. 'n Goedere-ontvangs sit goedere op jou rak. 'n Afleweringsnota haal hulle af. Hierdie dokumente dra geen geld nie en raak nooit jou rekeninge nie.

Die gaping tussen die twee vrae gee nog twee getalle: goedere wat jy besit wat nog nie aangekom het nie, en goedere op jou rak wat nie meer joune is nie.

## Die hoeveelheidskolomme

Klik op die oortjie `Inventory Items` op `Edit columns` om hulle te wys.

| Kolom | Betekenis | Hoe dit uitgewerk word |
|---|---|---|
| `Qty on hand` | Fisies in jou besit | Goedere ontvang min goedere afgelewer |
| `Qty to receive` | Jy is gefaktureer, maar die goedere het nog nie aangekom nie | Aankoopsfakture min goedere-ontvangste |
| `Qty to deliver` | Jy het gefaktureer, maar het die goedere nog nie oorhandig nie | Verkoopsfakture min afleweringsnotas |
| `Qty owned` | Wat aan jou behoort | `Qty on hand` + `Qty to receive` − `Qty to deliver` |
| `Qty reserved` | Belowe op verkoopsbestellings wat nog nie gefaktureer of afgelewer is nie | Uit verkoopsbestellings |
| `Qty available` | Wat jy nog aan 'n nuwe kliënt kan belowe | `Qty on hand` − `Qty to deliver` − `Qty reserved` |
| `Qty on order` | Op aankoopsbestellings wat nog nie gefaktureer of ontvang is nie | Uit aankoopsbestellings |
| `Qty to be available` | Wat jy sal kan verkoop sodra alles wat op pad is, aangekom het | `Qty available` + `Qty to receive` + `Qty on order` |
| `Qty desired` | Die voorraadvlak wat jy wil handhaaf | Die herbestelpunt wat op die item gestel is |
| `Qty to order` | Hoeveel om te koop om terug te kom by die gewenste vlak | `Qty desired` − `Qty to be available`, wanneer dit meer as nul is |

Die een om te onthou:

**Aantal besit = Aantal voorhande + Aantal vir ontvangs − Aantal vir aflewering**

## Probeer dit

Teken dokumente vir een item aan en hou die getalle dop.

Die voorbeeld begin met die vier dokumente en vier hoeveelhede wat die meeste saak maak. Klik op 'n aankoopsfaktuur, 'n goedere-ontvangs, 'n verkoopsfaktuur en 'n afleweringsnota, en probeer hulle dan in 'n ander volgorde: lewer af voordat jy faktureer, of faktureer voordat die goedere aankom.

Wanneer dit duidelik is, gebruik die knoppie “+ Voeg by” bo-aan die voorbeeld om fakture in te bring wat voorraad in een stap skuif, dan bestellings, dan herbestelling.

<div data-widget="inventory-qty"></div>

## Wat elke dokument verander

`q` is die hoeveelheid op die lyn. 'n Strepie beteken geen verandering nie.

| Dokument | Besit | Voorhande | Vir ontvangs | Vir aflewering | Gereserveer | Op bestelling |
|---|---|---|---|---|---|---|
| Aankoopsbestelling | – | – | – | – | – | +q |
| Aankoopsfaktuur | +q | – | +q | – | – | −q as dit aan die bestelling gekoppel is |
| Aankoopsfaktuur met `Also acts as goods receipt` | +q | +q | – | – | – | −q as gekoppel |
| Goedere-ontvangs | – | +q | −q | – | – | −q as gekoppel en nog nie gefaktureer nie |
| Debietnota (terugsending na verskaffer) | −q | – | −q | – | – | – |
| Debietnota met `Also acts as goods receipt` | −q | −q | – | – | – | – |
| Verkoopsbestelling | – | – | – | – | +q | – |
| Verkoopsfaktuur | −q | – | – | +q | −q as dit aan die bestelling gekoppel is | – |
| Verkoopsfaktuur met `Also acts as delivery note` | −q | −q | – | – | −q as gekoppel | – |
| Afleweringsnota | – | −q | – | −q | −q as gekoppel en nog nie gefaktureer nie | – |
| Kredietnota (terugsending van kliënt) | +q | – | – | −q | – | – |
| Kredietnota met `Also acts as delivery note` | +q | +q | – | – | – | – |
| Kwitansie met die item op 'n lyn (kontantverkoop) | −q | −q | – | – | – | – |
| Betaling of uitgawe-eis met die item (kontantaankoop) | +q | +q | – | – | – | – |
| Voorraadafskrywing | −q | −q | – | – | – | – |
| Voorraadoorplasing | – | −q by een ligging, +q by 'n ander | – | – | – | – |
| Produksiebestelling | Voltooide item +, materiaal − | Dieselfde | – | – | – | – |

Kontantverkope en kontantaankope skuif goedere dadelik: daar is geen “vir aflewering”-stadium wanneer die kliënt met die goedere uitstap nie.

### Hoe bestellings vrygestel word

'n Bestellyn hou op om as gereserveer, of op bestelling, te tel sodra dit **óf** gefaktureer **óf** afgelewer is, wat ook al eerste gebeur. Van dan af word die hoeveelheid in `Qty to deliver` of `Qty to receive` bygehou, of is dit eenvoudig weg.

Hiervoor moet die faktuur of afleweringsnota aan die bestelling gekoppel wees. Dit is gekoppel wanneer jy dit met `Copy to` vanuit die bestelling skep, of die bestelling op die vorm daarvan kies.

## Die merkblokkie wat alles bepaal

Op 'n verkoopsfaktuur: `Also acts as delivery note`.
Op 'n aankoopsfaktuur: `Also acts as goods receipt`.

| | Merkblokkie gemerk | Merkblokkie nie gemerk nie |
|---|---|---|
| Verkoopsfaktuur | Goedere verlaat `Qty on hand` nou | Goedere bly voorhande en wys in `Qty to deliver` totdat jy 'n afleweringsnota invoer |
| Aankoopsfaktuur | Goedere word nou by `Qty on hand` gevoeg | Goedere wys in `Qty to receive` totdat jy 'n goedere-ontvangs invoer |

Dit is 'n keuse op elke dokument, nie 'n verstelling vir die besigheid of die item nie. Manager kyk nie of die oortjies `Delivery Notes` of `Goods Receipts` aangeskakel is nie.

::: warning Die algemeenste voorraadfout
As jy nooit die merkblokkie merk nie en nooit afleweringsnotas of goedere-ontvangste invoer nie, bly `Qty on hand` waar dit begin het, terwyl `Qty to deliver` en `Qty to receive` sonder perk groei. `Qty owned` is steeds reg.

Besluit hoe jy werk, en stel dit dan in `Form Defaults`:

- **Goedere skuif saam met die faktuur:** merk albei merkblokkies in `Form Defaults` vir verkoopsfakture en aankoopsfakture.
- **Goedere skuif afsonderlik:** los die merkblokkies ongemerk en gebruik die oortjies `Delivery Notes` en `Goods Receipts`.
:::

## Uitgewerkte voorbeeld

Jy verkoop stoele. Niks in voorraad nie.

| Stap | Dokument | Voorhande | Vir ontvangs | Vir aflewering | Besit | Gereserveer | Op bestelling |
|---|---|--:|--:|--:|--:|--:|--:|
| 1 | Aankoopsbestelling vir 20 | 0 | 0 | 0 | 0 | 0 | 20 |
| 2 | Aankoopsfaktuur vir 20, gekoppel aan die bestelling | 0 | 20 | 0 | 20 | 0 | 0 |
| 3 | Goedere-ontvangs vir 20 | 20 | 0 | 0 | 20 | 0 | 0 |
| 4 | Verkoopsbestelling vir 8 | 20 | 0 | 0 | 20 | 8 | 0 |
| 5 | Verkoopsfaktuur vir 8, gekoppel aan die bestelling | 20 | 0 | 8 | 12 | 0 | 0 |
| 6 | Afleweringsnota vir 8 | 12 | 0 | 0 | 12 | 0 | 0 |

Ná stap 4 is `Qty available` 12: twintig op die rak, agt belowe. Ná stap 5 is dit steeds 12: twintig op die rak, waarvan agt aan 'n kliënt behoort.

## Kyk dieper

Elke hoeveelheid is 'n skakel.

| Klik | Om te sien |
|---|---|
| `Qty on hand` | Hoeveelheid by elke voorraadligging, dan die transaksies |
| `Qty owned` | Elke transaksie vir die item, met 'n lopende totaal |
| `Qty to deliver` | Watter kliënte wag |
| `Qty to receive` | Watter verskaffers nog moet aflewer |
| `Qty reserved` | Die verkoopsbestellings |
| `Qty on order` | Die aankoopsbestellings |

## Herbestelling

Merk `Reorder point` op 'n item en voer die `Qty desired` in. Voeg die kolom `Qty to order` by die lys. Sorteer daarvolgens, en jy het 'n inkopielys wat reeds voorsiening maak vir voorraad wat op pad is en voorraad wat reeds belowe is.

## 'n Negatiewe Aantal voorhande

Manager laat `Qty on hand` onder nul daal en wys dit in rooi. Dit beteken dat meer vertrek het as wat aangekom het, volgens wat jy ingevoer het. Gewone oorsake: 'n goedere-ontvangs wat nie ingevoer is nie, 'n aankoop wat ná die verkoop ingevoer is, of 'n aankoopsfaktuur sonder `Also acts as goods receipt`. Sien [Voorraadprobleme](/inventory/troubleshooting/).
