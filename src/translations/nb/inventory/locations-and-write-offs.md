---
title: "Lagersteder, overføringer og avskrivninger"
description: "Hold rede på varer på mer enn ett sted, flytt dem mellom stedene, og registrer varer som er tapt, skadet eller brukt."
sourceHash: "83c1ffe0bb75"
---
## Lagersteder

Hvis du har varer på mer enn ett sted, for eksempel et lager og en butikk, eller to lagre, eller en varebil, kan Manager holde rede på antallet som fysisk finnes på hvert sted.

### Sett opp lagersteder

Gå til `Settings` → `Inventory Locations`. Det finnes alltid ett innebygd lagersted, standardstedet, som du kan gi nytt navn. Klikk på `New Inventory Location` for å legge til flere. Hvert sted har et `Name` og en valgfri `Code`.

Når du legger til de første lagerstedene dine, ligger alt du allerede har, på standardstedet. Tell opp hva som er hvor, og flytt det deretter med [lageroverføringer](#inventory-transfers).

Når du slutter å bruke et lagersted, redigerer du det og krysser av for `Inactive`. Det forsvinner fra listene, og historikken blir stående.

### Bruk dem

Så snart du har mer enn ett lagersted, spør dokumenter som fysisk flytter varer, om hvor:

| Dokument | Felt |
|---|---|
| Varemottak | `To` |
| Pakkseddel | `From` |
| Salgsfaktura med `Also acts as delivery note` | `Inventory Location` |
| Kjøpsfaktura (i Manager: «Transport faktura») med `Also acts as goods receipt` | `Inventory Location` |
| Innbetaling (i Manager kalt «Kvittering»), betaling eller utlegg med en lagervare | `Inventory Location` |
| Lageravskrivning, produksjonsordre | `Inventory Location` |

Hvis du lar feltet stå tomt, brukes standardstedet.

### Se antall per lagersted

- Klikk på en vares `Qty on hand` på fanen `Inventory Items`.
- `Reports` → `Inventory Quantity by Location`.

Lagersteder gjelder bare `Qty on hand`. Eierskap og kostnad følges for varen som helhet: gjennomsnittskostnaden er den samme uansett hvor varen befinner seg.

## Lageroverføringer

En overføring flytter varer fra ett lagersted til et annet. Den endrer ikke hvor mye du eier, eller hva det er verdt, og den berører ikke regnskapskontoene dine.

Slå på `Inventory Transfers` med `Customize`. Klikk på `New Inventory Transfer`.

| Felt | Hva du legger inn |
|---|---|
| `Date` | Når varene ble flyttet |
| `Reference` | Valgfritt |
| `From` | Lagerstedet de forlot |
| `To` | Lagerstedet de kom til |
| Linjer | `Item`, `Qty` |

`Qty on hand` går ned på det ene stedet og opp på det andre. Totalen er uendret.

En overføring flytter det som fysisk er der, enten du fortsatt eier det eller allerede har fakturert det til en kunde.

## Lageravskrivninger

En avskrivning fjerner varer som er borte av en annen grunn enn et salg:

- skadede, utgåtte eller stjålne varer,
- en manko som oppdages ved en varetelling,
- varer som bedriften selv har brukt, eller som er gitt bort som vareprøver.

Slå på `Inventory Write-offs`. Klikk på `New Write-off`.

| Felt | Hva du legger inn |
|---|---|
| `Date` | Når tapet skjedde eller ble oppdaget |
| `Reference` | Valgfritt |
| `Inventory Location` | Hvor varene var |
| `Description` | Hvorfor |
| Linjer | `Inventory Item`, `Qty` |
| `Account` | Utgiftskontoen som belastes. La standardvalget stå for vanlige tap |
| `Tax Code` | Hvis avgiftsreglene dine krever avgift på varer tatt ut til eget bruk |
| `Project`, `Division` | Hvis du bruker dem |

### Hva den gjør

`Qty on hand` og `Qty owned` går ned. Kostnaden for varene, til enhetskostnaden deres på den datoen, flyttes ut av `Inventory on hand`.

Avskrivning av 3 enheter med en enhetskostnad på 6.00:

| Konto | Debet | Kredit |
|---|--:|--:|
| Lageravskrivninger | 18.00 | |
| Eiendeler | | 18.00 |

Manager kaller lagerkontoen «Eiendeler».

### Velge en annen konto

| Situasjon | Konto |
|---|---|
| Vareprøver som er gitt bort | En utgiftskonto for markedsføring |
| Varer brukt på kontoret | Den aktuelle utgiftskontoen |
| Varer som er gjort om til utstyr for bedriften | `Fixed assets, at cost`, og deretter anleggsmiddelet |
| Varer eieren har tatt ut | `Capital Accounts` → eieren, som privatuttak |

## Varer du finner: oppskrivning

Noen ganger har du mer enn det som står i registrene dine: en telling avdekker ekstra enheter, en leverandør har levert mer enn det som ble fakturert, eller varer du har skrevet av, dukker opp igjen. Det finnes ingen fane for oppskrivning. Bruk en postering.

1. `Journal Entries` → `New Journal Entry`.
2. Kryss av for `Column` → `Item` og `Column` → `Qty`.
3. Velg lagervaren på den første linjen. Kontoen blir `Inventory on hand`. Legg inn antallet du fant, i `Qty`, og verdien av disse enhetene i `Debit`.
4. På den andre linjen krediterer du det samme beløpet på kontoen du bruker for lagerjusteringer. Kontoen som avskrivningene dine føres på, er det vanlige valget, slik at gevinster og tap fra tellinger utlignes på ett sted.

Manager regner ikke ut verdien for deg. Du velger den:

| Situasjon | Verdi du bruker |
|---|---|
| Ekstra enheter funnet ved en telling | Antall × varens gjeldende `Average cost`. Gjennomsnittet forblir det samme |
| Varer som ble skrevet av tidligere, og som har dukket opp igjen | Beløpet for den opprinnelige avskrivningen, slik at den reverseres nøyaktig |
| En vare som ikke er kjøpt på lenge | Antall × en gjeldende leverandørpris, hvis regnskapsreglene dine tillater det |

Oppskrivning av 2 lamper til en gjennomsnittskostnad på 196.06:

| Konto | Debet | Kredit |
|---|--:|--:|
| Eiendeler (Bordlampe, Ant. 2) | 392.12 | |
| Lageravskrivninger | | 392.12 |

Én postering kan skrive opp flere varer: legg til en debetlinje for hver vare og én kreditlinje for totalen.

## Varetelling

Tell varene dine regelmessig: minst ved årsslutt.

1. Legg til kolonnen `Qty on hand` i listen `Inventory Items`, og klikk på `Copy to clipboard` for å lime den inn i et regneark som telleliste.
2. Tell.
3. For hver vare der tellingen er **lavere** enn Managers tall, legger du inn en avskrivning for differansen.
4. For hver vare der tellingen er **høyere**, finner du først ut hvorfor. Som regel er et kjøp eller et varemottak ikke lagt inn, eller et salg er lagt inn to ganger. Rett det. Hvis du ikke finner noen årsak, skriver du opp overskuddet. Se [Varer du finner: oppskrivning](#stock-you-find-writing-on).
5. Kjør `Inventory Cost Correction`.

Hvis du vil legge inn mange avskrivningslinjer på én gang, bruker du `Batch Create`. Se [Lister og masseverktøy](/customize/lists-and-bulk-tools/).
