---
title: "Rekeningschema"
description: "Hoe je je lijst met rekeningen opbouwt. Groepen, subtotalen, de rekeningen die Manager zelf toevoegt en hoe de indeling je rapporten bepaalt."
sourceHash: "ec0c81c82ef0"
---
Het rekeningschema is de lijst met rekeningen waarover je transacties worden verdeeld. In Manager is het ook de indeling van je tabblad `Summary`, je balans en je winst- en verliesrekening: de volgorde die je hier instelt, is de volgorde waarin ze worden getoond.

Je opent het via `Settings` → `Chart of Accounts`.

## Twee kanten

Het scherm heeft twee panelen.

| Paneel | Bevat | Knoppen |
|---|---|---|
| `Balance Sheet` | Drie vaste koppen: `Assets`, `Liabilities`, `Equity` | `New Group`, `New Account` |
| `Profit and Loss Statement` | Je opbrengsten- en kostengroepen en -rekeningen | `New Group`, `New Account`, `New Total` |

Elke rij heeft een knop `Edit` en pijlen om de rij omhoog of omlaag te verplaatsen.

Er valt geen “rekeningtype” te kiezen. Een rekening is een actiefpost omdat je haar onder `Assets` hebt gezet. Ze is een kostenrekening omdat je haar in een kostengroep hebt gezet.

`Assets` en `Liabilities` kun je geen andere naam geven. `Equity` wel: klik ernaast op `Edit` om het bijvoorbeeld “Verenigingsvermogen” te noemen voor een vereniging of “Stichtingsvermogen” voor een goed doel.

## Eerst plannen, dan bouwen

Het schema bepaalt wat je rapporten je kunnen vertellen. Besteed er dus een paar minuten aan voordat je transacties invoert.

- **Ga uit van de formulieren die je moet indienen.** Als je belastingaangifte afzonderlijk om autokosten en reiskosten vraagt, maak daar dan aparte rekeningen van. Boeken op rekeningen die bij het formulier passen is veel makkelijker dan vlak voor de deadline één rekening uitsplitsen.
- **Bedenk wat je wilt kunnen vergelijken.** Maak één rekening voor elk cijfer dat je maand tegen maand of jaar tegen jaar wilt zien. Verzamel geen details die je nooit gebruikt.
- **Maak rekeningen die meegaan.** Een rekening met transacties kan niet worden verwijderd. “Evenementen” is een goede rekening. “Benefietdiner 2026” niet: die staat jaren later nog op je overzichten. Gebruik een [project](/accountants/divisions-and-projects/) voor eenmalige klussen en maak nooit een rekening per klant.
- **Schrijf op wat waar hoort.** Eén regel per rekening, die zegt welke transacties erop thuishoren, helpt degene die na jou de boekhouding doet.

::: tip Probeer het uit in een testbedrijf
Maak een tweede bedrijf aan, bouw het schema daar op en voer een handvol typische transacties in. Bekijk `Summary` en de rapporten. Een testbedrijf weggooien is makkelijker dan een echte boekhouding reorganiseren.
:::

## Een opbrengsten- of kostenrekening toevoegen

1. Klik aan de kant van `Profit and Loss Statement` op `New Account`.
2. Vul het formulier in en klik op `Create`.

| Veld | Wat het doet |
|---|---|
| `Name` | Hoe de rekening op het scherm en in rapporten heet |
| `Code` | Optioneel. Als je codes gebruikt, staat de rekening in lijsten als “Code - Naam” |
| `Group` | In welke groep de rekening staat. Een rekening zonder groep wordt getoond onder `Uncategorized` |
| `Cash Flow Statement` | Of mutaties tellen als operationele, investerings- of financieringsactiviteiten |
| `Autofill` → `Line description` | Tekst die op een regel wordt gezet wanneer deze rekening wordt gekozen |
| `Autofill` → `Tax Code` | Btw-tarief dat op een regel wordt gezet wanneer deze rekening wordt gekozen. Zichtbaar zodra je een btw-tarief hebt |
| `Inactive` | Verbergt de rekening in lijsten zonder aan de geschiedenis ervan te komen |

::: tip Begin met weinig rekeningen
Maak een rekening aan wanneer je het totaal ervan op een rapport zou willen zien. “Autokosten” is nuttig. Een aparte rekening per voertuig is dat zelden: gebruik daarvoor [projecten of divisies](/accountants/divisions-and-projects/) of een eigen veld.
:::

## Groepen en totalen aan de kant van de winst- en verliesrekening

Groepen brengen rekeningen samen onder een kop met een subtotaal. Wanneer je een groep aanmaakt, geef je aan of het een `Income group` is, een `Expense group`, of een `Subgroup of` een andere groep.

`New Total` voegt tussen groepen een regel met een doorlopend totaal toe. Zo krijg je een winst- en verliesrekening in stappen:

| Regel | Soort |
|---|---|
| Omzet | Baten groep |
| Kostprijs van de omzet | Lasten groep |
| **Brutowinst** | Totaal |
| Bedrijfskosten | Lasten groep |
| **Bedrijfsresultaat** | Totaal |
| Overige opbrengsten | Baten groep |
| Financieringskosten | Lasten groep |
| **Nettowinst (verlies)** | Het eindtotaal, dat er altijd staat. Je kunt het een andere naam geven |

