---
title: "Debetnotaer"
description: "Registrér en nedsættelse af det, du skylder en leverandør, ved returvarer, for høje fakturabeløb og efterfølgende rabatter."
sourceHash: "c7f8e7cf32bd"
---
En debetnota er købssidens modstykke til en kreditnota. Den nedsætter det, du skylder en leverandør, og nedsætter den udgift eller det lager, du har registreret.

Leverandører kalder som regel det dokument, de sender dig, en »kreditnota«, for set fra deres side er det en. I Manager indtaster du det som en debetnota.

Brug en, når:

- du returnerer varer til leverandøren,
- leverandøren har faktureret for meget og retter det, eller
- leverandøren giver dig en rabat efter faktureringen.

Slå fanen for debetnotaer, `Debit Notes`, til under `Customize`.

## Opret en debetnota

Fra købsfakturaen: `Copy to` → `New Debit Note`. Fjern de linjer, der ikke er berørt, og ret resten.

Eller klik på `New Debit Note`.

| Felt | Hvad du skal indtaste |
|---|---|
| `Issue date` | Datoen på leverandørens kreditnota |
| `Reference` | Leverandørens dokumentnummer |
| `Supplier` | Hvem den er fra |
| `Purchase Invoice` | Den faktura, den vedrører, eller lad feltet stå på `Automatic` |
| Linjer | De samme varer eller konti som på fakturaen, med de antal og priser, der tilbageføres |
| `Also acts as goods receipt` | For returnerede lagervarer: Varerne forlader dit lager med denne debetnota |

Indtast positive tal.

Hvis du bruger varemodtagelser, og de returnerede varer blev modtaget med en, kan du i stedet lade `Also acts as goods receipt` stå uden flueben og registrere, at varerne forlader lageret, med en varemodtagelse med negativt antal.

En debetnota er til dit eget regnskab. Normalt sender du den ikke til leverandøren.

## Hvad den gør

En debetnota på 100 plus 10 % moms:

| Konto | Debet | Kredit |
|---|--:|--:|
| Skyldige poster (kreditorer) (leverandøren) | 110.00 | |
| Udgiftskontoen eller Nuværende beholdning | | 100.00 |
| Skyldig moms | | 10.00 |

- Hvis fakturaen er ubetalt, falder dens saldo.
- Hvis du allerede havde betalt, skylder leverandøren dig penge. Leverandørens status bliver `Overpaid`. Tilgodehavendet bruges af leverandørens næste faktura.

Hvis du valgte en betalt faktura i `Purchase Invoice`, bliver tilgodehavendet stående på den faktura, og fakturaen selv viser `Overpaid`. Lad feltet stå på `Automatic`, hvis tilgodehavendet skal gå til den næste faktura. Se [Købsfakturaer](/purchases/purchase-invoices/).

::: note Hvis købet ikke var en faktura
En debetnota nedsætter `Accounts payable`. Hvis du købte med en almindelig betaling, er der ikke gået noget over `Accounts payable`, så brug ikke en debetnota. Når pengene kommer tilbage, så registrér en indbetaling (i Manager: »Kvittering«) til den samme udgiftskonto eller vare som købet.
:::

## Få penge tilbage

Hvis leverandøren betaler dig pengene tilbage i stedet for at lade et tilgodehavende stå:

1. `Receipts` → `New Receipt`.
2. `Paid by`: `Supplier`, og vælg leverandøren.
3. Linje: `Accounts payable` → leverandøren. Beløb: det tilbagebetalte beløb.
