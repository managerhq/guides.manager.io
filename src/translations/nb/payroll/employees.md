---
title: "Ansatte"
description: "Legg til personene du lønner, og forstå saldoen Manager fører for hver av dem."
sourceHash: "8b2e4ff1237c"
---
Fanen `Employees` inneholder personene du har på lønningslisten. For hver av dem fører Manager en løpende saldo: det bedriften skylder dem, eller det de skylder bedriften.

Slå på `Employees` med `Customize`.

## Trenger du denne fanen?

::: note Hvem som regnes som ansatt
Det avgjør lovgivningen der du holder til. En person som får betalt regelmessig, kan likevel være deltaker i selskapet eller innehaver av et enkeltpersonforetak, og da er betalingen [privatuttak](/assets/capital-accounts/), eller en underleverandør, som er en [leverandør](/purchases/suppliers/). Legg inn en person som ansatt når det du betaler, er lønn.
:::

Hvis et lønnsbyrå eller regnskapsføreren din beregner lønnen og fører opplysningene om hver person, trenger du kanskje ikke `Employees` eller `Payslips` i det hele tatt. Da registrerer du i stedet hver lønnskjøring som noen få samlebeløp, ut fra tallene du får fra byrået: utbetalt lønn, og skatt og andre beløp som er betalt videre. Dette er det enkleste valget der lønnsreglene er kompliserte eller endres ofte.

Bruk fanene når du vil at Manager skal lage lønnsslipper og føre en saldo for hver person.

## Legg til en ansatt

Åpne `Employees`, klikk på `New Employee`, fyll ut skjemaet og klikk på `Create`.

| Felt | Hva det gjør |
|---|---|
| `Name` | Skrives ut på lønnsslipper |
| `Code` | Valgfritt: et ansattnummer |
| `Address` | Skrives ut på lønnsslipper |
| `Email` | Brukes når du sender lønnsslipper på e-post |
| `Currency` | Hvis den ansatte lønnes i utenlandsk valuta |
| `Division` | Hvis du bruker avdelinger |
| `Control account` | Hvis du har opprettet egne kontrollkontoer for ansatte |
| `Inactive` | Skjuler en person som har sluttet. Historikken blir stående. Fjern krysset hvis personen kommer tilbake |

Hvis du skyldte en ansatt lønn, eller den ansatte skyldte deg penger, den dagen du begynte å bruke Manager, legger du det inn under `Settings` → `Starting Balances` → `Employees`. Se [Startsaldoer](/accountants/starting-balances/).

## Den ansattes saldo

Saldoen til hver ansatt ligger på en konto som heter `Employee clearing account`, og som står i balansen din under gjeld.

| Hva som skjer | Virkning på saldoen |
|---|---|
| Du utsteder en lønnsslipp | Øker med nettolønnen: du skylder den ansatte |
| Du betaler ut lønnen | Går ned |
| Den ansatte krever refundert utgifter som han eller hun har lagt ut for | Øker |
| Du gir et forskudd | Går ned, kanskje under null: den ansatte skylder deg |

Listen viser saldoen og en status:

| `Status` | Betydning |
|---|---|
| `Paid` | Saldoen er null |
| `Unpaid` | Du skylder den ansatte |
| `Paid in advance` | Den ansatte skylder deg, eller har fått betalt før lønnsslippen er laget |

Klikk på en saldo for å se lønnsslippene og betalingene som ligger bak.

Knappen `Amount to pay` lister opp alle ansatte du skylder penger, noe som er praktisk på lønningsdagen.

## Den vanlige rutinen

1. **Opprett en lønnsslipp** for hver ansatt for lønnsperioden. Den bokfører lønnskostnaden og det du skylder. Se [Lønnsslipper](/payroll/payslips/).
2. **Betal** hver ansatt. Registrer en betaling med `Employee clearing account` og den ansatte på linjen.
3. **Betal skattemyndighetene** og pensjonskassene de beløpene du har trukket.

## Forskudd og lån til ansatte

For å gi et forskudd registrerer du en betaling til `Employee clearing account` → den ansatte. Statusen blir `Paid in advance`. Den neste lønnsslippen reduserer forskuddet.

For et lengre lån som betales tilbake over mange måneder, foretrekker du kanskje en egen kontrollkonto for ansatte, som for eksempel heter «Lån til ansatte», slik at lån ikke blandes med skyldig lønn. Se [Kontrollkontoer](/accountants/control-accounts/).

En annen måte er å holde lånet utenfor den ansattes saldo og trekke avdragene fra lønnen:

1. Opprett en eiendelskonto i kontoplanen, for eksempel «Lån til ansatte».
2. Når du utbetaler lånet, registrerer du en betaling til den kontoen.
3. Opprett et [lønnsslippelement](/payroll/payslips/) av typen fradrag, for eksempel «Avdrag på lån», med «Lån til ansatte» som konto.
4. Legg til fradraget på hver lønnsslipp til lånet er tilbakebetalt.

Hver lønnsslipp reduserer da lånet og den ansattes nettolønn med samme beløp. En vanlig konto har én samlet sum for alle ansatte, så dette passer for en bedrift som bare har noen få lån å følge med på.

## Rapporter

| Rapport | Viser |
|---|---|
| `Employee Summary` | Lønnsslipptotaler for hver ansatt i en periode |
| `Employee Statements (Transactions)` | Alle lønnsslipper og betalinger for en ansatt |
| `Payslip Summary` | Totaler for hvert lønnsslippelement i en periode |
| `Payslip Totals per Item and Employee` | Det samme fordelt på ansatte |
