---
title: "Medarbetare"
description: "Lägg upp de personer du betalar lön till och förstå det saldo som Manager för för var och en."
sourceHash: "8b2e4ff1237c"
---
Fliken `Employees` innehåller de personer som du betalar lön till. För var och en för Manager ett löpande saldo: vad företaget är skyldigt dem eller vad de är skyldiga företaget.

Slå på `Employees` med `Customize`.

## Behöver du den här fliken?

::: note Vem räknas som medarbetare
Det avgörs av lagen i ditt land. Den som får betalt regelbundet kan ändå vara delägare eller enskild näringsidkare, vars ersättning är [egna uttag](/assets/capital-accounts/), eller underleverantör, som är en [leverantör](/purchases/suppliers/). Lägg upp en person som medarbetare när det du betalar är lön.
:::

Om en lönebyrå eller din redovisningskonsult räknar ut lönerna och för uppgifterna om varje person behöver du kanske inte `Employees` eller `Payslips` alls. Bokför då varje lönekörning som några klumpsummor, utifrån de siffror du får från byrån: utbetalda löner samt skatt och andra belopp som har betalats vidare. Det är det enklare valet där lönereglerna är komplicerade eller ändras ofta.

Använd flikarna när du vill att Manager ska ta fram lönespecifikationer och föra ett saldo för varje person.

## Lägga upp en medarbetare

Öppna `Employees`, klicka på `New Employee`, fyll i formuläret och klicka på `Create`.

| Fält | Vad det gör |
|---|---|
| `Name` | Skrivs ut på lönespecifikationer |
| `Code` | Valfritt: ett anställningsnummer |
| `Address` | Skrivs ut på lönespecifikationer |
| `Email` | Används när du skickar lönespecifikationer med e-post |
| `Currency` | Om medarbetaren får lön i utländsk valuta |
| `Division` | Om du använder avdelningar |
| `Control account` | Om du har skapat egna kontrollkonton för medarbetare |
| `Inactive` | Döljer någon som har slutat. Historiken finns kvar. Ta bort krysset om personen kommer tillbaka |

Om du var skyldig en medarbetare lön, eller medarbetaren var skyldig dig pengar, den dag du började använda Manager anger du det under `Settings` → `Starting Balances` → `Employees`. Se [Ingångssaldon](/accountants/starting-balances/).

## Medarbetarens saldo

Varje medarbetares saldo ligger på ett konto som heter `Employee clearing account` och som står bland skulderna i balansräkningen.

| Vad som händer | Effekt på saldot |
|---|---|
| Du utfärdar en lönespecifikation | Ökar med nettolönen: du är skyldig medarbetaren pengar |
| Du betalar ut lönen | Minskar |
| Medarbetaren begär ersättning för egna utlägg | Ökar |
| Du ger ett förskott | Minskar, eventuellt under noll: medarbetaren är skyldig dig pengar |

Listan visar saldot och en status:

| `Status` | Betydelse |
|---|---|
| `Paid` | Saldot är noll |
| `Unpaid` | Du är skyldig medarbetaren pengar |
| `Paid in advance` | Medarbetaren är skyldig dig pengar eller har fått betalt innan lönespecifikationen finns |

Klicka på ett saldo för att se lönespecifikationerna och betalningarna bakom det.

Knappen `Amount to pay` listar alla medarbetare som du är skyldig pengar, vilket är praktiskt på löningsdagen.

## Den vanliga rutinen

1. **Skapa en lönespecifikation** för varje medarbetare för löneperioden. Den bokför lönekostnaden och vad du är skyldig. Se [Lönespecifikationer](/payroll/payslips/).
2. **Betala** varje medarbetare. Registrera en betalning med `Employee clearing account` och medarbetaren på raden.
3. **Betala skattemyndigheten** och pensionsinstituten de belopp du har dragit av.

## Förskott och lån till personal

För att ge ett förskott registrerar du en betalning till `Employee clearing account` → medarbetaren. Statusen blir `Paid in advance`. Nästa lönespecifikation minskar förskottet.

För ett längre lån som betalas tillbaka under många månader kan det vara bättre med ett separat eget kontrollkonto för medarbetare som till exempel heter ”Personallån”, så att lån inte blandas ihop med löneskulder. Se [Kontrollkonton](/accountants/control-accounts/).

Ett annat sätt är att hålla lånet utanför medarbetarens saldo och dra återbetalningarna från lönen:

1. Skapa ett tillgångskonto i kontoplanen, till exempel ”Personallån”.
2. När du lämnar ut lånet registrerar du en betalning till det kontot.
3. Skapa en [löneart](/payroll/payslips/) av typen avdrag, till exempel ”Återbetalning av lån”, med ”Personallån” som konto.
4. Lägg till avdraget på varje lönespecifikation tills lånet är återbetalt.

Varje lönespecifikation minskar då lånet och medarbetarens nettolön med samma belopp. Ett vanligt konto innehåller en enda summa för hela personalen, så det här passar ett företag som bara har ett fåtal lån att hålla reda på.

## Rapporter

| Rapport | Visar |
|---|---|
| `Employee Summary` | Summor från lönespecifikationerna för varje medarbetare under en period |
| `Employee Statements (Transactions)` | Varje lönespecifikation och betalning för en medarbetare |
| `Payslip Summary` | Summor för varje löneart under en period |
| `Payslip Totals per Item and Employee` | Samma sak uppdelat per medarbetare |
