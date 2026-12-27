---
title: "De hoeveelheden die Manager bijhoudt"
navTitle: "Soorten hoeveelheden"
description: "Aanwezige hoeveelheid, Aantal in eigendom, Aantal te leveren, Hoeveelheid om te factureren, Te ontvangen aantal, Aantal gereserveerd en de rest. Wat ze betekenen, waardoor ze veranderen, en een simulator om het uit te proberen."
sourceHash: "41f0388ef16c"
---
De meeste voorraadsystemen houden één getal per artikel bij: hoeveel er zijn. Manager houdt er meerdere bij, omdat er op de vraag “hoeveel hebben we er?” meer dan één eerlijk antwoord is.

Stel dat je gisteren een klant 10 stoelen hebt gefactureerd en dat de stoelen nog in je magazijn op de koerier staan te wachten. Hoeveel stoelen heb je? Er staan er tien. Geen ervan is van jou. Manager laat beide feiten zien.

## Twee vragen

**Van wie is het?** Het eigendom verandert met **facturen**. Door een inkoopfactuur worden goederen van jou. Door een verkoopfactuur worden ze van de klant. Voor je boekhouding telt het eigendom: de waarde van de voorraad op je balans is de waarde van wat van jou is.

**Waar is het?** De plek verandert met **goederenontvangsten en pakbonnen**. Een goederenontvangst legt goederen op je schap. Een pakbon haalt ze eraf. Op deze documenten staat geen geld en ze raken je rekeningen nooit.

Het verschil tussen de twee vragen levert nog twee getallen op: goederen die van jou zijn maar nog niet zijn aangekomen, en goederen op je schap die niet meer van jou zijn.

Het verschil kan ook de andere kant op gaan, als goederen eerder bewegen dan de factuur: goederen op je schap die nog niet van jou zijn, en goederen die zijn vertrokken maar nog van jou zijn. Dat levert er nog twee op.

## De kolommen met hoeveelheden

Klik op het tabblad `Inventory Items` op `Edit columns` om ze te tonen.

| Kolom | Betekenis | Hoe het wordt berekend |
|---|---|---|
| `Qty on hand` | Fysiek in je bezit | Ontvangen goederen min geleverde goederen |
| `Qty to receive` | Je hebt de factuur gekregen, maar de goederen zijn er nog niet | Inkoopfacturen min goederenontvangsten |
| `Qty awaiting invoice` | De goederen zijn aangekomen, maar de leverancier heeft je nog niet gefactureerd | Goederenontvangsten min inkoopfacturen |
| `Qty to deliver` | Je hebt gefactureerd, maar de goederen nog niet overhandigd | Verkoopfacturen min pakbonnen |
| `Qty to invoice` | Je hebt de goederen overhandigd, maar nog niet gefactureerd | Pakbonnen min verkoopfacturen |
| `Qty owned` | Wat van jou is | `Qty on hand` + `Qty to receive` − `Qty awaiting invoice` − `Qty to deliver` + `Qty to invoice` |
| `Qty reserved` | Toegezegd op verkooporders die nog niet zijn gefactureerd of geleverd | Uit verkooporders |
| `Qty available` | Wat je nog aan een nieuwe klant kunt toezeggen | `Qty on hand` − `Qty to deliver` − `Qty reserved` |
| `Qty on order` | Op inkooporders die nog niet zijn gefactureerd of ontvangen | Uit inkooporders |
| `Qty to be available` | Wat je kunt verkopen zodra alles wat onderweg is, binnen is | `Qty available` + `Qty to receive` + `Qty on order` |
| `Qty desired` | Het voorraadniveau dat je wilt aanhouden | Het bestelpunt dat bij het artikel is ingesteld |
| `Qty to order` | Hoeveel je moet inkopen om weer op het gewenste niveau te komen | `Qty desired` − `Qty to be available`, als dat meer dan nul is |

`Qty to deliver` en `Qty to invoice` zijn twee kanten van één saldo, dat per klant wordt bijgehouden: verkoopfacturen min pakbonnen. Als een klant voor meer is gefactureerd dan je hebt geleverd, is het verschil `Qty to deliver`. Als je meer hebt geleverd dan gefactureerd, is het `Qty to invoice`. Een klant heeft nooit beide voor hetzelfde artikel.

`Qty to receive` en `Qty awaiting invoice` werken op dezelfde manier per leverancier.

