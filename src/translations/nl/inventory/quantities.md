---
title: "De hoeveelheden die Manager bijhoudt"
navTitle: "Soorten hoeveelheden"
description: "Aanwezige hoeveelheid, Aantal in eigendom, Aantal te leveren, Te ontvangen aantal, Aantal gereserveerd en de rest. Wat ze betekenen, waardoor ze veranderen, en een simulator om het uit te proberen."
sourceHash: "7a78d14c9cc2"
---
De meeste voorraadsystemen houden één getal per artikel bij: hoeveel er zijn. Manager houdt er meerdere bij, omdat er op de vraag “hoeveel hebben we er?” meer dan één eerlijk antwoord is.

Stel dat je gisteren een klant 10 stoelen hebt gefactureerd en dat de stoelen nog in je magazijn op de koerier staan te wachten. Hoeveel stoelen heb je? Er staan er tien. Geen ervan is van jou. Manager laat beide feiten zien.

## Twee vragen

**Van wie is het?** Het eigendom verandert met **facturen**. Door een inkoopfactuur worden goederen van jou. Door een verkoopfactuur worden ze van de klant. Voor je boekhouding telt het eigendom: de waarde van de voorraad op je balans is de waarde van wat van jou is.

**Waar is het?** De plek verandert met **goederenontvangsten en pakbonnen**. Een goederenontvangst legt goederen op je schap. Een pakbon haalt ze eraf. Op deze documenten staat geen geld en ze raken je rekeningen nooit.

Het verschil tussen de twee vragen levert nog twee getallen op: goederen die van jou zijn maar nog niet zijn aangekomen, en goederen op je schap die niet meer van jou zijn.

## De kolommen met hoeveelheden

Klik op het tabblad `Inventory Items` op `Edit columns` om ze te tonen.

| Kolom | Betekenis | Hoe het wordt berekend |
|---|---|---|
| `Qty on hand` | Fysiek in je bezit | Ontvangen goederen min geleverde goederen |
| `Qty to receive` | Je hebt de factuur gekregen, maar de goederen zijn er nog niet | Inkoopfacturen min goederenontvangsten |
| `Qty to deliver` | Je hebt gefactureerd, maar de goederen nog niet overhandigd | Verkoopfacturen min pakbonnen |
| `Qty owned` | Wat van jou is | `Qty on hand` + `Qty to receive` − `Qty to deliver` |
| `Qty reserved` | Toegezegd op verkooporders die nog niet zijn gefactureerd of geleverd | Uit verkooporders |
| `Qty available` | Wat je nog aan een nieuwe klant kunt toezeggen | `Qty on hand` − `Qty to deliver` − `Qty reserved` |
| `Qty on order` | Op inkooporders die nog niet zijn gefactureerd of ontvangen | Uit inkooporders |
| `Qty to be available` | Wat je kunt verkopen zodra alles wat onderweg is, binnen is | `Qty available` + `Qty to receive` + `Qty on order` |
| `Qty desired` | Het voorraadniveau dat je wilt aanhouden | Het bestelpunt dat bij het artikel is ingesteld |
| `Qty to order` | Hoeveel je moet inkopen om weer op het gewenste niveau te komen | `Qty desired` − `Qty to be available`, als dat meer dan nul is |

Deze moet je onthouden:

**Aantal in eigendom = Aanwezige hoeveelheid + Te ontvangen aantal − Aantal te leveren**

## Probeer het uit

Leg documenten vast voor één artikel en kijk wat de getallen doen.

Het voorbeeld begint met de vier documenten en de vier hoeveelheden die er het meest toe doen. Klik op een inkoopfactuur, een goederenontvangst, een verkoopfactuur en een pakbon, en probeer ze daarna in een andere volgorde: lever voordat je factureert, of factureer voordat de goederen binnen zijn.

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

### Hoe orders worden vrijgegeven

Een orderregel telt niet meer als gereserveerd, of als in bestelling, zodra ze **ofwel** is gefactureerd **ofwel** is geleverd, wat het eerst gebeurt. Vanaf dat moment wordt het aantal bijgehouden in `Qty to deliver` of `Qty to receive`, of is het gewoon weg.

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

## Doorklikken

Elke hoeveelheid is een link.

| Klik op | Om te zien |
|---|---|
| `Qty on hand` | De hoeveelheid per voorraadlocatie, daarna de transacties |
| `Qty owned` | Elke transactie voor het artikel, met een lopend totaal |
| `Qty to deliver` | Welke klanten wachten |
| `Qty to receive` | Welke leveranciers nog moeten leveren |
| `Qty reserved` | De verkooporders |
| `Qty on order` | De inkooporders |

## Bijbestellen

Vink bij een artikel `Reorder point` aan en vul `Qty desired` in. Voeg de kolom `Qty to order` toe aan de lijst. Sorteer daarop, en je hebt een boodschappenlijst die al rekening houdt met voorraad die onderweg is en voorraad die al is toegezegd.

## Een negatieve Aanwezige hoeveelheid

Manager laat toe dat `Qty on hand` onder nul komt en toont het getal dan in rood. Het betekent dat er volgens wat je hebt ingevoerd meer is vertrokken dan binnengekomen. Gebruikelijke oorzaken: een goederenontvangst die niet is ingevoerd, een inkoop die na de verkoop is ingevoerd, of een inkoopfactuur zonder `Also acts as goods receipt`. Zie [Voorraadproblemen](/inventory/troubleshooting/).
