---
title: "De API en toegangstokens"
navTitle: "De API"
description: "Laat andere software je gegevens in Manager lezen en schrijven. Wat de API kan, hoe een programma inlogt en waar de referentie staat."
sourceHash: "71ce3c43e84a"
---
Manager heeft een programmeerinterface, een API, waarmee andere software met je gegevens kan werken: een webwinkel die facturen aanmaakt, een script dat transacties importeert, een rapportagetool die saldi uitleest.

Je hebt de API alleen nodig als jij, of een ontwikkelaar die voor je werkt, Manager aan iets anders koppelt. Hij is het nuttigst in de server- en de cloudeditie, die voor andere software via het netwerk bereikbaar zijn.

## Wat de API kan

Bijna alles wat de formulieren kunnen:

- Lijsten en afzonderlijke records **lezen**: klanten, facturen, ontvangsten, voorraadartikelen, instellingen.
- Ze **aanmaken, bijwerken en verwijderen**.
- **Rapporten** en weergaven **lezen**.
- **Bijlagen uploaden.**

Een programma dat als gebruiker is ingelogd, kan doen wat die gebruiker mag doen: een gebruiker die ontvangsten niet op het scherm kan verwijderen, kan ze ook niet via de API verwijderen.

Met de blokkeerdatum ligt het anders. Die wordt gecontroleerd door de formulieren op het scherm, niet door de API, dus een programma kan nog steeds in een geblokkeerde periode schrijven. Bouw die controle in je programma in als dat voor jou van belang is.

## Hoe verzoeken eruitzien

Verzoeken zijn gewone HTTPS-verzoeken die JSON versturen en ontvangen. Records worden aangeduid met een sleutel, en velden die naar andere records verwijzen, zoals de klant op een factuur, bevatten de sleutel van dat record.

In grote lijnen:

```
GET https://your-server/api4/<path from the reference>?business=<business name>
Authorization: Basic <username:password, Base64-encoded>
```

- **Inloggen.** Stuur in de server- en de cloudeditie bij elk verzoek de gebruikersnaam en het wachtwoord van een Manager-gebruiker mee, met HTTP Basic-authenticatie. Maak een gebruiker aan voor het programma en geef die alleen de toegang die nodig is. De desktopeditie heeft geen gebruikers en vereist geen login.
- **Het bedrijf kiezen.** Geef de naam van het bedrijf op in de queryparameter ``business`` of in de header ``Manager-Business``. ``GET /api4/businesses`` geeft een lijst van de bedrijven en heeft er zelf geen nodig.

Als je verzoeken sneller verstuurt dan de server ze aanneemt, antwoordt hij met status 429 en vraagt hij je het na een seconde opnieuw te proberen.

## De referentie

Elke bewerking heeft een eigen specificatie, met de velden van elk record, in het OpenAPI-formaat dat de meeste ontwikkeltools kunnen lezen. De specificaties staan op [www.manager.io](https://www.manager.io/extend/).

Je eigen installatie biedt dezelfde specificaties aan voor de versie die je gebruikt, op ``/openapi/<operation>.json``. Haal daar de exacte paden en veldnamen uit: ze worden uit de software zelf gegenereerd en zijn dus altijd actueel.

## Toegangstokens

Een toegangstoken is een oudere manier waarop een programma inlogt: een geheime sleutel die bij één bedrijf hoort en de plaats inneemt van een gebruikersnaam en wachtwoord. De huidige API, op ``/api4``, accepteert geen toegangstokens. Gebruik voor nieuw werk een gebruikersnaam en wachtwoord.

Als je een programma hebt dat al een token gebruikt:

1. Open het bedrijf en ga naar `Settings` → `Access Tokens`.
2. Klik op `New Access Token` en geef het token een naam die zegt waarvoor het dient, bijvoorbeeld “Webwinkel”.
3. Open het token. Het scherm toont het adres waar de verzoeken naartoe moeten en de geheime sleutel. De geheime sleutel wordt maar één keer getoond: kopieer hem nu en bewaar hem veilig.

Geef elk programma een eigen token, zodat je er één kunt intrekken zonder dat de andere er last van hebben. Om de toegang in te trekken, verwijder je het token.

::: warning Behandel een token als een wachtwoord
Iedereen die de geheime sleutel heeft, kan je boekhouding lezen en wijzigen. Verstuur hem niet per e-mail, zet hem niet op een webpagina en commit hem niet naar een coderepository. Hetzelfde geldt voor het wachtwoord van een gebruiker die je voor een programma hebt aangemaakt.
:::

## Tips voor ontwikkelaars

- **Ontwikkel op een kopie.** Importeer een back-up als tweede bedrijf en laat je programma daarmee werken zolang je ontwikkelt.
- **Bekijk eerst een echt record.** Maak er een aan op het scherm, lees het via de API en gebruik het resultaat als sjabloon voor wat je verstuurt.
- **Namen en codes.** Geef klanten, artikelen en rekeningen een `Code` als je een eigen, vaste identificatie nodig hebt om ze mee op te zoeken.
- **Boek geen grootboekposten.** Maak documenten aan: een verkoopfactuur, een ontvangst. Manager leidt de boekingen daaruit af, precies zoals bij documenten die met de hand zijn ingevoerd. Zie [Wat elke transactie boekt](/reference/postings/).
- **In bulk importeren zonder code.** Gaat het om een eenmalige import, dan heb je misschien genoeg aan `Batch Create` vanuit een spreadsheet: zie [Lijsten en bulkfuncties](/customize/lists-and-bulk-tools/).

## Uitbreidingen gebruiken dezelfde API

Een [uitbreiding](/customize/extensions/) is een webpagina die binnen Manager wordt getoond en de API ``/api4`` aanroept als de ingelogde gebruiker. Wil je een hulpmiddel maken voor mensen die met Manager werken, en geen koppeling met een ander systeem, schrijf dan een uitbreiding.

## Deze handleidingen zijn beschikbaar voor AI-agents

Elke handleiding op deze site is ook gepubliceerd als gewone Markdown, met een index op [/llms.txt](/llms.txt) en alles in één bestand op [/llms-full.txt](/llms-full.txt). Een AI-assistent die je met Manager helpt of een koppeling schrijft, kan die lezen.
