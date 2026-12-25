---
title: "Afviste og tilbageførte betalinger"
navTitle: "Afviste betalinger"
description: "Hvad du gør, når en kundes check kommer retur uden dækning, eller banken tilbagefører en indbetaling, som du allerede havde registreret."
sourceHash: "15e4fd83a520"
---
Du har registreret en indbetaling (i Manager: »Kvittering«) fra en kunde. Så kommer checken retur uden at være indløst, eller banken tilbagefører indbetalingen. Kunden skylder dig stadig pengene, og det skal fremgå af dit bogholderi.

Hvilken af tre løsninger du skal bruge, afhænger af ét spørgsmål: **har pengene nogensinde stået på dit kontoudtog?**

| Hvad der skete i banken | Hvad du gør i Manager |
|---|---|
| Ingenting endnu. Checken bliver præsenteret igen | Lad indbetalingen stå som afventende |
| Ingenting. Checken er værdiløs og nåede aldrig frem til dit kontoudtog | Slet indbetalingen |
| Indbetalingen stod på kontoudtoget og blev derefter trukket tilbage | Registrér tilbageførslen som en betaling |

## Lad den stå som afventende

Brug denne løsning, når problemet er midlertidigt, og banken vil tage imod checken igen.

Redigér indbetalingen, sæt `Cleared` til `On a later date`, og lad datoen stå tom. Indbetalingen er nu `Pending`. Når checken til sidst går igennem, angiver du datoen.

Det virker kun for en bankkonto, hvor der er sat flueben ved `Can have pending transactions`. Se [Bank- og kontantkonti](/banking/bank-accounts/).

## Slet indbetalingen

En check, der aldrig blev indløst, er det samme som slet ingen betaling. Hvis den aldrig har stået på dit kontoudtog, skal du slette indbetalingen. Fakturaen bliver igen ubetalt.

::: warning Ikke ved et kontantsalg
Hvis indbetalingen var et kontantsalg uden en salgsfaktura bag sig, er indbetalingen den eneste registrering af salget og af de varer, der forlod lageret. Sletter du den, sletter du salget. Tilbagefør det i stedet som beskrevet nedenfor.
:::

## Registrér tilbageførslen

Hvis banken registrerede indbetalingen og derefter trak den tilbage, viser dit kontoudtog to linjer: penge ind og penge ud. Dit bogholderi skal have begge med, ellers kan kontoen ikke [afstemmes](/banking/reconciliation/).

Behold den oprindelige indbetaling. Registrér en betaling for de penge, der forsvandt igen:

| Felt | Hvad du skal angive |
|---|---|
| `Date` | Den dato, hvor banken tilbageførte indbetalingen |
| `Paid from` | Bankkontoen |
| `Payee` | `Customer`, og vælg kunden |
| `Account` | `Accounts receivable`, derefter kunden og derefter den samme faktura, som indbetalingen var knyttet til |
| Beløb | Checkens beløb |
| `Description` | For eksempel »Check 1234 returneret uden dækning« |

| Konto | Debet | Kredit |
|---|--:|--:|
| Tilgodehavender (kunden) | 550.00 | |
| Kontanter og lignende (bankkontoen) | | 550.00 |

Fakturaen er igen ubetalt og vises som forfalden, hvis forfaldsdatoen er overskredet.

Hvis du importerer kontoudtog, kommer tilbageførslen af sig selv som en ikke-kategoriseret betaling. Kategorisér den på samme måde.

### Hvis der ikke var nogen faktura

Ved et kontantsalg er der ingen faktura at genåbne og måske heller ingen kunde oprettet. Opret kunden, og registrér derefter betalingen på `Accounts receivable` og kunden, uden faktura. Salget og lagerbevægelsen bliver stående, som de var, og kunden skylder dig nu pengene.

Når kunden betaler rigtigt, registrerer du en indbetaling på `Accounts receivable` og kunden. Sker det aldrig, skal du afskrive saldoen som tab på debitorer: se [Posteringer](/accountants/journal-entries/#write-off-a-bad-debt).

## Bankens gebyr

Et gebyr, som banken opkræver hos dig for den returnerede check, er en særskilt betaling: `Payee` er banken, og kontoen er din udgiftskonto for bankgebyrer.

Hvis du viderefakturerer gebyret til kunden, skal du udstede en særskilt salgsfaktura for det. Læg det ikke oven i tilbageførslen.
