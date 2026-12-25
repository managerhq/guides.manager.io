---
title: "Fakturerbar tid og fakturerbare udgifter"
navTitle: "Fakturerbar tid og udgifter"
description: "Registrér løbende de timer, du arbejder, og de omkostninger, du betaler på en kundes vegne, og fakturér dem senere i ét trin."
sourceHash: "ae06c467bf8b"
---
Hvis du tager betaling pr. time eller lægger ud for en kunde og viderefakturerer omkostningerne, har du brug for et sted at samle beløbene, indtil du fakturerer. Manager har et til hver.

## Fakturerbar tid

### Sæt det op

Slå `Billable Time` til under `Customize`. Hvis en kunde har en fast timepris, skal du indtaste den på kunden under `Autofill` → `Billable Time` → `Hourly rate`.

### Registrér tid

Åbn `Billable Time`, og klik på `New Billable Time`.

| Felt | Hvad du skal indtaste |
|---|---|
| `Date` | Den dag, arbejdet blev udført |
| `Customer` | Hvem det var for |
| `Description` | Hvad der blev lavet. Det bliver teksten på fakturalinjen |
| `Hourly rate` | Udfyldes fra kunden |
| `Hours`, `Minutes` | Tidsforbrug |
| `Status` | Starter som `Uninvoiced`. Lad den være: faktureringen ændrer den for dig |

Fakturerbar tid er en registrering af arbejde, der skal faktureres. Det er ikke et stempelur: der er ingen start- og sluttidspunkter, og tiden overføres ikke til lønsedler.

Vil du registrere, hvem der udførte arbejdet, eller hvilken slags arbejde det var, kan du tilføje [brugerdefinerede felter](/customize/custom-fields/) til fakturerbar tid, for eksempel en medarbejders navn eller en liste over ydelsestyper. De kan vises som kolonner på fanen, hvor du kan søge og sortere efter dem.

### Fakturér tiden

1. Åbn fanen `Customers`. Kolonnen `Uninvoiced` viser for hver kunde værdien af den tid, der endnu ikke er faktureret.
2. Klik på beløbet. Manager viser registreringerne.
3. Sæt flueben ved dem, der skal faktureres, og klik på `New Sales Invoice`.

Manager opretter en faktura med en linje for hver registrering og ændrer registreringerne til `Invoiced`. Hver registrering viser nu den faktura, den kom med på.

Fakturaen er en almindelig faktura. Klik på `Edit` for at tilføje andre linjer, ændre en pris eller give en rabat, før du sender den. Start fra listen `Uninvoiced`, og tilføj de andre linjer bagefter: der er ingen knap på en faktura til at hente tid ind.

### Når du fakturerer mindre, end du har registreret

| Hvornår | Hvad du skal gøre |
|---|---|
| Før fakturering, du kommer aldrig til at fakturere tiden | Redigér registreringen, og sæt `Status` til `Written-off` |
| Før fakturering, du vil fakturere en del af den | Redigér registreringen, og reducér tiden eller timeprisen |
| Under fakturering | Redigér den nye faktura, og sænk prisen, eller indtast en `Discount` på linjen |
| Efter fakturering | En [kreditnota](/sales/credit-notes/) med en linje på `Billable time - invoiced`, hvor fakturaen er valgt. Hvis kunden slet og ret ikke kan betale, skal du i stedet afskrive tilgodehavendet: se [Posteringer](/accountants/journal-entries/) |

### Statusser

| Status | Betydning |
|---|---|
| `Uninvoiced` | Registreret og venter på at blive faktureret |
| `Invoiced` | Står på en salgsfaktura |
| `Written-off` | Bliver ikke faktureret. Redigér registreringen, og angiv status og den dato, du opgav at fakturere den |

### Hvad det gør ved dit regnskab

::: accountant
Fakturerbar tid indregnes som indtægt, når arbejdet udføres, ikke når det faktureres.

Når en registrering på 300 indtastes:

| Konto | Debet | Kredit |
|---|--:|--:|
| Fakturerbar tid (aktiv) | 300.00 | |
| Fakturerbar tid - bevægelse (indtægt) | | 300.00 |

Når den faktureres, tilbageføres den postering på fakturadatoen, og fakturalinjen krediterer `Billable time - invoiced`:

| Konto | Debet | Kredit |
|---|--:|--:|
| Tilgodehavender | 300.00 | |
| Fakturerbar tid - faktureret (indtægt) | | 300.00 |
| Fakturerbar tid - bevægelse (indtægt) | 300.00 | |
| Fakturerbar tid (aktiv) | | 300.00 |

Nettoindtægten over de to trin er 300, indregnet da arbejdet blev udført. `Billable time` i balancen er dit ikke-fakturerede igangværende arbejde. En afskrivning af tiden tilbagefører den første postering på afskrivningsdatoen.

