---
title: "Betaling af leverandører"
description: "Registrér betaling af leverandørfakturaer, delbetalinger, forudbetalinger og modregning."
sourceHash: "f6985db32757"
---
Når du betaler en leverandørs faktura, registrerer du en betaling til `Accounts payable`. Udgiften blev talt med, da du indtastede købsfakturaen, så betalingen må ikke gå til en udgiftskonto en gang til.

## Den hurtige måde

1. Åbn købsfakturaen med `View`.
2. Klik på `Copy to` → `New Payment`.
3. Manager udfylder leverandøren, kontoen, fakturaen og det skyldige beløb. Angiv `Date`, og vælg kontoen i `Paid from`.
4. Klik på `Create`.

## Den lange måde

På en ny betaling:

1. `Payee`: `Supplier`, og vælg leverandøren.
2. På linjen, `Account`: `Accounts payable`. Vælg derefter `Supplier` og `Invoice`, eller lad feltet stå på `Automatic`.
3. Indtast beløbet.

## Hvad den gør

| Konto | Debet | Kredit |
|---|--:|--:|
| Skyldige poster (kreditorer) (leverandøren) | 550.00 | |
| Kontanter og lignende (bankkontoen) | | 550.00 |

## Flere fakturaer i én betaling

Tilføj en linje pr. faktura, eller brug én linje med `Invoice` på `Automatic`. Automatisk udligning fungerer som for kunder: Pengene går til leverandørens ubetalte fakturaer i rækkefølge efter forfaldsdato. Se [Sådan får du dine penge](/sales/getting-paid/) for reglen og et eksempel, du kan prøve.

Vil du betale alt, hvad du skylder én leverandør, med hver faktura nævnt, så åbn `Reports` → `Supplier Statements (Unpaid Invoices)`, vis leverandørens kontoudtog, og klik på `Copy to` → `New Payment`. Betalingen har én linje for hver ubetalt faktura. Fjern de linjer, du ikke betaler, vælg kontoen i `Paid from`, og klik på `Create`.

## Delbetalinger

Indtast det, du har betalt. Fakturaen beholder en `Balance due` for resten.

## Forudbetaling

Nogle leverandører vil have et depositum, før de leverer.

1. Registrér en betaling til `Accounts payable` → leverandøren, uden faktura.
2. Leverandørens status bliver `Overpaid`: Leverandøren skylder dig varer eller pengene.
3. Når leverandørens faktura kommer, og du indtaster den, udlignes depositummet automatisk mod den.

På depositummet:

- Vælg ikke en `Item`, heller ikke selvom depositummet gælder varer til lager. Der er ikke købt noget endnu. Varerne registreres med købsfakturaen.
- Lad `Tax Code` stå tom, medmindre dine momsregler behandler selve depositummet som momspligtigt. Spørg din revisor, hvis du er i tvivl.

Samme behandling passer til et depositum til et hotel, en forudbetaling til et forsyningsselskab eller et depositum, en lejer betaler til en udlejer, så længe leverandøren senere sender dig en faktura. Depositummet bliver kun brugt af en købsfaktura. En almindelig betaling til en udgiftskonto lader det stå urørt.

## Kontantrabat ved hurtig betaling

En leverandør tilbyder 5 % rabat, hvis du betaler inden for 10 dage. Du tager imod tilbuddet. Rabatten er et nedslag i prisen, og det skal Manager have at vide, ellers bliver fakturaen stående med 5 % ubetalt.

En regning på 300.00 plus 10 % moms er 330.00. Du betaler 313.50. Rabatten er 16.50.

**Med en debetnota.** Indtast en [debetnota](/purchases/debit-notes/) for leverandøren, hvor fakturaen er valgt i `Purchase Invoice`:

- Linje: den samme udgiftskonto som på fakturaen eller en særskilt konto som »Modtagne rabatter«, hvis du vil se, hvor meget du sparer. `Unit price` 16.50, den samme `Tax Code`, og flueben i `Amounts are tax inclusive`.

Fakturaens saldo falder til 313.50. Betal det beløb.

| Konto | Debet | Kredit |
|---|--:|--:|
| Skyldige poster (kreditorer) (leverandøren) | 16.50 | |
| Udgiftskontoen | | 15.00 |
| Skyldig moms | | 1.50 |

**Uden en debetnota.** Læg rabatten på selve betalingen som en ekstra linje med et negativt beløb:

| Linje | Konto | Momskode | Beløb |
|---|---|---|--:|
| 1 | `Accounts payable` → leverandøren → fakturaen | | 330.00 |
| 2 | Udgiftskontoen | 10% | −16.50 |

Betalingen er i alt 313.50, fakturaen er betalt fuldt ud, og posteringerne er de samme.

Hvis fakturaen havde linjer med forskellige momssatser, så brug én rabatlinje pr. sats.

::: warning Nedsætter rabatten momsen?
De fleste steder sænker en kontantrabat prisen, og dermed sænker den også den moms, du kan trække fra, som vist ovenfor. Nogle steder gør den ikke. Så skal du undlade momskoden på rabatlinjen. Undersøg, hvilken regel der gælder hos dig.
:::

## En leverandør giver dig en kreditering

Hvis leverandøren nedsætter det, du skylder, så indtast en [debetnota](/purchases/debit-notes/). Hvis leverandøren sender penge tilbage, så registrér en indbetaling (i Manager: »Kvittering«) fra leverandøren til `Accounts payable`.

## Modregning i en kundesaldo

Når samme part både er kunde og leverandør, og I aftaler at modregne de to saldi, så brug en postering:

| Konto | Debet | Kredit |
|---|--:|--:|
| Skyldige poster (kreditorer) → leverandøren | 300.00 | |
| Tilgodehavender → kunden | | 300.00 |

## Planlæg, hvad du skal betale

`Reports` → `Aged Payables` viser ubetalte fakturaer efter alder. På fanen `Purchase Invoices` kan du sortere efter `Due date` eller `Days overdue`.

## Betalinger, der kommer ind med en bankimport

Hvis du betaler via netbank og importerer kontoudtoget, kommer betalingen ind uden kategori. Kategorisér den til `Accounts payable` → leverandøren. En [bankregel](/banking/bank-rules/) kan gøre det for leverandører, du betaler jævnligt.