Omdat het saldo per klant en per leverancier wordt bijgehouden, heft het ene het andere niet op. Als je de ene klant nog 10 stoelen moet leveren en een andere klant 4 stoelen hebt geleverd zonder te factureren, toont het artikel `Qty to deliver` 10 en `Qty to invoice` 4.

Deze moet je onthouden, als de factuur altijd eerst komt:

**Aantal in eigendom = Aanwezige hoeveelheid + Te ontvangen aantal − Aantal te leveren**

De volledige versie, voor als goederen ook vóór de factuur bewegen:

**Aantal in eigendom = Aanwezige hoeveelheid + Te ontvangen aantal − Qty awaiting invoice − Aantal te leveren + Hoeveelheid om te factureren**

## Probeer het uit

Leg documenten vast voor één artikel en kijk wat de getallen doen.

Het voorbeeld begint met de vier documenten en de vier hoeveelheden die er het meest toe doen. Klik op een inkoopfactuur, een goederenontvangst, een verkoopfactuur en een pakbon, en probeer ze daarna in een andere volgorde: lever voordat je factureert, of ontvang goederen voordat de leverancier je factureert. `Qty to invoice` en `Qty awaiting invoice` verschijnen in het voorbeeld zodra je ze voor het eerst nodig hebt.

Als dat duidelijk is, haal je er met de knop “+ … toevoegen” boven in het voorbeeld facturen bij die de voorraad in één stap verplaatsen, daarna orders en daarna het bijbestellen.

<div data-widget="inventory-qty"></div>

## Wat elk document verandert

`q` is het aantal op de regel. Een streepje betekent: geen verandering.

| Document | In eigendom | Aanwezig | Te ontvangen | Te leveren | Gereserveerd | In bestelling |
|---|---|---|---|---|---|---|
| Inkooporder | – | – | – | – | – | +q |
| Inkoopfactuur | +q | – | +q | – | – | −q als ze aan de order is gekoppeld |
| Inkoopfactuur met `Also acts as goods receipt` | +q | +q | – | – | – | −q als gekoppeld |
| Goederenontvangst | – | +q | −q | – | – | −q als gekoppeld en nog niet gefactureerd |
| Debetnota (retour naar leverancier) | −q | – | −q | – | – | – |
| Debetnota met `Also acts as goods receipt` | −q | −q | – | – | – | – |
| Verkooporder | – | – | – | – | +q | – |
| Verkoopfactuur | −q | – | – | +q | −q als ze aan de order is gekoppeld | – |
| Verkoopfactuur met `Also acts as delivery note` | −q | −q | – | – | −q als gekoppeld | – |
| Pakbon | – | −q | – | −q | −q als gekoppeld en nog niet gefactureerd | – |
| Creditnota (retour van klant) | +q | – | – | −q | – | – |
| Creditnota met `Also acts as delivery note` | +q | +q | – | – | – | – |
| Ontvangst met het artikel op een regel (contante verkoop) | −q | −q | – | – | – | – |
| Betaling of onkostendeclaratie met het artikel (contante inkoop) | +q | +q | – | – | – | – |
| Voorraadafschrijving | −q | −q | – | – | – | – |
| Voorraadverplaatsing | – | −q op de ene locatie, +q op de andere | – | – | – | – |
| Productieorder | Eindproduct +, materialen − | Hetzelfde | – | – | – | – |

Contante verkopen en contante inkopen verplaatsen de goederen meteen: er is geen fase “te leveren” als de klant met de goederen de deur uit loopt.

### Als goederen vóór de factuur bewegen

De tabel hierboven gaat ervan uit dat de factuur eerst komt. Als de goederen eerst bewegen, verandert de andere hoeveelheid van het paar:

| Document | Wat er verandert |
|---|---|
| Pakbon voor goederen die nog niet zijn gefactureerd | `Qty to invoice` +q, en `Qty to deliver` verandert niet |
| Verkoopfactuur voor goederen die al zijn geleverd | `Qty to invoice` −q, en `Qty to deliver` verandert niet |
| Goederenontvangst voor goederen die nog niet zijn gefactureerd | `Qty awaiting invoice` +q, en `Qty to receive` verandert niet |
| Inkoopfactuur voor goederen die al zijn ontvangen | `Qty awaiting invoice` −q, en `Qty to receive` verandert niet |

In eigendom en aanwezig veranderen zoals in de tabel hierboven.

