---
title: "Grunnleggende om lager"
description: "Hva en lagervare er, hvordan du oppretter en, og hva som skjer når du kjøper og selger den."
sourceHash: "8b1343ea0c40"
---
En lagervare er noe fysisk som du kjøper eller lager, oppbevarer og selger. Manager holder rede på to ting om den: **hvor mange** du har, og **hva de har kostet deg**.

Bruk lagervarer når du trenger å vite antall eller fortjenesten på hvert produkt. Hvis du bare selger tjenester, eller du kjøper varer og bruker dem med en gang, trenger du dem ikke. For tjenester og gebyrer som du fakturerer gang på gang, bruker du ikke-lagerførte varer: se [Salgsfakturaer](/sales/sales-invoices/).

## Tanken bak i ett avsnitt

Å kjøpe varer til lager er ikke en kostnad. Du bytter penger mot varer, og varene står i balansen din på kontoen `Inventory on hand`. Når du selger en vare, skjer det to ting: salgsprisen er inntekt (`Inventory - sales`), og kostnaden for den varen flyttes fra `Inventory on hand` til en utgiftskonto (`Inventory - cost`). Forskjellen er bruttofortjenesten din på salget.

## Opprett en vare

Slå på `Inventory Items` med `Customize`. Åpne fanen og klikk på `New Inventory Item`.

| Felt | Hva det gjør |
|---|---|
| `Item code` | Valgfritt. Et varenummer eller en SKU. Vises som «kode - navn». Ikke bruk serienumre: da ville hver enhet bli en egen vare |
| `Item name` | Det varen heter på dokumenter |
| `Unit Name` | Valgfritt: stk., eske, kg, meter. Skrives ut etter antall. En vare har én enhet, så kjøp, selg og tell den i den enheten |
| `Valuation method` | En merkelapp som viser hvilken metode du bruker. Se [Kostnadsberegning av lager](/inventory/costing/) for hvordan Manager beregner kostnaden |
| `Division` | Hvis du bruker avdelinger |
| `Control account` | Hvis du har opprettet egne kontrollkontoer for lager |
| `Reorder point` | Kryss av for å angi `Qty desired`: det nivået du vil holde. Manager forteller deg da hvor mange du bør bestille |
| `Custom income account` | Kryss av for å føre salg av denne varen på en annen konto enn `Inventory - sales` |
| `Custom expense account` | Kryss av for å føre kostnaden for solgte varer på en annen konto enn `Inventory - cost` |
| `Autofill` → `Line description` | Tekst som settes inn på en linje når varen velges |
| `Autofill` → `Purchases` → `Unit price` | Den vanlige innkjøpsprisen din |
| `Autofill` → `Sales` → `Unit price` | Den vanlige salgsprisen din |
| `Autofill` → `Tax Code` | Skattekoden som settes på linjen |
| `Hide item name on printed documents` | Skriver bare ut koden |
| `Inactive` | Skjuler en vare du ikke lenger selger |

Hvis du senere endrer prisene eller teksten som fylles ut automatisk for en vare, gjelder det bare nye dokumenter. Dokumenter du allerede har lagt inn, beholder tallene sine.

En ny vare har ikke noe antall. For varer du allerede har på lager, legger du inn en startsaldo: se [Startsaldoer](/accountants/starting-balances/).

Når du legger til den første varen din, dukker det opp fire kontoer i kontoplanen:

| Konto | Type | Inneholder |
|---|---|---|
| `Inventory on hand` | Eiendel | Kostnaden for varene du eier |
| `Inventory - sales` | Inntekt | Salg av lagervarer |
| `Inventory - cost` | Kostnad | Kostnaden for varene du har solgt |
| `Negative inventory clearing` | Eiendel | Vanligvis tom. Se [Lagerproblemer](/inventory/troubleshooting/) |

## Kjøp varer

Velg varen på linjen i en kjøpsfaktura (Manager kaller den «Transport faktura»), eller i en betaling hvis du betaler på stedet. Legg inn antallet og prisen du betalte.

Et kjøp av 10 enheter til 5.00:

| Konto | Debet | Kredit |
|---|--:|--:|
| Eiendeler | 50.00 | |
| Leverandørgjeld | | 50.00 |

Ingen kostnad ennå. Manager kaller lagerkontoen «Eiendeler».

## Selg varer

Velg varen på linjen i en salgsfaktura (eller i en innbetaling, i Manager kalt «Kvittering», ved kontantsalg). Legg inn antallet og salgsprisen.

Et salg av 4 enheter til 12.00, som kostet 5.00 per stykk:

| Konto | Debet | Kredit |
|---|--:|--:|
| Kundefordringer | 48.00 | |
| Lager - salg | | 48.00 |
| Lager - kost | 20.00 | |
| Eiendeler | | 20.00 |

