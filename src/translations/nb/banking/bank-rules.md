---
title: "Bankregler"
description: "Lær Manager å kategorisere importerte banktransaksjoner for deg ved å gjenkjenne ord i beskrivelsene."
sourceHash: "aab639849be3"
---
En bankregel sier: «når en importert transaksjon ser slik ut, skal den kategoriseres slik». Når du har bygget opp regler i noen måneder, kategoriserer det meste av hver import seg selv.

Regler gjelder bare for importerte, ukategoriserte transaksjoner. De endrer aldri transaksjoner du har lagt inn for hånd eller allerede har kategorisert.

## Opprett en regel

Det enkleste er å gå ut fra listen over ukategoriserte transaksjoner: ved siden av en transaksjon som ingen regel passer til, bruker du knappen for å opprette en regel. Manager fyller inn beskrivelsen for deg.

Du kan også gå til `Settings` → `Bank Rules`. Der er det to lister: `Receipt Rules` for penger inn og `Payment Rules` for penger ut. Klikk på `New Receipt Rule` eller `New Payment Rule`.

### Betingelsene

Alle betingelsene må være oppfylt for at regelen skal slå til.

| Betingelse | Betydning |
|---|---|
| `If bank account is:` | Regelen gjelder bare for denne kontoen. La feltet stå tomt for å gjelde alle kontoer |
| `... and amount is` | `Any amount`, `Exactly`, `More than` eller `Less than` et tall |
| `... and description contains` | Ett eller flere ord eller uttrykk. Beskrivelsen av transaksjonen må inneholde alle sammen. Store og små bokstaver spiller ingen rolle |

En regel trenger minst ett ord fra beskrivelsen. En regel uten slår aldri til.

### Resultatet

| Felt | Betydning |
|---|---|
| `Paid by` eller `Payee` | Kunden, leverandøren eller et annet navn som skal settes på transaksjonen |
| Linjer | Én eller flere linjer, hver med `Account` eller `Item`, og eventuelt `Description`, `Tax Code` og `Division` |

Vil du dele opp en transaksjon, legger du til mer enn én linje. Hver linje får enten `Exact amount` eller `Percentage`. Prosentene regnes av det som er igjen når de eksakte beløpene er trukket fra.

## Eksempler

**Husleie til en utleier**

- Beskrivelsen inneholder: `ACME PROPERTY`
- Linje: konto `Rent`

**Bankgebyrer, som alltid er små**

- Beskrivelsen inneholder: `FEE`
- Beløpet er: `Less than` 50
- Linje: konto `Bank charges`

**En telefonregning som er 30 % privat**

- Beskrivelsen inneholder: `TELCO MOBILE`
- Linje 1: konto `Telephone`, `Percentage` 70
- Linje 2: konto `Capital Accounts` → eier → privatuttak, `Percentage` 30

**En fast kunde som betaler med bankoverføring**

- Beskrivelsen inneholder: `BLUE HARBOUR CAFE`
- Betalt av: kunden Blue Harbour Café
- Linje: konto `Accounts receivable` → Blue Harbour Café

Manager fører da pengene mot kundens eldste ubetalte faktura. Se [Få betalt](/sales/getting-paid/).

## Når flere regler passer

Manager bruker den mest spesifikke: regelen der ordene fra beskrivelsen til sammen er lengst. En regel for `FUEL STATION MAIN ST` vinner altså over en regel for `FUEL`.

## Bruk reglene

1. På `Bank and Cash Accounts` klikker du på tallet under `Uncategorized Receipts` eller `Uncategorized Payments`.
2. Rader som en regel passer til, viser den foreslåtte kontoen.
3. Hvis et forslag er feil fordi regelen er feil, klikker du på `Edit Bank Rule` på raden og retter regelen.
4. Kryss av for radene du er enig i, eller kryss av for alle.
5. Klikk på `Batch Update`.

Transaksjoner du kategoriserer for hånd med `Edit`, forsvinner fra listen med en gang, så det du krysser av, er normalt bare det reglene har truffet.

## Tips til gode regler

- **Bruk den korteste teksten som er entydig.** Bankens beskrivelser inneholder ofte datoer og referansenumre som endrer seg. Søk etter `NETFLIX`, ikke `NETFLIX.COM 0412 REF 88213`.
- **Bruk beløpsbetingelsen til å skille mellom** to ting fra samme betalingsmottaker, for eksempel et månedsabonnement og et årsabonnement.
- **Legg navnet inn i regelen.** Importerte transaksjoner kommer uten kunde eller leverandør. En regel er den enkleste måten å fylle ut `Paid by` eller `Payee` på.
- **Hold engangstilfeller utenfor.** En transaksjon som ikke kommer igjen, er raskere å kategorisere med `Edit` enn med en regel du aldri får bruk for to ganger.
- **Se over forslagene før du bruker dem.** En regel som treffer `SHELL`, treffer også «SHELLEY CONSULTING».
- **Rydd opp.** Merk regler for leverandører du ikke lenger bruker, som inaktive.