Manager koppelt facturen en bewegingen per klant en artikel, of per leverancier en artikel, niet document voor document. Op de verkoopfactuur hoeft de pakbon niet te worden genoemd, en geen van beide hoeft aan een verkooporder te zijn gekoppeld.

Een document kan van allebei een deel doen. Als een klant is gefactureerd voor 6 stoelen die nog bij jou staan en je er 10 levert, daalt `Qty to deliver` met 6 en stijgt `Qty to invoice` met 4.

### Hoe orders worden vrijgegeven

Een orderregel telt niet meer als gereserveerd, of als in bestelling, zodra ze **ofwel** is gefactureerd **ofwel** is geleverd, wat het eerst gebeurt. Vanaf dat moment wordt het aantal bijgehouden per klant of leverancier, niet per order, of is het gewoon weg:

| Wat er eerst gebeurde | Waar het aantal naartoe gaat |
|---|---|
| Verkoopfactuur | `Qty to deliver`, tot je levert |
| Pakbon | `Qty to invoice`, tot je factureert |
| Inkoopfactuur | `Qty to receive`, tot de goederen aankomen |
| Goederenontvangst | `Qty awaiting invoice`, tot de leverancier je factureert |

Daarom is een van de twee genoeg om de order af te handelen. Welke helft er ook nog moet komen, er is een hoeveelheid die je eraan blijft herinneren.

Daarvoor moet de factuur of pakbon aan de order zijn gekoppeld. Dat is zo als je het document vanuit de order aanmaakt met `Copy to`, of als je de order op het formulier kiest.

## Het selectievakje dat alles bepaalt

Op een verkoopfactuur: `Also acts as delivery note`.
Op een inkoopfactuur: `Also acts as goods receipt`.

| | Vakje aangevinkt | Vakje niet aangevinkt |
|---|---|---|
| Verkoopfactuur | De goederen gaan nu uit `Qty on hand` | De goederen blijven aanwezig en staan in `Qty to deliver` tot je een pakbon invoert |
| Inkoopfactuur | De goederen worden nu aan `Qty on hand` toegevoegd | De goederen staan in `Qty to receive` tot je een goederenontvangst invoert |

Dit is een keuze per document, geen instelling voor het bedrijf of het artikel. Manager kijkt niet of de tabbladen `Delivery Notes` of `Goods Receipts` zijn ingeschakeld.

::: warning De meest gemaakte voorraadfout
Als je het vakje nooit aanvinkt en nooit pakbonnen of goederenontvangsten invoert, blijft `Qty on hand` staan waar het begon, terwijl `Qty to deliver` en `Qty to receive` onbeperkt groeien. `Qty owned` klopt nog wel.

Bepaal hoe je werkt en stel dat dan in bij `Form Defaults`:

- **Goederen gaan mee met de factuur:** vink beide vakjes aan in `Form Defaults` voor verkoopfacturen en inkoopfacturen.
- **Goederen gaan apart:** laat de vakjes uitgevinkt en gebruik de tabbladen `Delivery Notes` en `Goods Receipts`.
:::

## Uitgewerkt voorbeeld

Je verkoopt stoelen. Er ligt niets op voorraad.

| Stap | Document | Aanwezig | Te ontvangen | Te leveren | In eigendom | Gereserveerd | In bestelling |
|---|---|--:|--:|--:|--:|--:|--:|
| 1 | Inkooporder voor 20 | 0 | 0 | 0 | 0 | 0 | 20 |
| 2 | Inkoopfactuur voor 20, gekoppeld aan de order | 0 | 20 | 0 | 20 | 0 | 0 |
| 3 | Goederenontvangst voor 20 | 20 | 0 | 0 | 20 | 0 | 0 |
| 4 | Verkooporder voor 8 | 20 | 0 | 0 | 20 | 8 | 0 |
| 5 | Verkoopfactuur voor 8, gekoppeld aan de order | 20 | 0 | 8 | 12 | 0 | 0 |
| 6 | Pakbon voor 8 | 12 | 0 | 0 | 12 | 0 | 0 |

Na stap 4 is `Qty available` 12: twintig op het schap, acht toegezegd. Na stap 5 is het nog steeds 12: twintig op het schap, waarvan acht van een klant zijn.

Dezelfde verkoop, maar nu gaan de goederen eerst de deur uit. Stap 1 tot en met 4 zijn zoals hierboven.