Bruttofortjeneste: 28.00. Du skriver aldri inn det andre linjeparet selv. Manager legger det til og bruker varens enhetskostnad på salgsdatoen.

::: warning To ting du må gjøre for at dette skal virke
**1. Fortell Manager når varene fysisk kommer inn og går ut.** En faktura endrer hvem som eier varene. Den flytter dem ikke inn på eller ut av hyllen din med mindre du krysser av for `Also acts as goods receipt` (kjøpsfakturaer) eller `Also acts as delivery note` (salgsfakturaer), eller legger inn egne varemottak og pakksedler. Se [Antallene Manager holder rede på](/inventory/quantities/).

**2. Hold enhetskostnadene oppdatert.** Kostnaden for et salg kommer fra varens enhetskostnad, og enhetskostnadene oppdateres når du kjører `Inventory Cost Correction`. Hvis en vare ikke har noen enhetskostnad, bokføres salgene av den med en kostnad på null. Se [Kostnadsberegning av lager](/inventory/costing/).
:::

## Returer og bytter

Varer som kommer tilbake fra en kunde du har fakturert, registreres med en [kreditnota](/sales/credit-notes/). Varer du sender tilbake til en leverandør som har fakturert deg, registreres med en [debetnota](/purchases/debit-notes/).

Når det ikke finnes noen faktura, fordi varene ble betalt på stedet, kan du registrere et bytte i ett dokument. Gi hver vare sin egen linje, og legg inn et **negativt** antall for varen som returneres.

| Hvem | Dokument | Positivt antall | Negativt antall |
|---|---|---|---|
| En kunde bytter en vare | Innbetaling | Varen kunden tar med seg | Varen kunden leverer tilbake |
| Du bytter en vare hos en leverandør | Betaling | Varen du får | Varen du sender tilbake |

Bruk samme pris og skattekode på den returnerte varen som på det opprinnelige salget eller kjøpet. Totalen er prisforskjellen. En negativ total betyr at pengene går den andre veien: på en innbetaling betaler du kunden tilbake.

::: example
En kunde som betalte 195 kontant for en lampe, kommer tilbake med den og tar i stedet et lampesett til 87. Legg inn en innbetaling med to linjer: lampesett, antall 1, pris 87, og lampe, antall −1, pris 195. Totalen er −108, beløpet du gir tilbake. Antall lamper øker med én, og antall lampesett går ned med ett.
:::

Bruk en innbetaling for en kunde og en betaling for en leverandør, ikke omvendt. En innbetaling behandler linjene sine som salg, så den returnerte varen reverserer inntekten og kostnaden for det solgte. En betaling behandler linjene sine som kjøp, så den returnerte varen tas ut av `Inventory on hand` til prisen du legger inn.

## Slik leser du fanen «Lager»

Listen begynner med disse kolonnene:

| Kolonne | Betydning |
|---|---|
| `Item name` | |
| `Qty owned` | Hvor mange du eier |
| `Average cost` | `Total cost` ÷ `Qty owned` |
| `Total cost` | Det varene du eier, har kostet deg. Summen av denne kolonnen er saldoen på `Inventory on hand` |

Det finnes mange flere antallskolonner. Legg dem til med `Edit columns`. Alle er forklart i [Antallene Manager holder rede på](/inventory/quantities/).

Klikk på et tall for å se transaksjonene som ligger bak.

## Et enkelt oppsett som fungerer

For en liten butikk eller forhandler som ikke trenger pakksedler eller varemottak:

1. Slå på `Inventory Items`, `Suppliers` og `Purchase Invoices`, og også `Customers` og `Sales Invoices` hvis du selger på kreditt.
2. Kryss av for `Also acts as goods receipt` i `Form Defaults` for kjøpsfakturaer. Kryss av for `Also acts as delivery note` i `Form Defaults` for salgsfakturaer.
3. Opprett varene dine med salgspriser.
4. Legg inn kjøp og salg etter hvert som de skjer.
5. Kjør `Inventory Cost Correction` én gang i måneden, eller før du ser på resultatet.
6. Tell varene dine av og til, og skriv av differansen. Se [Lagersteder, overføringer og avskrivninger](/inventory/locations-and-write-offs/).

## Rapporter

| Rapport | Viser |
|---|---|
| `Inventory Value Summary` | For hver vare i en periode: inngående verdi, kjøp, produksjon, justeringer, solgte varers kostnad, utgående verdi |
| `Inventory Quantity Summary` | Det samme i antall enheter |
| `Inventory Profit Margin` | Salg, solgte varers kostnad, fortjeneste og margin for hver vare |
| `Inventory Price List` | Salgsprisene dine |
| `Inventory Quantity by Location` | Antall på lager på hvert lagersted |
