---
title: "Kildeskatt"
description: "Når kunder må holde tilbake en del av det de skylder deg og betale det til staten, eller du må gjøre det samme overfor leverandører."
sourceHash: "342a3184fd9f"
---
I noen land må den som betaler en faktura, holde tilbake en prosentandel og betale den til skattemyndighetene på vegne av leverandøren. Leverandøren mottar mindre penger og får en bekreftelse, slik at skatten kan kreves godskrevet.

Dette er noe annet enn omsetningsavgift, merverdiavgift eller GST, som håndteres med [skattekoder](/tax/tax-codes/). Hvis kildeskatt ikke finnes der du holder til, kan du hoppe over denne siden.

Det er også noe annet enn skatt som trekkes av lønnen til ansatte. Det er et trekk på [lønnsslippen](/payroll/payslips/).

Manager håndterer begge retninger.

| Retning | Hvem holder tilbake | Innstilling |
|---|---|---|
| Til gode | Kundene dine holder tilbake av det de betaler deg | `Withholding tax receivable` |
| Skyldig | Du holder tilbake av det du betaler leverandører | `Withholding tax payable` |

## Slå det på

Gå til `Settings` → `Withholding tax` og kryss av for den ene eller begge. Hver av dem legger til sin balansekonto og avkrysningsboksen `Withholding tax` på fakturaer.

Kildeskatt registreres bare på fakturaer. En innbetaling (i Manager kalt «Kvittering») eller betaling har ingen slik avkrysningsboks, så et salg med kildeskatt må føres som en salgsfaktura, selv om det betales på stedet.

## Når kunder holder tilbake fra deg

### På fakturaen

Kryss av for `Withholding tax` på en salgsfaktura, og skriv inn en `Rate` i prosent, eller et `Amount`.

En `Rate` brukes på fakturaens totalbeløp, medregnet eventuell omsetningsavgift, merverdiavgift eller GST på den. Hvis regelen din er en annen, for eksempel en prosent av beløpet før avgift, eller forskjellige satser for forskjellige linjer, regner du ut tallet selv og skriver det inn som et `Amount`.

Fakturaens totalbeløp er uendret. Den tilbakeholdte delen tas ut av det kunden skylder deg, og flyttes til en egen saldo, også den per kunde: `Withholding tax receivable`.

::: example
Faktura på 1,000. Kunden må holde tilbake 10 %.

| Konto | Debet | Kredit |
|---|--:|--:|
| Kundefordringer (kunde) | 900.00 | |
| Innhentbar forskuddstrekk (kunde) | 100.00 | |
| Salg | | 1,000.00 |

Kunden betaler deg 900, og fakturaen er betalt i sin helhet.
:::

Fanen `Customers` har kolonnen `Withholding tax receivable`, som viser hva hver kunde har holdt tilbake og ennå ikke bekreftet.

En [kreditnota](/sales/credit-notes/) har den samme avkrysningsboksen `Withholding tax`. Bruk den når du krediterer en faktura som det ble holdt tilbake skatt på, slik at det tilbakeholdte beløpet også reduseres.

### Når bekreftelsen kommer

Kunden gir deg en bekreftelse som viser at de har betalt de 100 til skattemyndighetene.

Den raskeste måten er fra fanen `Customers`: Klikk på kundens tall i kolonnen `Withholding tax receivable`, deretter på `New Receipt`. Kunden er fylt ut. Skriv inn `Date`, `Amount` og en `Description`, for eksempel nummeret på bekreftelsen.

Eller slå på fanen `Withholding Tax Receipts` med `Customize` og klikk på `New Withholding Tax Receipt`. Fanen viser alle bekreftelsene du har registrert.

| Konto | Debet | Kredit |
|---|--:|--:|
| Kildeskatt | 100.00 | |
| Innhentbar forskuddstrekk (kunde) | | 100.00 |

`Withholding tax` er en eiendel: skatt som allerede er betalt på dine vegne, og som du kan motregne i din egen skatteregning. Kontoen vises når du har registrert din første kvittering for kildeskatt.

### Når du bruker fradraget i skattemeldingen

Fradraget krever du i skattemeldingen, ikke i Manager. Etterpå fjerner du beløpet du har krevd, med en [postering](/accountants/journal-entries/) som krediterer `Withholding tax`. Hva du skal debitere, avhenger av hvem sin skatt det dekket:

| Skatten er | Debet |
|---|---|
| En skatt for bedriften, for eksempel selskapsskatt | Kontoen for skattekostnad eller skattegjeld som den reduserer |
| Eierens personlige inntektsskatt, som for et enkeltpersonforetak eller et ansvarlig selskap | Eierens kapitalkonto, som privatuttak |

| Konto | Debet | Kredit |
|---|--:|--:|
| Skattekostnad | 100.00 | |
| Kildeskatt | | 100.00 |

Regnskapsføreren din kan fortelle deg hva som gjelder.

## Når du holder tilbake fra leverandører

### På kjøpsfakturaen

Før kjøpsfakturaen med full kostnad, med de vanlige kontoene og skattekodene. Kryss deretter av for `Withholding tax` og skriv inn satsen eller beløpet. Tilbakeholdt skatt er ikke en kostnad for deg: Kostnaden blir stående med hele beløpet, og bare det du skylder leverandøren, går ned.

::: example
En faktura fra en leverandør på 2,000. Du må holde tilbake 5 %.

| Konto | Debet | Kredit |
|---|--:|--:|
| Konsulenthonorarer | 2,000.00 | |
| Leverandørgjeld (leverandør) | | 1,900.00 |
| Trekke skatt betalbar (leverandør) | | 100.00 |

Du betaler leverandøren 1,900.
:::

Fanen `Suppliers` har kolonnen `Withholding tax payable`.

### Betale den til skattemyndighetene

Klikk på leverandørens tall i kolonnen `Withholding tax payable` i fanen `Suppliers`, deretter på `New Payment`. Betalingen åpnes med en linje for `Withholding tax payable`, der leverandøren og det skyldige beløpet allerede er fylt ut. Velg bankkontoen og lagre.

Du kan også starte fra `Payments`: Velg kontoen `Withholding tax payable` på linjen, deretter leverandøren.

| Konto | Debet | Kredit |
|---|--:|--:|
| Trekke skatt betalbar (leverandør) | 100.00 | |
| Kontanter og kontantekvivalenter | | 100.00 |

Dette endrer ikke det du skylder leverandøren. Betal dem de resterende 1,900 som vanlig.

Hvis du må gi leverandørene en bekreftelse, eller føre dem opp i en oppgave, viser skjermbildet bak hvert tall i kolonnen `Withholding tax payable` alle beløp som er holdt tilbake og betalt for den leverandøren.

## Ting du må sjekke lokalt

Satser, hvilke betalinger som omfattes, om prosenten beregnes før eller etter omsetningsavgift, og hvordan bekreftelsene ser ut, avhenger alt sammen av landet ditt. Spør regnskapsføreren din eller skattemyndighetene, og skriv inn et `Amount` i stedet for en `Rate` når beregningen ikke er en enkel prosent av fakturaen.
