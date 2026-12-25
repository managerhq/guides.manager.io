---
title: "Indkøbstilbud, indkøbsordrer og varemodtagelser"
navTitle: "Ordrer og varemodtagelser"
description: "Bed leverandører om priser, afgiv ordrer, og registrér varer, der ankommer, adskilt fra fakturaen."
sourceHash: "a1ae255f2e3c"
---
Disse tre dokumenter ligger omkring købsfakturaen. Ingen af dem påvirker dine konti.

| Dokument | Siger | Påvirker konti | Påvirker lagerantal |
|---|---|---|---|
| Indkøbstilbud | »Hvad vil det koste?« eller »Det her har leverandøren tilbudt« | Nej | Nej |
| Indkøbsordre | »Vi bestiller det her« | Nej | `Qty on order` |
| Købsfaktura | »Vi skylder leverandøren« | Ja | Ja |
| Varemodtagelse | »Varerne er kommet« | Nej | Ja |

Brug kun det, du har brug for. En virksomhed, der køber over disken, har ikke brug for nogen af dem.

## Kæden

Hvert dokument kan kopieres til det næste med `Copy to`:

1. Indkøbstilbud → `New Purchase Order`
2. Indkøbsordre → `New Goods Receipt`, når varerne kommer
3. Indkøbsordre → `New Purchase Invoice`, når regningen kommer

Det nye dokument er knyttet til det, det kom fra.

`Copy to` går også på tværs fra salg til køb. Hvis du først køber varer, når en kunde har bestilt dem, så åbn salgstilbuddet, salgsordren eller salgsfakturaen, og brug `Copy to` → `New Purchase Order`. Linjerne følger med, og du vælger leverandøren. Når linjerne kommer fra flere leverandører, så kopiér én gang for hver, og slet de linjer, der ikke hører til.

## Indkøbstilbud

Slå `Purchase Quotes` til. Brug dem til at registrere tilbud fra leverandører eller til at sende en forespørgsel.

Sæt flueben i `Request for quotation` for at lave et dokument, der viser, hvad du ønsker, uden priser, og som du kan sende til leverandører.

Når leverandøren svarer, kan du enten redigere forespørgslen, fjerne fluebenet i `Request for quotation` og udfylde leverandørens priser, eller lade forespørgslen stå, som den er, og indtaste tilbuddet som et nyt indkøbstilbud. Med den anden fremgangsmåde har du begge dele gemt.

| Status | Hvornår |
|---|---|
| `Active` | Åbent |
| `Accepted` | Der er oprettet en indkøbsordre eller købsfaktura ud fra det |
| `Cancelled` | Du har sat flueben i `Cancelled` |

## Indkøbsordrer

Slå `Purchase Orders` til. Klik på `New Purchase Order`, indtast leverandøren og linjerne, og send ordren til leverandøren med `Email`, `PDF` eller `Print`.

| Kolonne | Betydning |
|---|---|
| `Order Amount` | Ordrens værdi |
| `Invoice Amount` | Summen af de købsfakturaer, der er knyttet til den |
| `Invoice Status` | `Uninvoiced`, `Partially Invoiced` eller `Invoiced` |
| `Qty on order` | For lagervarer: det, der stadig mangler at komme |
| `Delivery Status` | `Pending`, så længe `Qty on order` ikke er nul, derefter `Delivered` |

En indkøbsordre på lagervarer øger `Qty on order` for disse varer. Så kan du se, at der er varer på vej, inden du ved en fejl bestiller igen.

Linjer på en indkøbsordre kan have et `Project`. Fanen [Projekter](/accountants/divisions-and-projects/) viser ikke-fakturerede indkøbsordrer som disponerede omkostninger.

Sæt flueben i `Cancelled` på en ordre, der ikke bliver leveret.

## Varemodtagelser

En varemodtagelse registrerer, at varerne fysisk er kommet. Den har antal, men ingen priser. I Manager hedder fanen »Modtagelses kvitteringer«.

### Har jeg brug for varemodtagelser?

| Din situation | Brug varemodtagelser? |
|---|---|
| Du har ikke noget lager | Nej |
| Varer og faktura kommer samtidig eller næsten samtidig | Nej. Sæt flueben i `Also acts as goods receipt` på købsfakturaerne |
| Varerne kommer før eller efter fakturaen, og du har brug for at vide, hvad der ikke er kommet | Ja |
| Du har flere lagerlokationer og har brug for at registrere, hvor varerne blev lagt | Ja |

::: warning Hvis du køber lagervarer, så vælg en af de to
En købsfaktura på lagervarer gør varerne til dine i Manager, men lægger dem ikke på din hylde. De venter i `Qty to receive`, indtil der indtastes en varemodtagelse, eller der er sat flueben i `Also acts as goods receipt` på fakturaen.

Hvis du ikke vil bruge varemodtagelser, så sæt flueben i `Also acts as goods receipt` under `Form Defaults` for købsfakturaer.
:::

### Opret en varemodtagelse

Slå `Goods Receipts` til. Kopiér fra indkøbsordren eller fakturaen, eller klik på `New Goods Receipt`.

| Felt | Hvad du skal indtaste |
|---|---|
| `Date` | Hvornår varerne kom |
| `Reference` | Dit eget nummer eller nummeret på leverandørens følgeseddel |
| `From` | Leverandøren |
| `To` | Den lagerlokation, varerne blev lagt på |
| Henvisninger til ordre og faktura | Indkøbsordren og købsfakturaen |
| Linjer | `Item`, `Qty` |

Den øger `Qty on hand` og nedsætter `Qty to receive`. Se [De antal, Manager holder styr på](/inventory/quantities/).

## Delleverancer

Leverandøren sender 80 af 100 bestilte.

1. Varemodtagelse på 80. `Qty on hand` er steget med 80.
2. Hvis leverandøren fakturerer alle 100, viser `Qty to receive` 20, indtil resten kommer.
3. Hvis leverandøren kun fakturerer 80, viser ordren `Partially Invoiced`, og `Qty on order` viser 20.