## Een balansrekening toevoegen

Klik aan de kant van `Balance Sheet` op `New Account`. De velden zijn dezelfde. Gebruik eigen balansrekeningen voor zaken waarvoor Manager geen aparte functie heeft, zoals een lening, vooruitbetaalde kosten, nog te betalen kosten of een betaalde waarborgsom.

Gebruik `New Group` om koppen te maken zoals “Vlottende activa” en “Vaste activa”. Groepen kunnen binnen groepen staan.

Controleer voordat je een balansrekening aanmaakt of Manager er niet al een functie voor heeft:

| Voor | Gebruik dit in plaats van een gewone rekening |
|---|---|
| Bankrekeningen, kasgeld, creditcards | Het tabblad `Bank and Cash Accounts` |
| Geld dat klanten je schuldig zijn | `Customers` en `Sales Invoices` |
| Geld dat je leveranciers schuldig bent | `Suppliers` en `Purchase Invoices` |
| Apparatuur en voertuigen | `Fixed Assets` |
| Voorraad | `Inventory Items` |
| Stortingen en privéopnamen van eigenaren | `Capital Accounts` |
| Veel leningen of waarborgsommen van dezelfde soort | `Special Accounts` |
| Loon dat je personeel schuldig bent | `Employees` en `Payslips` |

Elk daarvan houdt een saldo bij per bankrekening, klant, activum of persoon. Een gewone rekening kan dat niet.

::: warning Maak geen eigen rekening “Debiteuren”
Als je een gewone rekening met die naam aanmaakt, kan Manager geen verkoopfacturen aan klanten koppelen, de ouderdom van openstaande bedragen niet bepalen en geen aanbetaling of te veel betaald bedrag met een factuur verrekenen. Hetzelfde geldt voor een zelfgemaakte rekening “Crediteuren”. Voeg een klant of een leverancier toe en de echte rekening verschijnt.
:::

## Rekeningen die Manager voor je toevoegt

Wanneer je een functie gaat gebruiken, verschijnen de rekeningen die ze nodig heeft in het schema. Je kunt ze een andere naam en een code geven en ze naar een andere groep verplaatsen. Verwijderen kan niet zolang de functie in gebruik is. Bij een hernoemde ingebouwde rekening staat op dit scherm nog steeds de oorspronkelijke naam, doorgehaald, naast de nieuwe, zodat je altijd kunt zien welke rekening het is. Voorbeelden:

| Rekening | Verschijnt wanneer |
|---|---|
| `Retained earnings` | Altijd |
| `Cash & cash equivalents` | Je een bank- of kasrekening toevoegt |
| `Accounts receivable` | Je een klant toevoegt |
| `Accounts payable` | Je een leverancier toevoegt |
| `Inventory on hand`, `Inventory - sales`, `Inventory - cost` | Je een voorraadartikel toevoegt |
| `Tax payable` | Je een btw-tarief met een percentage toevoegt |
| `Employee clearing account` | Je een werknemer toevoegt |
| `Fixed assets, at cost`, `Fixed assets, accumulated depreciation`, `Fixed assets - depreciation` | Je een vast activum toevoegt |
| `Capital Accounts` | Je een kapitaalrekening toevoegt |
| `Foreign exchange gains (losses)` | Je een vreemde valuta toevoegt |

De volledige lijst staat in [Ingebouwde rekeningen](/reference/built-in-accounts/).

::: tip Ingebouwde rekeningen vooraf indelen
Een ingebouwde rekening verschijnt pas wanneer de bijbehorende functie een record heeft. Wil je haar plaatsen, hernoemen en een code geven voordat je begint, voeg dan nu één record toe: een bankrekening, een klant, een vast activum. De rekening verschijnt en je kunt haar indelen.
:::

## Alles op volgorde zetten

Gebruik de pijlen op elke rij om rekeningen en groepen te verplaatsen. De volgorde hier is de volgorde op `Summary` en op de financiële overzichten. Gebruikelijk is om activa te ordenen van meest naar minst liquide (bank, vorderingen, voorraad, vaste activa) en schulden van de vroegste naar de laatste vervaldatum.

## Het schema later wijzigen

- **Hernoemen of verplaatsen** van een rekening kan altijd veilig. Rapporten over eerdere perioden gebruiken de nieuwe naam en plaats, omdat het grootboek telkens opnieuw wordt berekend.
- **Samenvoegen** van twee rekeningen: er is geen knop om samen te voegen. Gebruik `Batch Recode` op de tabbladen met transacties, of zoek de transacties op en codeer ze opnieuw, om ze van de ene rekening naar de andere te verplaatsen. Verwijder daarna de lege rekening. Zie [Lijsten en bulkfuncties](/customize/lists-and-bulk-tools/).
- **Verwijderen** van een rekening lukt alleen als niets haar gebruikt. Markeer haar anders als `Inactive`.

## Kant-en-klare schema's

Begin je liever niet vanaf nul, kijk dan onder `Extensions` op de bovenste balk. Er is een bouwer voor rekeningschema's, en sommige landenpakketten bevatten een schema. Zie [Uitbreidingen](/customize/extensions/).
