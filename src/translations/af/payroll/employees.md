---
title: "Werknemers"
description: "Voeg die mense by wat jy betaal, en verstaan die saldo wat Manager vir elkeen hou."
sourceHash: "8b2e4ff1237c"
---
Die oortjie `Employees` bevat die mense op jou betaalstaat. Vir elkeen hou Manager 'n lopende saldo: wat die besigheid aan hulle skuld, of wat hulle aan die besigheid skuld.

Skakel `Employees` aan met `Customize`.

## Het jy hierdie oortjie nodig?

::: note Wie as 'n werknemer tel
Plaaslike wetgewing bepaal dit. Iemand wat gereeld betaal word, kan steeds 'n vennoot of alleeneienaar wees, wie se betaling [onttrekkings](/assets/capital-accounts/) is, of 'n subkontrakteur, wat 'n [verskaffer](/purchases/suppliers/) is. Voer 'n persoon as 'n werknemer in wanneer dit wat jy aan hulle betaal 'n loon is.
:::

As 'n betaalstaatdiens of jou rekenmeester die betaling uitwerk en elke persoon se rekords hou, het jy `Employees` of `Payslips` dalk glad nie nodig nie. Teken eerder elke betaallopie as 'n paar enkelbedrae aan, uit die syfers wat die diens vir jou gee: die lone wat uitbetaal is, en die belasting en ander bedrae wat oorbetaal is. Dit is die eenvoudiger keuse waar betaalstaatreëls ingewikkeld is of dikwels verander.

Gebruik die oortjies wanneer jy wil hê Manager moet betaalstrokies opstel en 'n saldo vir elke persoon hou.

## Voeg 'n werknemer by

Maak `Employees` oop, klik `New Employee`, vul die vorm in en klik `Create`.

| Veld | Wat dit doen |
|---|---|
| `Name` | Word op betaalstrokies gedruk |
| `Code` | Opsioneel: 'n werknemernommer |
| `Address` | Word op betaalstrokies gedruk |
| `Email` | Word gebruik wanneer jy betaalstrokies per e-pos stuur |
| `Currency` | As die werknemer in 'n buitelandse geldeenheid betaal word |
| `Division` | As jy afdelings gebruik |
| `Control account` | As jy pasgemaakte kontrolerekeninge vir werknemers geskep het |
| `Inactive` | Versteek iemand wat weg is. Hul geskiedenis bly behoue. Ontmerk dit as hulle terugkom |

As jy 'n werknemer lone geskuld het, of hulle jou geld geskuld het, op die dag toe jy Manager begin gebruik het, voer dit in onder `Settings` → `Starting Balances` → `Employees`. Sien [Beginsaldo's](/accountants/starting-balances/).

## Die werknemer se saldo

Elke werknemer se saldo word gehou in 'n rekening genaamd `Employee clearing account`, wat op jou balansstaat onder laste verskyn.

| Wat gebeur | Uitwerking op die saldo |
|---|---|
| Jy reik 'n betaalstrokie uit | Styg met die netto besoldiging: jy skuld hulle |
| Jy betaal hul loon | Daal |
| Hulle eis uitgawes wat hulle self betaal het | Styg |
| Jy gee hulle 'n voorskot | Daal, moontlik tot onder nul: hulle skuld jou |

Die lys wys die saldo en 'n status:

| `Status` | Betekenis |
|---|---|
| `Paid` | Saldo is nul |
| `Unpaid` | Jy skuld die werknemer |
| `Paid in advance` | Die werknemer skuld jou, of is betaal voordat daar 'n betaalstrokie is |

Klik op 'n saldo om die betaalstrokies en betalings daaragter te sien.

Die knoppie `Amount to pay` lys elke werknemer aan wie jy geld skuld, wat handig is op betaaldag.

## Die gewone roetine

1. **Skep 'n betaalstrokie** vir elke werknemer vir die betaaltydperk. Dit teken die loonkoste aan en wat jy skuld. Sien [Betaalstrokies](/payroll/payslips/).
2. **Betaal** elke werknemer. Teken 'n betaling aan met `Employee clearing account` en die werknemer op die lyn.
3. **Betaal die belastingowerheid** en pensioenfondse die bedrae wat jy afgetrek het.

## Voorskotte en lenings aan personeel

Om 'n voorskot te gee, teken 'n betaling aan na `Employee clearing account` → die werknemer. Hul status word `Paid in advance`. Die volgende betaalstrokie verminder dit.

Vir 'n langer lening wat oor baie maande terugbetaal word, verkies jy dalk 'n aparte pasgemaakte kontrolerekening vir werknemers met 'n naam soos “Personeellenings”, sodat lenings nie met verskuldigde lone gemeng word nie. Sien [Kontrolerekeninge](/accountants/control-accounts/).

'n Ander manier is om die lening buite die werknemer se saldo te hou en die terugbetalings van hul besoldiging af te trek:

1. Skep 'n baterekening in die tabel van rekeninge, soos “Personeellenings”.
2. Wanneer jy die lening oorhandig, teken 'n betaling na daardie rekening aan.
3. Skep 'n [betaalstrokie-item](/payroll/payslips/) vir 'n aftrekking, soos “Leningterugbetaling”, met “Personeellenings” as sy rekening.
4. Voeg die aftrekking by elke betaalstrokie totdat die lening terugbetaal is.

Elke betaalstrokie verminder dan die lening en die werknemer se netto besoldiging met dieselfde bedrag. 'n Gewone rekening hou een totaal vir alle personeel, so dit pas by 'n besigheid wat net 'n paar lenings het om by te hou.

## Verslae

| Verslag | Wys |
|---|---|
| `Employee Summary` | Betaalstrokie-totale vir elke werknemer oor 'n tydperk |
| `Employee Statements (Transactions)` | Elke betaalstrokie en betaling vir 'n werknemer |
| `Payslip Summary` | Totale van elke betaalstrokie-item oor 'n tydperk |
| `Payslip Totals per Item and Employee` | Dieselfde, uitgesplits per werknemer |
