---
title: "Klanten"
description: "Voeg de personen en bedrijven toe aan wie je op rekening verkoopt, lees af wat elke klant je schuldig is en verstuur rekeningoverzichten."
sourceHash: "810b109ce1fd"
---
Een klant is in Manager iemand aan wie je facturen stuurt en die later betaalt. Voor iemand die direct betaalt, heb je geen klantgegevens nodig: leg een [ontvangst](/banking/receipts-and-payments/) vast en typ de naam in.

Schakel het tabblad `Customers` in met `Customize`.

## Een klant toevoegen

Open `Customers`, klik op `New Customer`, vul het formulier in en klik op `Create`.

| Veld | Wat het doet |
|---|---|
| `Name` | De naam van de klant, die op documenten wordt afgedrukt |
| `Code` | Optioneel. Bij het kiezen van de klant kun je de code typen in plaats van de naam |
| `Credit limit` | Het hoogste bedrag dat je van de klant tegoed wilt hebben. Manager laat zien hoeveel krediet er nog over is. Het houdt je niet tegen als je boven de limiet factureert |
| `Currency` | Zichtbaar als je vreemde valuta hebt. Elke offerte, order, factuur en creditnota voor deze klant luidt dan in die valuta |
| `Billing address` | Wordt automatisch ingevuld op offertes, orders, facturen en creditnota's |
| `Delivery address` | Wordt ingevuld op pakbonnen. Zichtbaar als je het tabblad `Delivery Notes` gebruikt |
| `Email` | Wordt gebruikt als je een document naar de klant e-mailt |
| `Division` | Zichtbaar als je divisies gebruikt |
| `Control account` | Zichtbaar als je eigen controlerekeningen voor klanten hebt aangemaakt |
| `Autofill` → `Sales Invoice` → `Due date` | Je betalingstermijn voor deze klant, bijvoorbeeld `Net` 30 `Days`. Nieuwe facturen voor de klant beginnen met deze termijn |
| `Autofill` → `Billable Time` → `Hourly rate` | Zichtbaar als je factureerbare tijd gebruikt |
| `Inactive` | Verbergt de klant in lijsten. De historie blijft bewaard |

::: tip Waar codes goed voor zijn
Met een `Code` houd je twee klanten met dezelfde naam uit elkaar. Je kunt er ook elke afdeling of vestiging van één grote klant mee als aparte klant opzetten, elk met eigen facturen en een eigen saldo.
:::

Wil je nog iets anders over een klant bijhouden, zoals een bezorgroute of een verkoopregio, voeg dan een [eigen veld](/customize/custom-fields/) toe.

Een nieuwe klant is je niets schuldig. Was een klant je al geld schuldig toen je met Manager begon, voer dan de onbetaalde facturen in: zie [Beginsaldi](/accountants/starting-balances/).

## Een klant verwijderen

Je kunt een klant alleen verwijderen zolang er niets naar verwijst: `Edit` en daarna `Delete`. Zodra een klant facturen of andere transacties heeft, weigert Manager dat en toont het wat er naar de klant verwijst. Vink in dat geval `Inactive` aan. Haal het vinkje weer weg als de klant terugkomt.

## De lijst lezen

Kies met `Edit columns` welke kolommen je wilt zien. De nuttigste:

| Kolom | Betekenis |
|---|---|
| `Accounts receivable` | Wat de klant je nu schuldig is, in de valuta van de klant. Klik erop voor de transacties erachter |
| `Status` | `Paid` als het saldo nul is, `Unpaid` als de klant jou iets schuldig is, `Overpaid` als jij de klant iets schuldig bent |
| `Available credit` | `Credit limit` min `Accounts receivable`. Leeg als er geen limiet is ingesteld |
| `Uninvoiced` | Factureerbare tijd en factureerbare kosten voor de klant die je nog niet hebt gefactureerd. Klik erop om ze te factureren |
| `Qty to deliver` | Goederen die je aan de klant hebt gefactureerd maar nog niet hebt geleverd |
| `Qty to invoice` | Goederen die je aan de klant hebt geleverd maar nog niet hebt gefactureerd |
| `Withholding tax receivable` | Belasting die de klant op betalingen heeft ingehouden en waarvoor je nog op een verklaring wacht |
| `Sales Invoices`, `Sales Orders`, `Sales Quotes`, `Credit Notes`, `Delivery Notes`, `Receipts` | Hoeveel de klant er van elk heeft. Klik op een aantal om ze te bekijken |

Het totaal van de kolom `Accounts receivable` is de regel `Accounts receivable` op je balans.

## Een klant met een creditsaldo

`Overpaid` en een negatief bedrag bij `Accounts receivable` betekenen dat jij de klant iets schuldig bent. Dat gebeurt als:

