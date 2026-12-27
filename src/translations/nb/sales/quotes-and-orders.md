---
title: "Pristilbud og salgsordrer"
navTitle: "Tilbud og ordrer"
description: "Send et tilbud, gjør det om til en ordre og deretter til en faktura. Hva hvert dokument er til, og hva statusen betyr."
sourceHash: "543675053929"
---
Tilbud og ordrer kommer før fakturaen. Ingen av dem påvirker regnskapet ditt: de registrerer intensjoner, ikke salg.

| Dokument | Sier | Påvirker regnskapet | Påvirker lagerbeholdningen |
|---|---|---|---|
| Pristilbud | «Dette er hva det vil koste» | Nei | Nei |
| Ordre | «Kunden har sagt ja til å kjøpe» | Nei | Reserverer varer |
| Faktura | «Kunden skylder oss penger» | Ja | Ja |
| Pakkseddel | «Varene er overlevert» | Nei | Ja |

Bruk bare dem du trenger. Mange bedrifter går rett til fakturaen.

## Kjeden

Hvert dokument kan gjøres om til det neste med `Copy to` på visningsskjermen. Manager kopierer kunden og linjene og knytter det nye dokumentet til det gamle.

1. Opprett et tilbud. Send det.
2. Kunden godtar: åpne tilbudet, `Copy to` → `New Sales Order`.
3. Du er klar til å fakturere: åpne ordren, `Copy to` → `New Sales Invoice`.
4. Du sender varene: åpne fakturaen eller ordren, `Copy to` → `New Delivery Note`.

Datoer og referansenumre kopieres ikke, så hvert dokument får sine egne. Du kan også hoppe over trinn: et tilbud kan kopieres rett til en faktura.

## Pristilbud

Slå på `Sales Quotes`. Klikk på `New Sales Quote`.

Skjemaet ligner en faktura, med disse forskjellene:

| Felt | Betydning |
|---|---|
| `Valid for` … `Days` | Hvor lenge tilbudet står ved lag. Etter det vises tilbudet som utløpt |
| `Cancelled` | Kryss av for å merke et tilbud som kunden avslo, eller som du trakk tilbake |
| `Hide total amount` | For tilbud som viser enhetspriser uten en totalsum |

Bruksområder utover et vanlig pristilbud:

- **Et tilbud til noen som ikke er kunde ennå.** La `Customer` stå tomt, og skriv inn navn og adresse i `Billing address`. De skrives ut på det vanlige stedet. Hvis tilbudet fører til en handel, oppretter du kunden da. Inntil du gjør det, følger ikke navnet med når du kopierer tilbudet til en ordre eller faktura.
- **Flere alternativer å velge mellom.** Før opp hvert alternativ på sin egen linje og kryss av for `Hide total amount`, slik at tilbudet ikke summerer alternativer som kunden bare skal velge ett av.
- **En proformafaktura, et forslag eller en prisliste.** Kryss av for `Custom title` og skriv inn navnet dokumentet skal ha.
- **Oppdaterte priser for en gjentatt bestilling.** Åpne den tidligere fakturaen og velg `Copy to` → `New Sales Quote`.

### Tilbudsstatus

Manager regner ut statusen. Du setter den ikke selv.

| Status | Når |
|---|---|
| `Active` | Tilbudet er åpent og innenfor gyldighetstiden |
| `Accepted` | Det er opprettet en ordre eller faktura fra det |
| `Expired` | Gyldighetstiden er ute uten at det er kommet noen ordre eller faktura |
| `Cancelled` | Du krysset av for `Cancelled` |

Et tilbud får statusen `Accepted` bare gjennom koblingen til en ordre eller faktura. `Copy to` oppretter koblingen. Hvis du skriver ordren eller fakturaen selv, velger du tilbudet i feltet `Sales Quote` der.

Tilbud med statusen `Active` og `Expired` er de som venter på en avgjørelse. Hold listen ærlig: når en kunde sier nei, krysser du av for `Cancelled` i stedet for å slette tilbudet, slik at du beholder oversikten over hva du tilbød.

