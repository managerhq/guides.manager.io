---
title: "Betale leverandører"
description: "Registrer betaling av kjøpsfakturaer, delbetalinger, forskuddsbetalinger og motregning."
sourceHash: "f6985db32757"
---
Når du betaler en faktura fra en leverandør, registrerer du en betaling mot `Accounts payable`. Utgiften ble regnet med da du la inn kjøpsfakturaen (i Manager kalt «Transport faktura»), så betalingen må ikke føres mot en utgiftskonto én gang til.

## Den raske måten

1. Åpne kjøpsfakturaen med `View`.
2. Klikk på `Copy to` → `New Payment`.
3. Manager fyller inn leverandøren, kontoen, fakturaen og det utestående beløpet. Angi `Date` og velg kontoen i `Paid from`.
4. Klikk på `Create`.

## Den lange måten

På en ny betaling:

1. `Payee`: `Supplier`, og velg leverandøren.
2. På linjen, `Account`: `Accounts payable`. Velg deretter `Supplier`, og `Invoice` eller la feltet stå på `Automatic`.
3. Legg inn beløpet.

## Hva den gjør

| Konto | Debet | Kredit |
|---|--:|--:|
| Leverandørgjeld (leverandøren) | 550.00 | |
| Kontanter og kontantekvivalenter (bankkontoen) | | 550.00 |

## Flere fakturaer i én betaling

Legg til én linje per faktura, eller bruk én linje med `Invoice` på `Automatic`. Automatisk fordeling fungerer på samme måte som for kunder: pengene går til leverandørens ubetalte fakturaer i rekkefølge etter forfallsdato. Se [Få betalt](/sales/getting-paid/) for regelen og et eksempel du kan prøve.

Slik betaler du alt du skylder én leverandør, med hver faktura angitt: åpne `Reports` → `Supplier Statements (Unpaid Invoices)`, vis kontoutdraget for leverandøren og klikk på `Copy to` → `New Payment`. Betalingen har én linje for hver ubetalte faktura. Fjern linjene du ikke skal betale, velg kontoen i `Paid from` og klikk på `Create`.

## Delbetalinger

Legg inn det du betalte. Fakturaen beholder en `Balance due` for resten.

## Betale på forskudd

Noen leverandører vil ha et forskudd før de leverer.

1. Registrer en betaling mot `Accounts payable` → leverandøren, uten faktura.
2. Leverandørens status blir `Overpaid`: leverandøren skylder deg varer eller pengene.
3. Når fakturaen fra leverandøren kommer og du legger den inn, føres forskuddet automatisk mot den.

På forskuddet:

- Ikke velg noen `Item`, selv om forskuddet gjelder varer til lager. Ingenting er kjøpt ennå. Varene registreres med kjøpsfakturaen.
- La `Tax Code` stå tomt, med mindre avgiftsreglene dine behandler selve forskuddet som avgiftspliktig. Spør regnskapsføreren din hvis du er usikker.

Samme fremgangsmåte passer for et depositum til et hotell, en forskuddsbetaling til en strøm- eller vannleverandør, eller et leietakerdepositum betalt til en utleier, så lenge leverandøren kommer til å fakturere deg senere. Forskuddet brukes bare opp av en kjøpsfaktura. En vanlig betaling mot en utgiftskonto lar det bli stående.

## Rabatt for tidlig betaling

En leverandør tilbyr 5 % rabatt hvis du betaler innen 10 dager. Du benytter deg av det. Rabatten er en prisreduksjon, og Manager må få vite om den. Ellers blir 5 % av fakturaen stående ubetalt.

En regning på 300.00 pluss 10 % avgift (på skjermen kalt «skatt») blir 330.00. Du betaler 313.50. Rabatten er 16.50.

**Med debetnota.** Legg inn en [debetnota](/purchases/debit-notes/) for leverandøren, med fakturaen valgt i `Purchase Invoice`:

- Linje: samme utgiftskonto som på fakturaen, eller en egen konto som «Mottatte rabatter» hvis du vil se hvor mye du sparer. `Unit price` 16.50, samme `Tax Code`, og kryss av for `Amounts are tax inclusive`.

Fakturaens saldo synker til 313.50. Betal det beløpet.

| Konto | Debet | Kredit |
|---|--:|--:|
| Leverandørgjeld (leverandøren) | 16.50 | |
| Utgiftskontoen | | 15.00 |
| Betalbar skatt | | 1.50 |

**Uten debetnota.** Legg rabatten på selve betalingen, som en ekstra linje med negativt beløp:

| Linje | Konto | Skattekode | Beløp |
|---|---|---|--:|
| 1 | `Accounts payable` → leverandøren → fakturaen | | 330.00 |
| 2 | Utgiftskontoen | 10% | −16.50 |

Betalingen blir på 313.50 til sammen, fakturaen er betalt i sin helhet, og bokføringen blir den samme.

Hvis fakturaen hadde linjer med ulike avgiftssatser, bruker du én rabattlinje per sats.

::: warning Reduserer rabatten avgiften?
De fleste steder senker en rabatt for tidlig betaling prisen, og dermed også avgiften du kan kreve tilbake, som ovenfor. Noen steder gjør den ikke det. Da utelater du skattekoden på rabattlinjen. Sjekk reglene der du holder til.
:::

## En leverandør gir deg en kreditering

Hvis leverandøren reduserer det du skylder, legger du inn en [debetnota](/purchases/debit-notes/). Hvis leverandøren sender penger tilbake, registrerer du en innbetaling (i Manager kalt «Kvittering») fra leverandøren mot `Accounts payable`.

## Motregning mot en kundesaldo

Når samme part er både kunde og leverandør, og dere blir enige om å motregne de to saldoene, bruker du en postering:

| Konto | Debet | Kredit |
|---|--:|--:|
| Leverandørgjeld → leverandøren | 300.00 | |
| Kundefordringer → kunden | | 300.00 |

## Planlegge hva du skal betale

`Reports` → `Aged Payables` viser ubetalte fakturaer etter alder. I fanen `Purchase Invoices` kan du sortere etter `Due date` eller `Days overdue`.

## Betalinger som kommer inn med en bankimport

Hvis du betaler i nettbanken og importerer kontoutskriften, kommer betalingen inn ukategorisert. Kategoriser den til `Accounts payable` → leverandøren. En [bankregel](/banking/bank-rules/) kan gjøre det for leverandører du betaler jevnlig.
