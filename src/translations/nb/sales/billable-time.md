---
title: "Fakturerbar tid og fakturerbare utgifter"
navTitle: "Fakturerbar tid og utgifter"
description: "Registrer arbeidede timer og kostnader du betaler på vegne av en kunde, etter hvert som de påløper, og fakturer dem senere i ett trinn."
sourceHash: "ae06c467bf8b"
---
Hvis du tar betalt per time, eller betaler kostnader for en klient og fakturerer dem videre, trenger du et sted å samle disse beløpene til du fakturerer. Manager har ett for hver av delene.

## Fakturerbar tid

### Sett det opp

Slå på `Billable Time` med `Customize`. Hvis en kunde har en fast timepris, legger du den inn på kunden under `Autofill` → `Billable Time` → `Hourly rate`.

### Registrer tid

Åpne `Billable Time` og klikk på `New Billable Time`.

| Felt | Hva du skriver inn |
|---|---|
| `Date` | Dagen arbeidet ble utført |
| `Customer` | Hvem det ble utført for |
| `Description` | Hva som ble gjort. Dette blir teksten på fakturalinjen |
| `Hourly rate` | Fylles ut fra kunden |
| `Hours`, `Minutes` | Tidsbruk |
| `Status` | Starter som `Uninvoiced`. La den være: faktureringen endrer den for deg |

Fakturerbar tid er en oversikt over arbeid som skal faktureres. Det er ikke et stemplingsur: det har ingen start- og stopptider, og det gir ikke grunnlag for lønnsslipper.

Vil du registrere hvem som gjorde arbeidet, eller hva slags arbeid det var, legger du til [egendefinerte felt](/customize/custom-fields/) for fakturerbar tid, for eksempel navnet på en ansatt eller en liste over tjenestetyper. De kan vises som kolonner på fanen, der du kan søke og sortere etter dem.

### Fakturer tiden

1. Åpne fanen `Customers`. Kolonnen `Uninvoiced` viser verdien av tid som ennå ikke er fakturert, for hver kunde.
2. Klikk på beløpet. Manager viser registreringene.
3. Kryss av for dem du vil fakturere, og klikk på `New Sales Invoice`.

Manager oppretter en faktura med én linje for hver registrering og endrer statusen på dem til `Invoiced`. Hver registrering viser nå hvilken faktura den havnet på.

Fakturaen er en vanlig faktura. Bruk `Edit` for å legge til andre linjer, endre en pris eller gi rabatt før du sender den. Start fra listen `Uninvoiced` og legg til de andre linjene etterpå: det finnes ingen knapp på en faktura for å hente inn tid.

### Fakturere mindre enn du har registrert

| Når | Hva du gjør |
|---|---|
| Før fakturering, og du kommer aldri til å fakturere den | Rediger registreringen og sett `Status` til `Written-off` |
| Før fakturering, og du vil fakturere en del av den | Rediger registreringen og reduser tiden eller timeprisen |
| Under fakturering | Rediger den nye fakturaen og senk prisen, eller legg inn en `Discount` på linjen |
| Etter fakturering | En [kreditnota](/sales/credit-notes/) med en linje mot `Billable time - invoiced`, der fakturaen er valgt. Hvis kunden rett og slett ikke kan betale, avskriver du fordringen i stedet: se [Posteringer](/accountants/journal-entries/) |

### Statuser

| Status | Betydning |
|---|---|
| `Uninvoiced` | Registrert og venter på å bli fakturert |
| `Invoiced` | Står på en faktura |
| `Written-off` | Blir ikke fakturert. Rediger registreringen, sett statusen og datoen du ga den opp |

### Hva det gjør med regnskapet ditt

::: accountant
Fakturerbar tid inntektsføres når arbeidet utføres, ikke når det faktureres.

Når en registrering på 300 legges inn:

| Konto | Debet | Kredit |
|---|--:|--:|
| Fakturerbar tid (eiendel) | 300.00 | |
| Fakturerbar tid justering (inntekt) | | 300.00 |

Når den faktureres, tilbakeføres denne posteringen på fakturadatoen, og fakturalinjen krediterer `Billable time - invoiced`:

| Konto | Debet | Kredit |
|---|--:|--:|
| Kundefordringer | 300.00 | |
| Fakturerbar tid - fakturert (inntekt) | | 300.00 |
| Fakturerbar tid justering (inntekt) | 300.00 | |
| Fakturerbar tid (eiendel) | | 300.00 |

Netto inntekt over de to trinnene er 300, inntektsført da arbeidet ble utført. `Billable time` i balansen er det ufakturerte arbeidet ditt under utførelse. En avskrivning tilbakefører den første posteringen på avskrivningsdatoen.