| Stap | Document | Aanwezig | Te leveren | Te factureren | In eigendom | Gereserveerd |
|---|---|--:|--:|--:|--:|--:|
| 4 | Verkooporder voor 8 | 20 | 0 | 0 | 20 | 8 |
| 5 | Pakbon voor 8, gekoppeld aan de order | 12 | 0 | 8 | 20 | 0 |
| 6 | Verkoopfactuur voor 8 | 12 | 0 | 0 | 12 | 0 |

Na stap 5 zijn de stoelen vertrokken, reserveert de order niets meer en zijn er nog steeds 20 van jou: de acht in `Qty to invoice` blijven van jou tot je ze factureert.

## Doorklikken

Elke hoeveelheid is een link.

| Klik op | Om te zien |
|---|---|
| `Qty on hand` | De hoeveelheid per voorraadlocatie, daarna de transacties |
| `Qty owned` | Elke transactie voor het artikel, met een lopend totaal |
| `Qty to deliver` | Welke klanten wachten |
| `Qty to invoice` | Welke klanten goederen hebben die je nog niet hebt gefactureerd |
| `Qty to receive` | Welke leveranciers nog moeten leveren |
| `Qty awaiting invoice` | Welke leveranciers je nog moeten factureren |
| `Qty reserved` | De verkooporders |
| `Qty on order` | De inkooporders |

## Bijbestellen

Vink bij een artikel `Reorder point` aan en vul `Qty desired` in. Voeg de kolom `Qty to order` toe aan de lijst. Sorteer daarop, en je hebt een boodschappenlijst die al rekening houdt met voorraad die onderweg is en voorraad die al is toegezegd.

## Waarom het zo werkt

Bij drie keuzes in de manier waarop Manager telt, is het goed om de redenen te kennen.

### Een order heeft maar een van de twee nodig

Het kan lijken alsof een order open zou moeten blijven tot ze zowel gefactureerd als geleverd is. Manager laat de order los na de eerste van de twee, om deze redenen:

- **Niet iedereen gebruikt beide documenten.** Als je `Also acts as delivery note` aanvinkt, of leveringen helemaal niet bijhoudt, zou een regel die op beide wacht elke order voor altijd open laten staan.
- **Er hoeft maar één document aan de order te zijn gekoppeld.** De tweede helft wordt gevonden op klant en artikel, en telt dus mee, ook als niemand de order erop heeft gekozen.
- **Er gaat niets verloren.** De helft die nog moet komen wordt niet vergeten, maar verplaatst: naar `Qty to deliver` of `Qty to invoice` bij een verkoop, naar `Qty to receive` of `Qty awaiting invoice` bij een inkoop. Die getallen blijven staan tot het tweede document is ingevoerd.

Een order beantwoordt dus één vraag: staat er nog iets op waar niemand iets mee heeft gedaan? Wat je een klant nog verschuldigd bent, of wat een klant jou nog verschuldigd is, is een vraag over de klant, en daar beantwoordt Manager die ook.

### Facturen en leveringen worden per artikel gekoppeld, niet een voor een

Tien stoelen van dezelfde soort zijn onderling uitwisselbaar. Als je er 10 in drie ritten bij een klant hebt geleverd en ze aan het eind van de maand in één keer factureert, maakt het niet uit welke factuurregel bij welke rit hoort: 10 geleverd en 10 gefactureerd, dan staat er niets meer open.

Daarom hoeven op een verkoopfactuur de pakbonnen niet te worden genoemd, en werkt het zonder extra stappen om veel kleine leveringen in één keer te factureren.

### Elke klant en elke leverancier wordt apart geteld

Goederen die je de ene klant nog moet leveren, worden niet gedekt door goederen die je aan iemand anders hebt geleverd. Als de twee bij elkaar werden opgeteld, zouden 10 stoelen die je de ene klant nog moet leveren en 10 die je zonder factuur aan een andere hebt geleverd eruitzien alsof er niets te doen is, terwijl er twee dingen te doen zijn. Voor leveranciers geldt hetzelfde.

## Een negatieve Aanwezige hoeveelheid

Manager laat toe dat `Qty on hand` onder nul komt en toont het getal dan in rood. Het betekent dat er volgens wat je hebt ingevoerd meer is vertrokken dan binnengekomen. Gebruikelijke oorzaken: een goederenontvangst die niet is ingevoerd, een inkoop die na de verkoop is ingevoerd, of een inkoopfactuur zonder `Also acts as goods receipt`. Zie [Voorraadproblemen](/inventory/troubleshooting/).