## Salgsordrer

Slå på `Sales Orders`. Klikk på `New Sales Order`, eller kopier fra et tilbud.

En ordre registrerer at kunden har forpliktet seg. Den er mest nyttig når det går tid mellom ordren og fakturaen: varer som skal produseres eller kjøpes inn, eller levering i etapper.

### Ordrekolonner

| Kolonne | Betydning |
|---|---|
| `Order Amount` | Verdien av ordren |
| `Invoice Amount` | Summen av fakturaene som er knyttet til den |
| `Invoice Status` | `Uninvoiced`, `Partially Invoiced` eller `Invoiced` |
| `Qty reserved` | For lagervarer: det som verken er fakturert eller levert ennå |
| `Status` | `Pending`, `Completed` eller `Cancelled` |

`Status` forteller deg om ordren fortsatt trenger oppmerksomhet:

- `Pending` så lenge en lagervare på den verken er fakturert eller levert.
- `Completed` når hver lagervare på den enten er fakturert eller levert, avhengig av hva som skjer først.
- `Cancelled` hvis du har krysset av for `Cancelled`.

Én av delene er nok, fordi Manager fra da av følger varene for kunden, ikke for ordren. Varer som er fakturert, men ikke levert ennå, vises i `Qty to deliver`. Varer som er levert, men ikke fakturert ennå, vises i `Qty to invoice`. Begge er kolonner på fanene `Customers` og `Inventory Items`. En ordre med statusen `Completed` kan altså fortsatt ha en leveranse eller en faktura til gode, og det er der du ser etter det. Grunnene til dette finner du i [Hvorfor det virker slik](/inventory/quantities/#why-it-works-this-way).

En ordre uten lagervarer får statusen `Completed` når de tilknyttede fakturaene til sammen utgjør `Order Amount`. Hvis en ordre har både lagervarer og andre linjer, følger `Status` bare lagervarene, så kontroller `Invoice Status` også.

Ordrestatusene sier ingenting om betaling: den følges opp på fakturaen.

Kryss av for `Cancelled` på en ordre som ikke blir noe av.

### Ordrer og lager

En ordre med lagervarer reserverer dem. `Qty reserved` for varen går opp og `Qty available` går ned, slik at du ser at varer som står på hyllen, allerede er lovet bort. Når du fakturerer eller leverer mot ordren, oppheves reservasjonen, og varene flyttes til `Qty to deliver` eller `Qty to invoice`. Se [Antallene Manager holder rede på](/inventory/quantities/).

### Fakturere en del av en ordre

Kopier ordren til en faktura, og fjern eller reduser linjene du ikke fakturerer ennå. Ordren viser `Partially Invoiced`. Gjenta for resten senere. Hver faktura må beholde koblingen til ordren: feltet `Sales Order` på fakturaen.

`Invoice Status` sammenligner beløp, ikke linjer. Ordren får statusen `Invoiced` når de tilknyttede fakturaene til sammen utgjør minst `Order Amount`. Hvis du ender med å fakturere mindre enn ordren lød på, for eksempel etter en prisendring, blir ordren stående som `Partially Invoiced` til du redigerer ordren slik at den stemmer. En faktura som er skrevet fra bunnen av og ikke knyttet til ordren, telles ikke med i det hele tatt.

### Levere i etapper

Kopier ordren til en pakkseddel for det du sender nå. Senere kopierer du hver pakkseddel til en faktura, eller du fakturerer hele ordren samlet til slutt. Inntil da vises det du har levert, i kundens `Qty to invoice`.

## Tips

- Gi tilbud, ordrer og fakturaer hver sin nummerserie. Slå på `Automatic reference` i `Form Defaults` på hver fane.
- Et tilbud du vil revidere: bruk `Clone`, endre kopien, og kryss av for `Cancelled` på originalen.
- Tilbud og ordrer kan gjentas. Se [Gjentakende transaksjoner](/customize/recurring-transactions/).
