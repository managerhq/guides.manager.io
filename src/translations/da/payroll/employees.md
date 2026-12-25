---
title: "Medarbejdere"
description: "Opret de personer, du betaler løn til, og forstå den saldo, Manager fører for hver af dem."
sourceHash: "8b2e4ff1237c"
---
Fanen `Employees` indeholder de personer, du betaler løn til. For hver af dem fører Manager en løbende saldo: hvad virksomheden skylder dem, eller hvad de skylder virksomheden.

Slå `Employees` til med `Customize`.

## Har du brug for denne fane?

::: note Hvem der regnes som medarbejder
Det afgør den lokale lovgivning. En person, der får penge udbetalt regelmæssigt, kan stadig være interessent eller indehaver af en enkeltmandsvirksomhed, og så er betalingen [hævninger](/assets/capital-accounts/), eller en underleverandør, som er en [leverandør](/purchases/suppliers/). Opret en person som medarbejder, når det, du betaler, er løn.
:::

Hvis et lønbureau eller din revisor beregner lønnen og fører oplysningerne om hver person, har du måske slet ikke brug for `Employees` eller `Payslips`. Registrér i stedet hver lønkørsel som nogle få samlede beløb ud fra de tal, bureauet giver dig: den udbetalte løn og den skat og de andre beløb, der er afregnet. Det er den enkleste løsning, hvor lønreglerne er indviklede eller ofte ændres.

Brug fanerne, når du vil have Manager til at lave lønsedler og føre en saldo for hver person.

## Opret en medarbejder

Åbn `Employees`, klik på `New Employee`, udfyld formularen, og klik på `Create`.

| Felt | Hvad det gør |
|---|---|
| `Name` | Udskrives på lønsedler |
| `Code` | Valgfrit: et medarbejdernummer |
| `Address` | Udskrives på lønsedler |
| `Email` | Bruges, når du sender lønsedler med e-mail |
| `Currency` | Hvis medarbejderen får løn i fremmedvaluta |
| `Division` | Hvis du bruger afdelinger |
| `Control account` | Hvis du har oprettet dine egne samlekonti til medarbejdere |
| `Inactive` | Skjuler en person, der er fratrådt. Historikken bliver stående. Fjern fluebenet, hvis personen kommer tilbage |

Hvis du skyldte en medarbejder løn, eller medarbejderen skyldte dig penge, den dag du begyndte at bruge Manager, indtaster du det under `Settings` → `Starting Balances` → `Employees`. Se [Udgangsbalancer](/accountants/starting-balances/).

## Medarbejderens saldo

Hver medarbejders saldo står på en konto ved navn `Employee clearing account`, som vises i din balance under passiver.

| Hvad der sker | Virkning på saldoen |
|---|---|
| Du udsteder en lønseddel | Stiger med nettolønnen: du skylder medarbejderen |
| Du udbetaler lønnen | Falder |
| Medarbejderen indsender udgiftsbilag for egne udlæg | Stiger |
| Du giver et forskud | Falder, eventuelt til under nul: medarbejderen skylder dig |

Listen viser saldoen og en status:

| `Status` | Betydning |
|---|---|
| `Paid` | Saldoen er nul |
| `Unpaid` | Du skylder medarbejderen |
| `Paid in advance` | Medarbejderen skylder dig eller har fået udbetalt forud for en lønseddel |

Klik på en saldo for at se de lønsedler og betalinger, der ligger bag.

Knappen `Amount to pay` viser alle de medarbejdere, du skylder penge, og det er praktisk på lønningsdagen.

## Den sædvanlige rutine

1. **Opret en lønseddel** til hver medarbejder for lønperioden. Den bogfører lønomkostningen og det, du skylder. Se [Lønsedler](/payroll/payslips/).
2. **Betal** hver medarbejder. Registrér en betaling med `Employee clearing account` og medarbejderen på linjen.
3. **Betal skattemyndighederne** og pensionskasserne de beløb, du har trukket.

## Forskud og lån til medarbejdere

Når du vil give et forskud, registrerer du en betaling til `Employee clearing account` → medarbejderen. Medarbejderens status bliver `Paid in advance`. Den næste lønseddel reducerer forskuddet.

Til et længere lån, der afdrages over mange måneder, foretrækker du måske en særskilt, selvoprettet samlekonto til medarbejdere, som for eksempel hedder »Personalelån«, så lån ikke blandes sammen med skyldig løn. Se [Samlekonti](/accountants/control-accounts/).

En anden måde er at holde lånet uden for medarbejderens saldo og trække afdragene i lønnen:

1. Opret en aktivkonto i kontoplanen, for eksempel »Personalelån«.
2. Når du udbetaler lånet, registrerer du en betaling til den konto.
3. Opret en [lønart](/payroll/payslips/) af typen fradrag, for eksempel »Afdrag på lån«, med »Personalelån« som konto.
4. Tilføj fradraget på hver lønseddel, indtil lånet er betalt tilbage.

Hver lønseddel reducerer så lånet og medarbejderens nettoløn med samme beløb. En almindelig konto indeholder én samlet sum for alle medarbejdere, så denne løsning passer til en virksomhed, der kun har få lån at holde styr på.

## Rapporter

| Rapport | Viser |
|---|---|
| `Employee Summary` | Lønseddeltotaler for hver medarbejder i en periode |
| `Employee Statements (Transactions)` | Alle lønsedler og betalinger for en medarbejder |
| `Payslip Summary` | Totaler for hver lønart i en periode |
| `Payslip Totals per Item and Employee` | Det samme opdelt pr. medarbejder |
