---
title: "Lagerproblemer, og hvordan du løser dem"
navTitle: "Lagerproblemer"
description: "Negative antal, vareforbrug på nul, en saldo på Negativ lagerrydning og antal, der aldrig falder."
sourceHash: "2d39c5898243"
---
De fleste lagerproblemer skyldes en af tre ting: dokumenter indtastet i forkert rækkefølge, afkrydsningsfeltet om, at fakturaen også gælder som følgeseddel eller varemodtagelse, eller enhedsomkostninger, der ikke er opdaterede. Denne side gennemgår symptomerne og løsningen på hvert af dem.

## Antal til rådighed falder aldrig (eller stiger aldrig)

**Symptom.** Du har solgt i månedsvis, og `Qty on hand` er uændret. `Qty to deliver` er stort.

**Årsag.** Dine salgsfakturaer har ikke flueben ved `Also acts as delivery note`, og du indtaster ikke følgesedler. Det tilsvarende på købssiden: `Qty to receive` er stort, fordi købsfakturaerne ikke har flueben ved `Also acts as goods receipt`.

**Løsning.**

1. Fremover: sæt fluebenet i `Form Defaults` på fanerne `Sales Invoices` og `Purchase Invoices`.
2. For eksisterende fakturaer: brug `Batch Update` på de samme faner til at sætte fluebenet på dem alle på én gang. Se [Lister og masseværktøjer](/customize/lists-and-bulk-tools/).

Se [De antal, Manager holder styr på](/inventory/quantities/).

## Vareforbruget er nul, eller fortjenesten ser for høj ud

**Symptom.** `Inventory - cost` er nul eller alt for lav. `Inventory Profit Margin` viser en avance tæt på 100 %.

**Årsag.** Varerne har ingen enhedsomkostning, eller enhedsomkostningerne er ikke opdaterede.

**Løsning.** Kør `Inventory Cost Correction`: `Settings` → `Inventory Unit Costs` → `Inventory Cost Correction`, derefter `Apply Changes`. Se [Kostprisberegning for lager](/inventory/costing/).

## Antal i besiddelse eller Antal til rådighed er negativt

**Symptom.** Et antal er under nul og vises med rødt.

**Årsag.** Ifølge dine registreringer har du solgt eller leveret mere, end du nogensinde har købt eller modtaget. Manager tillader det, fordi salget i praksis ofte bliver indtastet før købet. Sædvanlige årsager:

| Årsag | Løsning |
|---|---|
| Købet er ikke indtastet endnu | Indtast det |
| Købet har en dato, der ligger efter salget | Ret datoen |
| Købet er indtastet på en anden vare | Redigér købet, og vælg den rigtige vare |
| Et salg er indtastet to gange | Slet dubletten |
| Der var varer på lager, før du begyndte at bruge Manager | Indtast en udgangsbalance for varen |
| Enhederne passer ikke sammen: købt i kasser, solgt stykvis | Brug én enhed konsekvent, eller omregn med en produktionsordre |

Klik på antallet for at se transaktionerne i datoorden og finde ud af, hvor det først blev negativt.

::: note Kontantsalg af varer, du ikke har endnu
En indbetaling (i Manager: »Kvittering«) tager altid varerne ned fra hylden med det samme. Hvis du tager imod betaling for noget, der er udsolgt, bliver varen negativ, og der kommer intet i `Qty to deliver`, som minder dig om, at kunden stadig venter. Før selv en liste over, hvad du skylder. Eller registrér salget som en salgsfaktura uden `Also acts as delivery note` og en indbetaling mod den faktura: så vises varerne i `Qty to deliver`, indtil du udleverer dem.
:::

## En saldo på Negativ lagerrydning

**Symptom.** En konto ved navn `Negative inventory clearing` viser en saldo på fanen `Summary`.

**Hvad det er.** Når en vares antal i besiddelse er nul eller negativt, er der intet på hylden, som `Inventory on hand` kan værdiansætte. Et kostprisbeløb, der stadig hænger ved varen, vises i stedet på `Negative inventory clearing`, så `Inventory on hand` altid kun viser værdien af de varer, du faktisk ejer.

En saldo dér betyder: disse varer har et antal på nul eller derunder, og deres kostpriser er ikke blevet udlignet.

**Løsning.**

1. Klik på saldoen. Manager viser de berørte varer.
2. Tag fat på årsagen: som regel et manglende eller for sent indtastet køb, som i tabellen ovenfor.
3. Klik på `Recalculate` for at køre `Inventory Cost Correction`.

Når varen igen er på lager, og dens kostpriser er genberegnet, forsvinder saldoen af sig selv.

Hvis der står et lille beløb tilbage for en vare, du ikke længere fører, har samme skærmbillede en knap, `New Journal Entry`. Den klargør en postering, der flytter de valgte saldi til `Inventory - cost`.

## Samlet kostpris på fanen Lagervarer stemmer ikke med balancen

**Kontrollér.**

- `Negative inventory clearing`: beløb dér er ikke med i `Inventory on hand`.
- Egne samlekonti: varer, der er knyttet til en anden samlekonto, står på en anden linje i balancen.
- Datoer: fanen viser stillingen i dag; din balance kan være for en anden dato.

`Reports` → `Inventory Value Summary` afstemmer primoværdi, bevægelser og ultimoværdi for hver vare.

## En vares gennemsnitlige kostpris ser forkert ud

Klik på varens `Total cost` eller `Qty owned` for at få vist alle transaktioner med deres beløb.

| Hvad du ser | Betydning |
|---|---|
| Et køb med et antal og intet beløb, eller et beløb og intet antal | En linje, der er indtastet forkert. Redigér dokumentet |
| Et køb i fremmedvaluta med en mærkelig værdi | Valutakursen på den faktura er forkert |
| En købsfaktura med priser inkl. moms og ingen momskode | Momsen er kommet med i kostprisen |
| Salg med meget forskellige enhedsomkostninger på datoer tæt på hinanden | Enhedsomkostninger er indtastet manuelt, eller det er på tide med en korrigering. Kør `Inventory Cost Correction` |

## Jeg har ændret et gammelt køb, og der skete intet med vareforbruget

Enhedsomkostninger opdateres kun, når du kører `Inventory Cost Correction`. Kør den.

Hvis perioden er låst, bliver enhedsomkostningerne i den ikke ændret. Se [Låsedato](/accountants/lock-date/).

## Jeg kan ikke slette en lagervare

Den er brugt på mindst ét dokument. Manager viser dem. Sæt i stedet flueben ved `Inactive` på varen: den forsvinder fra listerne, og dens historik bliver stående.
