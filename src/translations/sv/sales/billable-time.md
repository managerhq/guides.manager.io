---
title: "Fakturerbar tid och faktureringsbara kostnader"
navTitle: "Fakturerbar tid och kostnader"
description: "Registrera arbetade timmar och utlägg för en kunds räkning löpande, och fakturera dem senare i ett enda steg."
sourceHash: "ae06c467bf8b"
---
Om du tar betalt per timme, eller betalar kostnader åt en kund och fakturerar dem vidare, behöver du ett ställe där beloppen samlas tills du fakturerar. Manager har ett för vardera.

## Fakturerbar tid

### Komma igång

Slå på `Billable Time` med `Customize`. Om en kund har en vanlig timtaxa anger du den på kunden under `Autofill` → `Billable Time` → `Hourly rate`.

### Registrera tid

Öppna `Billable Time` och klicka på `New Billable Time`.

| Fält | Vad du anger |
|---|---|
| `Date` | Dagen då arbetet utfördes |
| `Customer` | Vem det utfördes åt |
| `Description` | Vad som gjordes. Det blir texten på fakturaraden |
| `Hourly rate` | Fylls i från kunden |
| `Hours`, `Minutes` | Nedlagd tid |
| `Status` | Börjar som `Uninvoiced`. Låt den vara: faktureringen ändrar den åt dig |

Fakturerbar tid är en uppgift om arbete som ska debiteras. Det är ingen stämpelklocka: den har inga start- och stopptider och ger inget underlag till lönespecifikationer.

Vill du registrera vem som utförde arbetet eller vilken sorts arbete det var lägger du till [anpassade fält](/customize/custom-fields/) för fakturerbar tid, till exempel en medarbetares namn eller en lista över tjänstetyper. De kan visas som kolumner på fliken, där du kan söka och sortera efter dem.

### Fakturera tiden

1. Öppna fliken `Customers`. Kolumnen `Uninvoiced` visar värdet av ännu inte fakturerad tid för varje kund.
2. Klicka på beloppet. Manager visar posterna.
3. Markera dem som ska faktureras och klicka på `New Sales Invoice`.

Manager skapar en faktura med en rad för varje post och ändrar posternas status till `Invoiced`. Varje post visar nu vilken faktura den hamnade på.

Fakturan är en vanlig faktura. Välj `Edit` för att lägga till andra rader, ändra ett pris eller ge rabatt innan du skickar den. Utgå från listan `Uninvoiced` och lägg till de andra raderna efteråt: det finns ingen knapp på en faktura för att hämta in tid.

### Debitera mindre än du har registrerat

| När | Vad du gör |
|---|---|
| Före faktureringen, och du kommer aldrig att fakturera tiden | Redigera posten och sätt `Status` till `Written-off` |
| Före faktureringen, och du kommer att fakturera en del av tiden | Redigera posten och minska tiden eller timtaxan |
| Vid faktureringen | Redigera den nya fakturan och sänk priset eller ange något i `Discount` på raden |
| Efter faktureringen | En [kreditnota](/sales/credit-notes/) med en rad mot `Billable time - invoiced`, med fakturan vald. Om kunden helt enkelt inte kan betala skriver du i stället av fordran: se [Journalposter](/accountants/journal-entries/) |

### Statusar

| Status | Betydelse |
|---|---|
| `Uninvoiced` | Registrerad och väntar på att faktureras |
| `Invoiced` | Finns på en faktura |
| `Written-off` | Kommer inte att faktureras. Redigera posten, ange statusen och det datum då du gav upp den |

### Vad det gör med din bokföring

::: accountant
Fakturerbar tid redovisas som intäkt när arbetet utförs, inte när det faktureras.

När en post på 300 registreras:

| Konto | Debet | Kredit |
|---|--:|--:|
| Fakturerbar tid (tillgång) | 300.00 | |
| Fakturerbar tid - förflyttning (intäkt) | | 300.00 |

När den faktureras återförs den bokningen per fakturadatumet, och fakturaraden krediterar `Billable time - invoiced`:

| Konto | Debet | Kredit |
|---|--:|--:|
| Kundfordringar | 300.00 | |
| Fakturerbar tid - fakturerad (intäkt) | | 300.00 |
| Fakturerbar tid - förflyttning (intäkt) | 300.00 | |
| Fakturerbar tid (tillgång) | | 300.00 |

Nettointäkten över de två stegen är 300, redovisad när arbetet utfördes. `Billable time` i balansräkningen är dina ofakturerade pågående arbeten. En avskrivning återför den första bokningen per avskrivningsdatumet.