Hvis du ændrer prisen på fakturaen, er det kun linjen `Billable time - invoiced`, der ændres. Tilbageførslen er altid på de registrerede 300. Fakturér tiden til 250, og indtægten ender på 250: de 300, der blev indregnet tidligere, minus 300 tilbageført, plus 250 faktureret.
:::

Sagt med almindelige ord: ikke-faktureret tid vises som et aktiv på din fane `Summary` og tæller allerede som indtægt.

`Reports` → `Billable Time Summary` giver totaler pr. kunde.

## Fakturerbare udgifter

En fakturerbar udgift er en omkostning, du betaler for en kunde og vil viderefakturere til kunden: et bud, et registreringsgebyr, materialer til kundens opgave.

### Sæt det op

Gå til `Settings` → `Billable Expenses`, og sæt flueben ved `Enabled`. Manager tilføjer kontoen `Billable expenses`.

### Registrér en udgift

Når du registrerer betalingen, købsfakturaen eller udgiftsbilaget for omkostningen, skal du vælge `Billable expenses` som konto på linjen og derefter vælge `Customer`.

Omkostningen er ikke din egen udgift på dette tidspunkt. Den står i balancen som noget, du skal have dækket.

Du kan gøre det samme på en linje i en postering. En [debetnota](/purchases/debit-notes/) fra leverandøren for en omkostning, du havde gjort fakturerbar, skal også på `Billable expenses` og samme kunde. Den vises som et negativt beløb, der skal gives videre.

::: note Moms af omkostningen
- **Moms, du kan få tilbage** (VAT eller GST af dine køb): brug momskoden på købslinjen som sædvanligt. Momsen går til din momskonto, og kun nettoomkostningen bliver fakturerbar.
- **Moms, du ikke kan få tilbage**: brug ingen momskode, og indtast den fulde pris. Momsen er en del af den omkostning, du giver videre.
:::

### Fakturér udgiften

Den står i samme kolonne, `Uninvoiced`, på fanen `Customers`, sammen med fakturerbar tid. Klik på beløbet, sæt flueben ved udgifterne, og klik på `New Sales Invoice`.

::: accountant
Ved fakturering krediterer fakturalinjen `Billable expenses - invoiced` (indtægt), og den oprindelige omkostning overføres fra aktivet `Billable expenses` til `Billable expenses - cost` (udgift). Resultatopgørelsen viser derefter viderefaktureringen og dens omkostning på hver sin linje.
:::

Hvis listen indeholder et negativt beløb fra en debetnota, skal du sætte flueben ved det sammen med den omkostning, det vedrører. Ellers fakturerer du kunden for den fulde omkostning og beholder selv leverandørens kreditering.

### Avance og nedslag

Fakturalinjen starter på kostprisen. Ret prisen på fakturaen, hvis du lægger en avance på eller vælger selv at bære en del af omkostningen. Kun det beløb, der går til `Billable expenses - invoiced`, ændres. Det beløb, der overføres til `Billable expenses - cost`, er altid det, du har betalt, så forskellen mellem de to konti er din fortjeneste eller dit tab på viderefakturering.

::: example
Du har betalt 350 for materialer til en kunde og fakturerer dem til 400. `Billable expenses - invoiced` viser 400, `Billable expenses - cost` viser 350, og fortjenesten er 50.
:::

### En omkostning, du ikke får dækket

| Hvornår | Hvad du skal gøre |
|---|---|
| Før fakturering | Redigér betalingen eller købsfakturaen, og ret kontoen på linjen fra `Billable expenses` til en almindelig udgiftskonto. Den bliver din egen udgift |
| Under fakturering | Sænk prisen, eller indtast en `Discount` på fakturalinjen. En rabat på 100 % forærer omkostningen væk |
| Efter fakturering | En [kreditnota](/sales/credit-notes/) med en linje på `Billable expenses - invoiced`. Det nedsætter det, kunden skylder, og lader omkostningen være, som den var. Du kan ikke vælge selve `Billable expenses` på en kreditnota |

### Sæt selv en omkostning på en faktura

Listen `Uninvoiced` er den sikre vej. Hvis du selv indtaster viderefaktureringen på en faktura, skal du vælge `Billable expenses - invoiced` som konto på linjen. Fortæl derefter Manager, hvilken omkostning den hører til:

- **Omkostningen er allerede registreret.** Redigér betalingen eller købsfakturaen. På linjen med `Billable expenses` skal du ændre `Invoice` fra `Uninvoiced` til den pågældende salgsfaktura.
- **Omkostningen kommer senere.** Når du registrerer den, skal du vælge `Billable expenses`, kunden og den pågældende salgsfaktura i `Invoice`.

::: warning
Hvis du springer det over, bliver omkostningen stående i `Billable expenses`, som om den stadig skulle faktureres. Både dine aktiver og dit overskud er for høje, indtil du knytter den til fakturaen.
:::
