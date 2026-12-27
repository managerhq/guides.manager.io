---
title: "Salgstilbud og salgsordrer"
navTitle: "Tilbud og ordrer"
description: "Send et tilbud, gør det til en ordre og derefter til en faktura. Hvad hvert dokument bruges til, og hvad dets status betyder."
sourceHash: "543675053929"
---
Tilbud og ordrer kommer før fakturaen. Ingen af dem påvirker dit regnskab: de registrerer hensigter, ikke salg.

| Dokument | Siger | Påvirker regnskabet | Påvirker lagerantal |
|---|---|---|---|
| Salgstilbud | »Det her vil det koste« | Nej | Nej |
| Salgsordre | »Kunden har sagt ja til at købe« | Nej | Reserverer varer |
| Salgsfaktura | »Kunden skylder os penge« | Ja | Ja |
| Følgeseddel | »Varerne er udleveret« | Nej | Ja |

Brug kun dem, du har brug for. Mange virksomheder går direkte til fakturaen.

## Kæden

Hvert dokument kan laves om til det næste med `Copy to` på dokumentets visningsside. Manager kopierer kunden og linjerne og knytter det nye dokument til det gamle.

1. Opret et tilbud. Send det.
2. Kunden accepterer: åbn tilbuddet, `Copy to` → `New Sales Order`.
3. Du er klar til at fakturere: åbn ordren, `Copy to` → `New Sales Invoice`.
4. Du afsender varerne: åbn fakturaen eller ordren, `Copy to` → `New Delivery Note`.

Datoer og bilagsnumre kopieres ikke, så hvert dokument får sine egne. Du kan også springe trin over: et tilbud kan kopieres direkte til en faktura.

## Salgstilbud

Slå `Sales Quotes` til. Klik på `New Sales Quote`.

Formularen ligner en faktura, med disse forskelle:

| Felt | Betydning |
|---|---|
| `Valid for` … `Days` | Hvor længe tilbuddet står ved magt. Derefter vises tilbuddet som udløbet |
| `Cancelled` | Sæt flueben for at markere et tilbud, som kunden har afslået, eller som du har trukket tilbage |
| `Hide total amount` | Til tilbud, der viser priser pr. enhed uden en samlet total |

Andet, du kan bruge et tilbud til, ud over et almindeligt pristilbud:

- **Et tilbud til en, der endnu ikke er kunde.** Lad `Customer` stå tomt, og skriv navn og adresse i `Billing address`. De udskrives på det sædvanlige sted. Bliver tilbuddet til en handel, opretter du kunden til den tid. Indtil da følger navnet ikke med, når du kopierer tilbuddet til en ordre eller faktura.
- **Flere valgmuligheder.** Skriv hver mulighed på sin egen linje, og sæt flueben ved `Hide total amount`, så tilbuddet ikke lægger alternativer sammen, som kunden kun skal vælge ét af.
- **En proformafaktura, et oplæg eller en prisliste.** Sæt flueben ved `Custom title`, og skriv det navn, dokumentet skal have.
- **Opdaterede priser til en genbestilling.** Åbn den tidligere faktura, og vælg `Copy to` → `New Sales Quote`.

### Tilbuddets status

Manager beregner status. Du sætter den ikke selv.

| Status | Hvornår |
|---|---|
| `Active` | Tilbuddet er åbent og inden for sin gyldighedsperiode |
| `Accepted` | Der er oprettet en salgsordre eller salgsfaktura ud fra det |
| `Expired` | Gyldighedsperioden er udløbet, uden at der er kommet en ordre eller faktura |
| `Cancelled` | Du har sat flueben ved `Cancelled` |

Et tilbud får kun status `Accepted` gennem sin tilknytning til en ordre eller faktura. `Copy to` opretter tilknytningen. Hvis du selv indtaster ordren eller fakturaen, skal du vælge tilbuddet i dens felt `Sales Quote`.

Tilbud med status `Active` og `Expired` er dem, der venter på en beslutning. Hold listen retvisende: når en kunde siger nej, skal du sætte flueben ved `Cancelled` i stedet for at slette tilbuddet, så du bevarer dokumentationen for, hvad du tilbød.

