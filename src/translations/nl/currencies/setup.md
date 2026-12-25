---
title: "Valuta instellen"
description: "Stel de basisvaluta in, voeg vreemde valuta toe en voer wisselkoersen in."
sourceHash: "679d68fe80f9"
---
De valuta-instellingen staan onder `Settings` → `Currencies`. Er zijn drie onderdelen: `Base Currency`, `Foreign Currencies` en `Exchange Rates`.

## Basisvaluta

De valuta waarin je boekhouding en je rapporten zijn. Meestal de valuta van het land waar je actief bent en belasting betaalt.

Open `Base Currency` en vul in:

| Veld | Voorbeeld |
|---|---|
| `Code` | USD |
| `Name` | Amerikaanse dollar |
| Symbool vóór het bedrag | $ |
| Symbool na het bedrag | (leeg) |
| Decimalen | 2 |

::: warning Stel haar één keer in
Kies de basisvaluta voordat je transacties invoert en wijzig haar daarna niet meer. Als je de code of het aantal decimalen later wijzigt, worden er geen bedragen omgerekend.
:::

## Vreemde valuta

Open `Foreign Currencies` en klik op `New Foreign Currency` voor elke valuta waarin je zaken doet. De velden zijn dezelfde als bij de basisvaluta.

Zet een valuta op `Inactive` als je haar niet meer gebruikt.

Als je de eerste vreemde valuta toevoegt, wordt de rekening `Foreign exchange gains (losses)` aangemaakt en verschijnen er valutavelden bij bankrekeningen, klanten, leveranciers, werknemers en bijzondere rekeningen.

## Wisselkoersen

Open `Exchange Rates` en klik op `New Exchange Rate`.

| Veld | Wat je invult |
|---|---|
| `Date` | De datum vanaf wanneer de koers geldt |
| `Currency` | De vreemde valuta |
| `Exchange rate` | Hoeveel eenheden van de basisvaluta één eenheid van de vreemde valuta waard is |

Op het formulier staat bijvoorbeeld `1 EUR = [ ] USD`. Heb je de koers andersom, gebruik dan de knop naast het veld om hem om te draaien, zodat er `1 USD = [ ] EUR` staat.

### Hoe koersen worden gebruikt

- Een koers geldt **vanaf zijn datum tot de volgende koers** die je voor die valuta invoert. Je hebt niet voor elke dag een koers nodig.
- Als een document een koers nodig heeft, neemt Manager de meest recente koers op of vóór de datum van het document.
- Als een rapport een saldo in vreemde valuta waardeert, neemt het de meest recente koers op of vóór de rapportdatum.

### Hoe vaak je koersen invoert

| Jouw situatie | Voer koersen in |
|---|---|
| Een handvol buitenlandse transacties per jaar | Op de datum van elke transactie, en aan het eind van het jaar |
| Regelmatige handel met het buitenland | Minstens maandelijks, aan het eind van de maand |
| Banksaldi in vreemde valuta die van belang zijn voor je resultaat | Telkens wanneer je rapporten maakt |

Voer altijd een koers in voor de **einddatum van je boekjaar**, zodat de balans saldi in vreemde valuta tegen de slotkoers waardeert.

::: warning Een ontbrekende koers betekent 1
Als Manager voor een valuta helemaal geen koers vindt, gebruikt het 1: één euro telt dan als één dollar. Je krijgt geen waarschuwing. Ziet een saldo in vreemde valuta er volkomen verkeerd uit, controleer dan of de valuta wisselkoersen heeft.
:::

### Koersen ophalen

Ga naar `Settings` → `Web Services` en schakel de dienst voor wisselkoersen in. Naast de wisselkoersvelden verschijnt dan een knop om te vernieuwen, die de koers voor die datum ophaalt.

### De koersen op documenten controleren

Elk document bewaart de koers waarmee het is opgeslagen. De lijst `Exchange Rates` heeft een kolom `Transactions`, die laat zien hoeveel transacties in de periode van elke koers vallen. Klik erop om de eigen koers van elke transactie te vergelijken met de koers in de tabel, en om ze in bulk bij te werken als je koersen te laat hebt ingevoerd.

## Aangeven wie en wat in een vreemde valuta is

Kies bij elk van deze de valuta in het veld `Currency`:

- [Bank- en kasrekeningen](/banking/bank-accounts/)
- [Klanten](/sales/customers/)
- [Leveranciers](/purchases/suppliers/)
- [Werknemers](/payroll/employees/)
- [Bijzondere rekeningen](/assets/special-accounts/)

Laat het veld leeg voor de basisvaluta.

::: warning Kies de valuta vóór de eerste transactie
Stel de valuta van een klant, leverancier of bankrekening in op het moment dat je die aanmaakt. Als je de valuta later wijzigt, wordt elk bestaand bedrag van dat record opgevat als een bedrag in de nieuwe valuta.
:::

Een klant die je in twee valuta factureert, heeft twee klantrecords nodig, één per valuta.

## Beginsaldi

Als je begint met saldi in vreemde valuta, voer dan de koers voor elke valuta in onder `Settings` → `Starting Balances` → `Exchange Rates`. Die koers rekent beginsaldi in vreemde valuta om en wordt gebruikt totdat je een koers met een datum invoert. Zie [Beginsaldi](/accountants/starting-balances/).