- de klant een aanbetaling heeft gedaan voordat je factureerde,
- de klant twee keer of te veel heeft betaald, of
- je een creditnota hebt uitgereikt nadat de klant al had betaald.

Het tegoed wordt automatisch verrekend met de volgende factuur van de klant. Wil je het geld liever terugbetalen, zie dan [Creditnota's en terugbetalingen](/sales/credit-notes/).

## Rekeningoverzichten

Een rekeningoverzicht is een samenvatting die je naar een klant stuurt om eraan te herinneren wat er nog openstaat. Er zijn twee soorten, allebei onder `Reports`:

| Rapport | Toont | Gebruik het |
|---|---|---|
| `Customer Statements (Unpaid Invoices)` | Elke onbetaalde factuur met vervaldatum en openstaand bedrag | Om op betaling aan te dringen |
| `Customer Statements (Transactions)` | Elke factuur, creditnota en betaling in een periode, met een doorlopend saldo | Als een klant de eigen administratie met die van jou wil vergelijken |

Klik op het rapport en daarna op `New Report`, kies de klant en de datums en klik op `Create`. Vanuit het rekeningoverzicht kun je het met `Print` afdrukken, er met `PDF` een pdf van maken of het met `Email` versturen.

Een rekeningoverzicht heeft geen invloed op je boekhouding. Op een overzicht met transacties staan facturen in debet (de klant is je meer schuldig) en betalingen in credit (de klant is je minder schuldig).

::: note Contante verkopen staan niet op rekeningoverzichten
Een rekeningoverzicht toont wat er via het saldo `Accounts receivable` van de klant is gelopen. Een verkoop die alleen als ontvangst op een opbrengstenrekening is vastgelegd, heeft dat saldo nooit geraakt en staat er dus niet op, ook niet als je de klant hebt gekozen bij `Paid by`.
:::

## Wie je geld schuldig is, en hoe lang al

`Reports` → `Aged Receivables` zet de onbetaalde facturen op een rij naar hoe lang ze al vervallen zijn. Bekijk het elke week. Zie [Alle rapporten](/reports/all-reports/).

## Klantportaal

In de server- en de cloudeditie kun je een klant online de eigen documenten laten inzien.

### Een portaal aanmaken

Ga naar `Settings` → `Customer Portals`, klik op `New Customer Portal`, kies de klant en vink aan wat de klant mag zien: verkoopoffertes, verkooporders, verkoopfacturen, creditnota's, pakbonnen.

### De klant toegang geven

Er is geen gebruikersnaam of wachtwoord. Het portaal is een webadres met een lange willekeurige code erin, en iedereen die het adres heeft, kan het openen.

1. Klik in `Settings` → `Customer Portals` op `View` bij het portaal.
2. In het veld `Customer Portal` staat een link, `Go to Customer Portal`. Kopieer het adres van de link.
3. Stuur het adres naar de klant.

### Wat de klant ziet

- Een pagina `Summary` met naam, factuuradres, afleveradres en e-mailadres zoals die bij jou bekend zijn.
- Een lijst voor elke soort document die je hebt aangevinkt. De lijst met facturen toont van elke factuur het totaal, het openstaande bedrag en of de factuur betaald is.
- Elk document kan worden geopend en afgedrukt.

Het portaal is alleen-lezen. De klant kan niets wijzigen en ziet geen ontvangsten, rekeningoverzichten of rapporten. Het leest je actuele gegevens, dus een nieuwe of gewijzigde factuur is zichtbaar zodra de klant weer kijkt.

### Goed om te weten

- De browser van de klant moet jouw Manager kunnen bereiken. In de cloudeditie is dat altijd zo. In de servereditie moet je server vanaf internet bereikbaar zijn. In de desktopeditie werkt de link alleen op je eigen computer.
- Wil je wijzigen wat de klant ziet, bewerk dan het portaal en vink documentsoorten aan of uit.
- Wil je het portaal sluiten, bewerk het dan en klik op `Delete`. Het adres werkt dan meteen niet meer.

::: warning Behandel de link als een sleutel
Iedereen die het adres in handen krijgt, ziet dezelfde documenten, met jouw prijzen erop. Het adres is niet te raden, maar wel door te sturen. Vink alleen de documentsoorten aan die de klant nodig heeft, en verwijder het portaal als het adres in verkeerde handen valt.
:::

## Een leverancier die ook klant is

Maak de relatie op elk van beide tabbladen één keer aan. Vanuit het scherm `View` van een klant neemt `Copy to` → `New Supplier` de gegevens over. De twee saldi worden apart bijgehouden. Wil je het ene met het andere verrekenen, zie dan [Leveranciers betalen](/purchases/paying-suppliers/).
