---
title: "Lagerproblemer og hvordan du løser dem"
navTitle: "Lagerproblemer"
description: "Negative antall, null i solgte varers kostnad, en saldo på «Negativ varelageravstemming» og antall som aldri går ned."
sourceHash: "2d39c5898243"
---
De fleste lagerproblemer skyldes én av tre årsaker: dokumenter som er lagt inn i feil rekkefølge, avkrysningsboksen «fungerer også som», eller enhetskostnader som er utdaterte. Denne siden lister opp symptomene og løsningen for hvert av dem.

## «Tilgjengelig antall» går aldri ned (eller aldri opp)

**Symptom.** Du har solgt i månedsvis, og `Qty on hand` er uendret. `Qty to deliver` er stort.

**Årsak.** Salgsfakturaene dine har ikke kryss for `Also acts as delivery note`, og du legger ikke inn pakksedler. Det samme på innkjøpssiden: `Qty to receive` er stort fordi kjøpsfakturaene (Manager kaller dem «Transport fakturaer») ikke har kryss for `Also acts as goods receipt`.

**Løsning.**

1. For fremtiden krysser du av i boksen i `Form Defaults` på fanene `Sales Invoices` og `Purchase Invoices`.
2. For eksisterende fakturaer bruker du `Batch Update` på disse fanene for å krysse av i boksen på alle samtidig. Se [Lister og masseverktøy](/customize/lists-and-bulk-tools/).

Se [Antallene Manager holder rede på](/inventory/quantities/).

## Solgte varers kostnad er null, eller fortjenesten ser for høy ut

**Symptom.** `Inventory - cost` er null eller altfor lav. `Inventory Profit Margin` viser en margin nær 100 %.

**Årsak.** Varene har ingen enhetskostnad, eller enhetskostnadene er utdaterte.

**Løsning.** Kjør `Inventory Cost Correction`: `Settings` → `Inventory Unit Costs` → `Inventory Cost Correction`, og deretter `Apply Changes`. Se [Kostnadsberegning av lager](/inventory/costing/).

## «Eid mengde» eller «Tilgjengelig antall» er negativt

**Symptom.** Et antall er under null og vises i rødt.

**Årsak.** Ifølge registrene dine har du solgt eller levert mer enn du noen gang har kjøpt eller mottatt. Manager lar dette skje, fordi salget i virkeligheten ofte legges inn før kjøpet. Vanlige grunner:

| Grunn | Løsning |
|---|---|
| Kjøpet er ikke lagt inn ennå | Legg det inn |
| Kjøpet er datert etter salget | Rett datoen |
| Kjøpet ble lagt inn på en annen vare | Rediger kjøpet og velg riktig vare |
| Et salg ble lagt inn to ganger | Slett duplikatet |
| Det fantes varer på lager før du begynte å bruke Manager | Legg inn en startsaldo for varen |
| Enhetene stemmer ikke: kjøpt i esker, solgt enkeltvis | Bruk én enhet konsekvent, eller regn om med en produksjonsordre |

Klikk på antallet for å se transaksjonene i datorekkefølge og finne ut hvor det først ble negativt.

::: note Kontantsalg av varer du ikke har ennå
En innbetaling (i Manager kalt «Kvittering») tar alltid varene ned fra hyllen med en gang. Hvis du tar imot betaling for noe som er utsolgt, blir varen negativ, og ingenting vises i `Qty to deliver` som minner deg om at kunden fortsatt venter. Noter selv hva du skylder. Eller registrer salget som en salgsfaktura uten `Also acts as delivery note`, og en innbetaling mot den fakturaen: da vises varene i `Qty to deliver` til du leverer dem.
:::

## En saldo på «Negativ varelageravstemming»

**Symptom.** En konto som heter `Negative inventory clearing`, viser en saldo på fanen `Summary`.

**Hva det er.** Når det eide antallet av en vare er null eller negativt, er det ingenting på hyllen som `Inventory on hand` kan verdsette. Et kostnadsbeløp som fortsatt er knyttet til varen, vises da i stedet på `Negative inventory clearing`, slik at `Inventory on hand` alltid bare viser verdien av varer du faktisk eier.

En saldo der betyr: disse varene har et antall på null eller mindre, og kostnadene deres er ikke gjort opp.

**Løsning.**

1. Klikk på saldoen. Manager lister opp varene det gjelder.
2. Ta tak i årsaken: som regel et kjøp som mangler eller er lagt inn for sent, som i tabellen ovenfor.
3. Klikk på `Recalculate` for å kjøre `Inventory Cost Correction`.

Når varen igjen er på lager og kostnadene er beregnet på nytt, forsvinner saldoen av seg selv.

Hvis det står igjen et lite beløp for en vare du ikke lenger fører, har det samme skjermbildet en knapp som heter `New Journal Entry`. Den klargjør en postering som flytter de valgte saldoene til `Inventory - cost`.

## «Total kostnad» på fanen «Lager» stemmer ikke med balansen

**Kontroller.**

- `Negative inventory clearing`: beløp der er ikke med i `Inventory on hand`.
- Egne kontrollkontoer: varer som er knyttet til en annen kontrollkonto, står på en annen linje i balansen.
- Datoer: fanen viser stillingen i dag; balansen din gjelder kanskje en annen dato.

`Reports` → `Inventory Value Summary` avstemmer inngående verdi, bevegelser og utgående verdi for hver vare.

## Gjennomsnittskostnaden for en vare ser feil ut

Klikk på varens `Total cost` eller `Qty owned` for å liste opp alle transaksjoner med beløp.

| Det du ser | Betydning |
|---|---|
| Et kjøp med antall og uten beløp, eller med beløp og uten antall | En linje som er lagt inn feil. Rediger dokumentet |
| Et kjøp i utenlandsk valuta med en merkelig verdi | Valutakursen på den fakturaen er feil |
| En kjøpsfaktura med priser inkludert avgift og uten skattekode | Avgiften er tatt med i kostnaden |
| Salg som er kostnadsberegnet til svært ulike enhetskostnader på datoer nær hverandre | Enhetskostnadene er lagt inn for hånd, eller det er på tide med en korreksjon. Kjør `Inventory Cost Correction` |

## Jeg endret et gammelt kjøp, og ingenting skjedde med solgte varers kostnad

Enhetskostnadene oppdateres bare når du kjører `Inventory Cost Correction`. Kjør den.

Hvis perioden er låst, blir enhetskostnadene i den ikke endret. Se [Låsedato](/accountants/lock-date/).

## Jeg kan ikke slette en lagervare

Den er brukt i minst ett dokument. Manager lister dem opp. Kryss heller av for `Inactive` på varen: den forsvinner fra listene, og historikken blir stående.