Om du ändrar priset på fakturan ändras bara raden `Billable time - invoiced`. Återföringen gäller alltid de registrerade 300. Fakturera tiden till 250 så slutar intäkten på 250: de 300 som redovisades tidigare, minus 300 som återfördes, plus 250 som fakturerades.
:::

Enkelt uttryckt: ofakturerad tid visas som en tillgång på fliken `Summary` och räknas redan som intäkt.

`Reports` → `Billable Time Summary` ger summor per kund.

## Faktureringsbara kostnader

En faktureringsbar kostnad är en kostnad som du betalar åt en kund och som du ska debitera kunden: en budfirma, en registreringsavgift, material till kundens uppdrag.

### Komma igång

Gå till `Settings` → `Billable Expenses` och markera `Enabled`. Manager lägger till kontot `Billable expenses`.

### Registrera en kostnad

När du registrerar betalningen, inköpsfakturan eller kostnadsutlägget för kostnaden väljer du `Billable expenses` som konto på raden och väljer sedan `Customer`.

Kostnaden är i det här läget inte din egen kostnad. Den ligger i balansräkningen som något du ska få tillbaka.

Du kan göra likadant på en rad i en journalpost. En [debetnota](/purchases/debit-notes/) från leverantören för en kostnad som du hade gjort faktureringsbar bokas också mot `Billable expenses` och samma kund. Den visas som ett negativt belopp att föra vidare.

::: note Moms på kostnaden
- **Skatt som du kan få tillbaka** (moms eller GST på dina inköp): använd momskoden på inköpsraden som vanligt. Momsen går till ditt momskonto, och bara nettokostnaden blir faktureringsbar.
- **Skatt som du inte kan få tillbaka**: använd ingen momskod och ange hela priset. Skatten är en del av den kostnad du för vidare.
:::

### Fakturera kostnaden

Den visas i samma kolumn `Uninvoiced` på fliken `Customers`, tillsammans med fakturerbar tid. Klicka på beloppet, markera kostnaderna och klicka på `New Sales Invoice`.

::: accountant
Vid faktureringen krediterar fakturaraden `Billable expenses - invoiced` (intäkt), och den ursprungliga kostnaden flyttas från tillgången `Billable expenses` till `Billable expenses - cost` (kostnad). Resultaträkningen visar då vidarefaktureringen och dess kostnad på skilda rader.
:::

Om listan innehåller ett negativt belopp från en debetnota markerar du det tillsammans med den kostnad det hör till. Annars fakturerar du kunden hela kostnaden och behåller själv leverantörens kreditering.

### Påslag och avdrag

Fakturaraden börjar på kostnaden. Ändra priset på fakturan om du lägger på en marginal eller väljer att själv stå för en del av kostnaden. Bara beloppet som går till `Billable expenses - invoiced` ändras. Beloppet som flyttas till `Billable expenses - cost` är alltid det du betalade, så skillnaden mellan de två kontona är din vinst eller förlust på vidarefakturering.

::: example
Du betalade 350 för material åt en kund och fakturerar kunden 400. `Billable expenses - invoiced` visar 400, `Billable expenses - cost` visar 350, och vinsten är 50.
:::

### En kostnad som du inte får tillbaka

| När | Vad du gör |
|---|---|
| Före faktureringen | Redigera betalningen eller inköpsfakturan och byt kontot på raden från `Billable expenses` till ett vanligt kostnadskonto. Den blir din egen kostnad |
| Vid faktureringen | Sänk priset eller ange något i `Discount` på fakturaraden. Med 100 % rabatt skänker du bort kostnaden |
| Efter faktureringen | En [kreditnota](/sales/credit-notes/) med en rad mot `Billable expenses - invoiced`. Det minskar det kunden är skyldig och lämnar kostnaden som den var. Du kan inte välja själva `Billable expenses` på en kreditnota |

### Lägga in en kostnad på en faktura för hand

Listan `Uninvoiced` är den säkra vägen. Om du själv skriver in vidarefaktureringen på en faktura väljer du `Billable expenses - invoiced` som konto på raden. Tala sedan om för Manager vilken kostnad den hör till:

- **Kostnaden var redan registrerad.** Redigera betalningen eller inköpsfakturan. På raden med `Billable expenses` ändrar du `Invoice` från `Uninvoiced` till den fakturan.
- **Kostnaden kommer senare.** När du registrerar den väljer du `Billable expenses`, kunden och den fakturan i `Invoice`.

::: warning
Om du hoppar över detta ligger kostnaden kvar i `Billable expenses` som om den fortfarande skulle faktureras. Både dina tillgångar och din vinst är då för högt redovisade tills du kopplar den.
:::
