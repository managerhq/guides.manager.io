---
title: "Avviste og tilbakeførte betalinger"
description: "Hva du gjør når en kundes sjekk kommer i retur uten dekning, eller banken trekker tilbake et innskudd du allerede hadde registrert."
navTitle: "Avviste betalinger"
sourceHash: "15e4fd83a520"
---
Du har registrert en innbetaling (i Manager kalt «Kvittering») fra en kunde. Så kommer sjekken i retur uten dekning, eller banken tilbakefører innskuddet. Kunden skylder deg fortsatt pengene, og det må regnskapet ditt vise.

Hvilken av tre løsninger du skal bruke, avhenger av ett spørsmål: **sto pengene noen gang på kontoutskriften din?**

| Hva som skjedde i banken | Hva du gjør i Manager |
|---|---|
| Ingenting ennå. Sjekken blir presentert på nytt | La innbetalingen stå som ventende |
| Ingenting. Sjekken er verdiløs og kom aldri med på kontoutskriften | Slett innbetalingen |
| Innskuddet sto på kontoutskriften og ble deretter trukket tilbake | Registrer tilbakeføringen som en betaling |

## La den stå som ventende

Bruk dette når problemet er midlertidig og banken vil ta imot sjekken på nytt.

Rediger innbetalingen, sett `Cleared` til `On a later date` og la datoen stå tom. Innbetalingen er nå `Pending`. Når sjekken til slutt går gjennom, skriver du inn datoen.

Dette virker bare for en bankkonto der det er krysset av for `Can have pending transactions`. Se [Bank- og kontantkontoer](/banking/bank-accounts/).

## Slett innbetalingen

En sjekk som aldri ble innløst, er det samme som ingen betaling i det hele tatt. Hvis den aldri sto på kontoutskriften, sletter du innbetalingen. Fakturaen blir ubetalt igjen.

::: warning Ikke for et kontantsalg
Hvis innbetalingen gjaldt et kontantsalg, uten noen salgsfaktura bak, er innbetalingen den eneste registreringen av salget og av varene som eventuelt gikk ut av lageret. Sletter du den, sletter du salget. Tilbakefør det i stedet, slik det er beskrevet nedenfor.
:::

## Registrer tilbakeføringen

Hvis banken registrerte innskuddet og deretter trakk det tilbake, viser kontoutskriften to linjer: penger inn og penger ut. Regnskapet ditt trenger begge, ellers lar ikke kontoen seg [avstemme](/banking/reconciliation/).

Behold den opprinnelige innbetalingen. Registrer en betaling for pengene som gikk ut:

| Felt | Hva du fyller inn |
|---|---|
| `Date` | Datoen banken tilbakeførte innskuddet |
| `Paid from` | Bankkontoen |
| `Payee` | `Customer`, og velg kunden |
| `Account` | `Accounts receivable`, deretter kunden, deretter den samme fakturaen som innbetalingen ble ført mot |
| Beløp | Sjekkens beløp |
| `Description` | For eksempel «Sjekk 1234 returnert uten dekning» |

| Konto | Debet | Kredit |
|---|--:|--:|
| Kundefordringer (kunden) | 550.00 | |
| Kontanter og kontantekvivalenter (bankkontoen) | | 550.00 |

Fakturaen er ubetalt igjen og vises som forfalt hvis forfallsdatoen er passert.

Hvis du importerer kontoutskrifter, kommer tilbakeføringen inn av seg selv som en ukategorisert betaling. Kategoriser den på samme måte.

### Hvis det ikke fantes noen faktura

Ved et kontantsalg finnes det ingen faktura å åpne igjen, og kanskje heller ikke noe kundekort. Opprett kunden, og registrer deretter betalingen mot `Accounts receivable` og kunden, uten faktura. Salget og lagerbevegelsen blir stående som de var, og kunden skylder deg nå pengene.

Når kunden betaler ordentlig, registrerer du en innbetaling mot `Accounts receivable` og kunden. Hvis det aldri skjer, avskriver du saldoen som tap på fordringer: se [Posteringer](/accountants/journal-entries/#write-off-a-bad-debt).

## Bankens gebyr

Et gebyr banken tar fra deg for den returnerte sjekken, er en egen betaling: `Payee` er banken, og kontoen er utgiftskontoen din for bankgebyrer.

Hvis du viderefakturerer gebyret til kunden, utsteder du en egen salgsfaktura for det. Ikke legg det til i tilbakeføringen.