## Salgsordrer

Slå `Sales Orders` til. Klik på `New Sales Order`, eller kopiér fra et tilbud.

En salgsordre registrerer, at kunden har forpligtet sig. Den er mest nyttig, når der går tid mellem ordren og fakturaen: varer, der skal fremstilles eller købes hjem, eller levering i etaper.

### Kolonner for ordrer

| Kolonne | Betydning |
|---|---|
| `Order Amount` | Ordrens værdi |
| `Invoice Amount` | Summen af de fakturaer, der er knyttet til den |
| `Invoice Status` | `Uninvoiced`, `Partially Invoiced` eller `Invoiced` |
| `Qty reserved` | For lagervarer: det, der endnu hverken er faktureret eller leveret |
| `Status` | `Pending`, `Completed` eller `Cancelled` |

`Status` fortæller dig, om ordren stadig kræver opmærksomhed:

- `Pending`, så længe en lagervare på den hverken er faktureret eller leveret.
- `Completed`, når hver lagervare på den enten er faktureret eller leveret, alt efter hvad der sker først.
- `Cancelled`, hvis du har sat flueben ved `Cancelled`.

Den ene af de to er nok, for fra da af følger Manager varerne for kunden, ikke for ordren. Varer, der er faktureret, men endnu ikke leveret, vises i `Qty to deliver`. Varer, der er leveret, men endnu ikke faktureret, vises i `Qty to invoice`. Begge er kolonner på fanerne `Customers` og `Inventory Items`. En ordre med status `Completed` kan altså stadig mangle en levering eller en faktura, og det er dér, du skal se efter. Begrundelsen finder du i [Hvorfor det fungerer sådan](/inventory/quantities/#why-it-works-this-way).

En ordre uden lagervarer får status `Completed`, når de tilknyttede fakturaer tilsammen udgør `Order Amount`. Hvis en ordre har både lagervarer og andre linjer, følger `Status` kun lagervarerne, så kontrollér også `Invoice Status`.

Ordrens status siger intet om betaling: den følger du på fakturaen.

Sæt flueben ved `Cancelled` på en ordre, der ikke bliver til noget.

### Ordrer og lager

En salgsordre med lagervarer reserverer dem. Varens `Qty reserved` stiger, og `Qty available` falder, så du kan se, at varer på hylden allerede er lovet væk. Når du fakturerer eller leverer på ordren, ophæves reservationen, og varerne flyttes til `Qty to deliver` eller `Qty to invoice`. Se [De antal, Manager holder styr på](/inventory/quantities/).

### Fakturér en del af en ordre

Kopiér ordren til en faktura, og fjern eller reducér de linjer, du ikke fakturerer endnu. Ordren viser `Partially Invoiced`. Gentag for resten senere. Hver faktura skal bevare sin tilknytning til ordren: feltet `Sales Order` på fakturaen.

`Invoice Status` sammenligner beløb, ikke linjer. Ordren har status `Invoiced`, når de tilknyttede fakturaer tilsammen udgør mindst `Order Amount`. Hvis du ender med at fakturere mindre, end ordren lød på, for eksempel efter en prisændring, bliver ordren stående som `Partially Invoiced`, indtil du retter ordren, så den passer. En faktura, der er indtastet fra bunden og ikke knyttet til ordren, tælles slet ikke med.

### Levering i etaper

Kopiér ordren til en følgeseddel for det, du afsender nu. Senere kan du kopiere hver følgeseddel til en faktura eller fakturere hele ordren samlet til sidst. Indtil da vises det, du har leveret, i kundens `Qty to invoice`.

## Gode råd

- Giv tilbud, ordrer og fakturaer hver sin nummerserie. Slå `Automatic reference` til i `Form Defaults` på hver fane.
- Et tilbud, du vil revidere: brug `Clone`, ret kopien, og sæt flueben ved `Cancelled` på originalen.
- Tilbud og ordrer kan gentages automatisk. Se [Gentagne transaktioner](/customize/recurring-transactions/).
