---
title: "Innkjøpstilbud, innkjøpsordrer og varemottak"
navTitle: "Ordrer og varemottak"
description: "Be leverandører om priser, legg inn bestillinger, og registrer at varene kommer, atskilt fra fakturaen."
sourceHash: "5aa6aea78fda"
---
Disse tre dokumentene hører til rundt kjøpsfakturaen (i Manager kalt «Transport faktura»). Ingen av dem påvirker regnskapet ditt.

| Dokument | Sier | Påvirker regnskapet | Påvirker lagerbeholdningen |
|---|---|---|---|
| Innkjøpstilbud | «Hva vil dette koste?» eller «Dette er hva leverandøren tilbød» | Nei | Nei |
| Innkjøpsordre | «Vi bestiller dette» | Nei | `Qty on order` |
| Kjøpsfaktura | «Vi skylder leverandøren» | Ja | Ja |
| Varemottak | «Varene har kommet» | Nei | Ja |

Bruk bare det du trenger. En bedrift som kjøper over disk, trenger ingen av dem.

## Kjeden

Hvert dokument kan kopieres til det neste med `Copy to`:

1. Innkjøpstilbud → `New Purchase Order`
2. Innkjøpsordre → `New Goods Receipt` når varene kommer
3. Innkjøpsordre → `New Purchase Invoice` når regningen kommer

Det nye dokumentet er knyttet til det dokumentet det kom fra.

`Copy to` går også på tvers, fra salg til innkjøp. Hvis du kjøper varer først når en kunde har bestilt dem, åpner du pristilbudet, salgsordren eller salgsfakturaen og bruker `Copy to` → `New Purchase Order`. Linjene følger med, og du velger leverandøren. Når linjene kommer fra flere leverandører, kopierer du én gang for hver og sletter de linjene som ikke gjelder.

## Innkjøpstilbud

Slå på `Purchase Quotes`. Bruk dem til å registrere tilbud fra leverandører, eller til å sende en forespørsel.

Kryss av for `Request for quotation` for å lage et dokument som viser hva du ønsker, uten priser, og som du kan sende til leverandører.

Når leverandøren svarer, kan du enten redigere forespørselen, fjerne krysset for `Request for quotation` og fylle inn prisene deres, eller la forespørselen stå som den er og legge inn tilbudet som et nytt innkjøpstilbud. Med den andre måten beholder du begge deler.

| Status | Når |
|---|---|
| `Active` | Åpent |
| `Accepted` | Det er opprettet en innkjøpsordre eller en kjøpsfaktura fra tilbudet |
| `Cancelled` | Du har krysset av for `Cancelled` |

## Innkjøpsordrer

Slå på `Purchase Orders`. Klikk på `New Purchase Order`, legg inn leverandøren og linjene, og send ordren til leverandøren med `Email`, `PDF` eller `Print`.

| Kolonne | Betydning |
|---|---|
| `Order Amount` | Verdien av ordren |
| `Invoice Amount` | Summen av kjøpsfakturaene som er knyttet til den |
| `Invoice Status` | `Uninvoiced`, `Partially Invoiced` eller `Invoiced` |
| `Qty on order` | For lagervarer: det som verken er fakturert eller mottatt ennå |
| `Status` | `Pending`, `Completed` eller `Cancelled` |

En innkjøpsordre for lagervarer øker `Qty on order` for disse varene. Da ser du at varer er på vei, før du bestiller på nytt ved en feil.

`Status` forteller deg om ordren fortsatt trenger oppmerksomhet:

- `Pending` så lenge en lagervare på den verken er fakturert eller mottatt.
- `Completed` når hver lagervare på den enten er fakturert eller mottatt, avhengig av hva som skjer først.
- `Cancelled` hvis du har krysset av for `Cancelled`.

Én av delene er nok, fordi Manager fra da av følger varene for leverandøren, ikke for ordren. Varer som er fakturert, men ikke mottatt ennå, vises i `Qty to receive`. Varer som er mottatt, men ikke fakturert ennå, vises i `Qty awaiting invoice`. Begge er kolonner på fanene `Suppliers` og `Inventory Items`. En ordre med statusen `Completed` kan altså fortsatt ha varer eller en faktura til gode, og det er der du ser etter det. Grunnene til dette finner du i [Hvorfor det virker slik](/inventory/quantities/#why-it-works-this-way).

En ordre uten lagervarer får statusen `Completed` når de tilknyttede fakturaene til sammen utgjør `Order Amount`. Hvis en ordre har både lagervarer og andre linjer, følger `Status` bare lagervarene, så kontroller `Invoice Status` også.

Linjene i en innkjøpsordre kan ha et `Project`. Fanen [Prosjekter](/accountants/divisions-and-projects/) viser innkjøpsordrer som ikke er fakturert, som forpliktede kostnader.

Kryss av for `Cancelled` på en ordre som ikke kommer til å bli levert.

## Varemottak

Et varemottak registrerer at varene fysisk har kommet. Det har antall, men ingen priser.

### Trenger jeg varemottak?

| Situasjonen din | Bruke varemottak? |
|---|---|
| Du har ikke varelager | Nei |
| Varer og faktura kommer samtidig, eller nesten samtidig | Nei. Kryss av for `Also acts as goods receipt` på kjøpsfakturaene |
| Varene kommer før eller etter fakturaen, og du må vite hva som ikke har kommet | Ja |
| Du har flere lagersteder og må registrere hvor varene ble lagt | Ja |

::: warning Kjøper du lagervarer, må du velge én av de to
En kjøpsfaktura for lagervarer gjør varene til dine i Manager, men legger dem ikke på hyllen din. De venter i `Qty to receive` til det er lagt inn et varemottak, eller til det er krysset av for `Also acts as goods receipt` på fakturaen.

Hvis du ikke vil bruke varemottak, krysser du av for `Also acts as goods receipt` i `Form Defaults` for kjøpsfakturaer.
:::

### Opprett et varemottak

Slå på `Goods Receipts`. Kopier fra innkjøpsordren eller fakturaen, eller klikk på `New Goods Receipt`.

| Felt | Hva du legger inn |
|---|---|
| `Date` | Når varene kom |
| `Reference` | Ditt eget nummer, eller nummeret på leverandørens pakkseddel |
| `From` | Leverandøren |
| `To` | Lagerstedet varene ble lagt på |
| Koblinger til ordre og faktura | Innkjøpsordren og kjøpsfakturaen |
| Linjer | `Item`, `Qty` |

Det øker `Qty on hand`. Hvis leverandøren allerede har fakturert varene, reduserer det `Qty to receive`. Hvis ikke, øker det `Qty awaiting invoice`, som går ned igjen når du legger inn kjøpsfakturaen. Se [Antallene Manager holder rede på](/inventory/quantities/).

## Delleveranser

Leverandøren sender 80 av 100 bestilte.

1. Varemottak for 80. `Qty on hand` øker med 80, og `Qty awaiting invoice` viser 80 til fakturaen er lagt inn.
2. Hvis leverandøren fakturerer alle 100, viser `Qty to receive` 20 til resten kommer.
3. Hvis leverandøren bare fakturerer 80, viser ordren `Partially Invoiced`, og `Qty on order` viser 20.