Hvis du endrer prisen på fakturaen, er det bare linjen mot `Billable time - invoiced` som endres. Tilbakeføringen gjelder alltid de registrerte 300. Fakturer tiden til 250, og inntekten ender på 250: de 300 som ble inntektsført tidligere, minus 300 tilbakeført, pluss 250 fakturert.
:::

Sagt med vanlige ord: ufakturert tid vises som en eiendel på fanen `Summary` og regnes allerede som inntekt.

`Reports` → `Billable Time Summary` gir summer per kunde.

## Fakturerbare utgifter

En fakturerbar utgift er en kostnad du betaler for en kunde og skal fakturere videre til kunden: et bud, et registreringsgebyr, materialer til kundens oppdrag.

### Sett det opp

Gå til `Settings` → `Billable Expenses` og kryss av for `Enabled`. Manager legger til kontoen `Billable expenses`.

### Registrer en utgift

Når du registrerer betalingen, kjøpsfakturaen eller utlegget for kostnaden, velger du `Billable expenses` som konto på linjen og velger deretter `Customer`.

Kostnaden er ikke din egen utgift på dette tidspunktet. Den står i balansen som noe du skal få dekket inn.

Du kan gjøre det samme på en linje i en postering. En [debetnota](/purchases/debit-notes/) fra leverandøren for en kostnad du hadde gjort fakturerbar, føres også mot `Billable expenses` og samme kunde. Den vises som et negativt beløp som skal faktureres videre.

::: note Avgift på kostnaden
- **Avgift du kan kreve tilbake** (merverdiavgift eller GST på kjøpene dine; på skjermen kalt «skatt»): bruk skattekoden på kjøpslinjen som vanlig. Avgiften går til avgiftskontoen din, og bare nettokostnaden blir fakturerbar.
- **Avgift du ikke kan kreve tilbake**: bruk ingen skattekode og skriv inn hele prisen. Avgiften er en del av kostnaden du fakturerer videre.
:::

### Fakturer utgiften

Den vises i den samme kolonnen `Uninvoiced` på fanen `Customers`, sammen med fakturerbar tid. Klikk på beløpet, kryss av for utgiftene og klikk på `New Sales Invoice`.

::: accountant
Ved fakturering krediterer fakturalinjen `Billable expenses - invoiced` (inntekt), og den opprinnelige kostnaden flyttes fra eiendelen `Billable expenses` til `Billable expenses - cost` (utgift). Resultatregnskapet viser da viderefaktureringen og kostnaden på hver sin linje.
:::

Hvis listen inneholder et negativt beløp fra en debetnota, krysser du av for det sammen med kostnaden det gjelder. Ellers fakturerer du kunden for hele kostnaden og beholder krediteringen fra leverandøren.

### Påslag og avslag

Fakturalinjen starter på kostprisen. Endre prisen på fakturaen hvis du legger på en margin eller velger å bære en del av kostnaden selv. Bare beløpet som går til `Billable expenses - invoiced`, endres. Beløpet som flyttes til `Billable expenses - cost`, er alltid det du betalte, så differansen mellom de to kontoene er fortjenesten eller tapet ditt på viderefakturering.

::: example
Du betalte 350 for materialer til en kunde og fakturerer dem til 400. `Billable expenses - invoiced` viser 400, `Billable expenses - cost` viser 350, og fortjenesten er 50.
:::

### En kostnad du ikke får dekket inn

| Når | Hva du gjør |
|---|---|
| Før fakturering | Rediger betalingen eller kjøpsfakturaen og endre kontoen på linjen fra `Billable expenses` til en vanlig utgiftskonto. Den blir din egen utgift |
| Under fakturering | Senk prisen, eller legg inn en `Discount` på fakturalinjen. Med 100 % rabatt gir du bort kostnaden |
| Etter fakturering | En [kreditnota](/sales/credit-notes/) med en linje mot `Billable expenses - invoiced`. Den reduserer det kunden skylder, og lar kostnaden stå som den var. Du kan ikke velge selve `Billable expenses` på en kreditnota |

### Legge en kostnad på en faktura for hånd

Listen `Uninvoiced` er den trygge veien. Hvis du skriver viderefaktureringen på en faktura selv, velger du `Billable expenses - invoiced` som konto på linjen. Fortell deretter Manager hvilken kostnad den hører til:

- **Kostnaden var allerede registrert.** Rediger betalingen eller kjøpsfakturaen. På linjen med `Billable expenses` endrer du `Invoice` fra `Uninvoiced` til den aktuelle salgsfakturaen.
- **Kostnaden kommer senere.** Når du registrerer den, velger du `Billable expenses`, kunden og den aktuelle salgsfakturaen i `Invoice`.

::: warning
Hvis du hopper over dette, blir kostnaden stående i `Billable expenses` som om den fortsatt skulle faktureres. Både eiendelene og overskuddet ditt er for høye til du kobler den.
:::
