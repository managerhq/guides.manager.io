---
title: "Bankregler"
description: "Lær Manager at kategorisere importerede banktransaktioner for dig ved at genkende ord i deres beskrivelser."
sourceHash: "aab639849be3"
---
En bankregel siger: »når en importeret transaktion ser sådan ud, så kategorisér den sådan«. Når du har opbygget regler i nogle måneder, kategoriserer det meste af hver import sig selv.

Regler gælder kun for importerede, ikke-kategoriserede transaktioner. De ændrer aldrig transaktioner, som du har indtastet manuelt eller allerede har kategoriseret.

## Opret en regel

Det nemmeste er at gøre det fra listen over ikke-kategoriserede transaktioner: brug knappen ud for en transaktion, som ingen regel passer på, til at oprette en regel. Manager udfylder beskrivelsen for dig.

Du kan også gå til `Settings` → `Bank Rules`. Der er to lister: `Receipt Rules` for penge ind og `Payment Rules` for penge ud. Klik på `New Receipt Rule` eller `New Payment Rule`.

### Betingelserne

Alle betingelser skal være opfyldt, for at reglen passer.

| Betingelse | Betydning |
|---|---|
| `If bank account is:` | Reglen gælder kun for denne konto. Lad feltet stå tomt, hvis den skal gælde for alle konti |
| `... and amount is` | `Any amount`, `Exactly`, `More than` eller `Less than` et bestemt tal |
| `... and description contains` | Et eller flere ord eller udtryk. Transaktionens beskrivelse skal indeholde dem alle. Der skelnes ikke mellem store og små bogstaver |

En regel skal have mindst ét ord fra beskrivelsen. En regel uden nogen passer aldrig.

### Resultatet

| Felt | Betydning |
|---|---|
| `Paid by` eller `Payee` | Den kunde, den leverandør eller det andet navn, der skal sættes på transaktionen |
| Linjer | En eller flere linjer, hver med en `Account` eller en `Item` og eventuelt `Description`, `Tax Code` og `Division` |

Hvis du vil fordele en transaktion, skal du tilføje mere end én linje. Hver linje får enten et `Exact amount` eller en `Percentage`. Procenterne beregnes af det, der er tilbage, når de præcise beløb er trukket fra.

## Eksempler

**Husleje til en udlejer**

- Beskrivelsen indeholder: `ACME PROPERTY`
- Linje: konto `Rent`

**Bankgebyrer, som altid er små**

- Beskrivelsen indeholder: `FEE`
- Beløbet er: `Less than` 50
- Linje: konto `Bank charges`

**En telefonregning, der er 30 % privat**

- Beskrivelsen indeholder: `TELCO MOBILE`
- Linje 1: konto `Telephone`, `Percentage` 70
- Linje 2: konto `Capital Accounts` → ejeren → hævninger, `Percentage` 30

**En fast kunde, der betaler med bankoverførsel**

- Beskrivelsen indeholder: `BLUE HARBOUR CAFE`
- Betalt af: kunden Blue Harbour Café
- Linje: konto `Accounts receivable` → Blue Harbour Café

Manager bruger derefter pengene på kundens ældste ubetalte faktura. Se [Sådan får du dine penge](/sales/getting-paid/).

## Når mere end én regel passer

Manager bruger den mest specifikke: den regel, hvis beskrivelsesord tilsammen er længst. En regel for `FUEL STATION MAIN ST` vinder altså over en regel for `FUEL`.

## Anvend regler

1. Klik under `Bank and Cash Accounts` på tallet under `Uncategorized Receipts` eller `Uncategorized Payments`.
2. Rækker, som en regel passer på, viser den foreslåede konto.
3. Hvis et forslag er forkert, fordi reglen er forkert, skal du klikke på `Edit Bank Rule` i rækken og rette reglen.
4. Sæt flueben ved de rækker, du er enig i, eller ved dem alle.
5. Klik på `Batch Update`.

Transaktioner, som du kategoriserer manuelt med `Edit`, forsvinder fra listen med det samme, så det, du sætter flueben ved, er normalt kun det, reglerne har fundet.

## Gode råd til gode regler

- **Brug den korteste tekst, der er entydig.** Bankens beskrivelser indeholder ofte datoer og referencenumre, som skifter. Lad reglen søge efter `NETFLIX`, ikke `NETFLIX.COM 0412 REF 88213`.
- **Brug beløbsbetingelsen til at skelne mellem** to ting fra den samme betalingsmodtager, for eksempel et månedligt og et årligt abonnement.
- **Sæt navnet i reglen.** Importerede transaktioner kommer uden kunde eller leverandør. En regel er den nemmeste måde at få udfyldt `Paid by` eller `Payee` på.
- **Hold engangsposter ude.** En transaktion, der ikke kommer igen, er hurtigere at kategorisere med `Edit` end med en regel, du aldrig får brug for igen.
- **Gennemgå forslagene, før du anvender dem.** En regel, der søger efter `SHELL`, passer også på »SHELLEY CONSULTING«.
- **Ryd op.** Markér regler for leverandører, du ikke længere bruger, som ikke i brug.
