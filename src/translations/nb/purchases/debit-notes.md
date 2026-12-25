---
title: "Debetnotaer"
description: "Registrer en reduksjon i det du skylder en leverandør, ved returer, for høy fakturering og bonuser."
sourceHash: "c7f8e7cf32bd"
---
En debetnota er innkjøpssidens motstykke til en kreditnota. Den reduserer det du skylder en leverandør, og reduserer utgiften eller varelageret du har bokført.

Leverandører kaller som regel dokumentet de sender deg, en «kreditnota», for fra deres side er det nettopp det. I Manager legger du det inn som en debetnota.

Bruk en debetnota når:

- du returnerer varer til leverandøren,
- leverandøren har fakturert for mye og retter det, eller
- leverandøren gir deg en bonus eller rabatt etter fakturering.

Slå på `Debit Notes` med `Customize`.

## Opprett en debetnota

Fra kjøpsfakturaen (i Manager kalt «Transport faktura»): `Copy to` → `New Debit Note`. Fjern linjene som ikke er berørt, og juster resten.

Eller klikk på `New Debit Note`.

| Felt | Hva du legger inn |
|---|---|
| `Issue date` | Datoen på leverandørens kreditnota |
| `Reference` | Leverandørens dokumentnummer |
| `Supplier` | Hvem den er fra |
| `Purchase Invoice` | Fakturaen den gjelder, eller la feltet stå på `Automatic` |
| Linjer | De samme varene eller kontoene som på fakturaen, med de antallene og prisene som skal reverseres |
| `Also acts as goods receipt` | For returnerte lagervarer: varene går ut av lageret ditt med denne debetnotaen |

Legg inn positive tall.

Hvis du bruker varemottak og de returnerte varene ble mottatt med et slikt, kan du i stedet la `Also acts as goods receipt` stå uten kryss og registrere at varene går ut, med et varemottak som har negativt antall.

En debetnota er til eget bruk. Vanligvis sender du den ikke til leverandøren.

## Hva den gjør

En debetnota på 100 pluss 10 % avgift (på skjermen kalt «skatt»):

| Konto | Debet | Kredit |
|---|--:|--:|
| Leverandørgjeld (leverandøren) | 110.00 | |
| Utgiftskontoen, eller Eiendeler | | 100.00 |
| Betalbar skatt | | 10.00 |

Manager kaller lagerkontoen «Eiendeler».

- Hvis fakturaen er ubetalt, synker saldoen på den.
- Hvis du allerede hadde betalt, skylder leverandøren deg penger. Leverandørens status blir `Overpaid`. Tilgodehavendet brukes av den neste fakturaen fra leverandøren.

Hvis du valgte en betalt faktura i `Purchase Invoice`, blir tilgodehavendet stående på den fakturaen, og selve fakturaen viser `Overpaid`. La feltet stå på `Automatic` hvis du vil at tilgodehavendet skal gå til neste faktura. Se [Kjøpsfakturaer](/purchases/purchase-invoices/).

::: note Hvis kjøpet ikke var en faktura
En debetnota reduserer `Accounts payable`. Hvis du kjøpte med en vanlig betaling, gikk ingenting gjennom `Accounts payable`, så da skal du ikke bruke en debetnota. Når pengene kommer tilbake, registrerer du en innbetaling (i Manager kalt «Kvittering») mot samme utgiftskonto eller vare som kjøpet.
:::

## Få pengene tilbake

Hvis leverandøren betaler deg tilbake i stedet for å la et tilgodehavende stå:

1. `Receipts` → `New Receipt`.
2. `Paid by`: `Supplier`, og velg leverandøren.
3. Linje: `Accounts payable` → leverandøren. Beløp: det tilbakebetalte beløpet.
