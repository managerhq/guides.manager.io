---
title: "Betaalstrokies"
description: "Stel betaalstrokie-items op, skep 'n betaalstrokie, betaal die werknemer, en betaal oor wat jy afgetrek het. Met 'n uitgewerkte voorbeeld."
sourceHash: "594e5123bd7a"
---
'n Betaalstrokie sê wat 'n werknemer in 'n betaaltydperk verdien het, wat afgetrek is, en wat hulle ontvang. In jou boeke teken dit die loonkoste aan en wat jy aan die werknemer, die belastingowerheid en ander skuld.

'n Betaalstrokie skuif nie geld nie. Om die werknemer te betaal is 'n aparte stap.

::: note Manager bereken nie belasting nie
Manager ken nie jou land se inkomstebelastingtabelle of bydraekoerse vir maatskaplike sekerheid nie. Jy werk die aftrekkings uit, of gebruik 'n sakrekenaar van jou belastingowerheid, en voer die bedrae in. Kyk na `Extensions` op die boonste balk: sommige lande het 'n betaalstaat-byvoeging.
:::

## 1. Stel betaalstrokie-items op

Betaalstrokie-items is die boustene: die soorte verdienste, aftrekkings en bydraes wat op jou betaalstrokies verskyn. Stel hulle een keer op by `Settings` → `Payslip Items`.

| Soort | Wat dit is | Voorbeelde | Jy kies |
|---|---|---|---|
| Verdienste | Wat die werknemer verdien | Salaris, uurloon, oortyd, bonus, kommissie | 'n Uitgawerekening, soos “Lone” |
| Aftrekkings | Word van die werknemer se besoldiging afgetrek | Inkomstebelasting wat weerhou is, werknemer se pensioenbydrae, leningterugbetaling | Gewoonlik 'n lasterekening, soos “Betaalstaatbelasting betaalbaar” |
| Bydraes | Word deur jou betaal bo en behalwe die werknemer se besoldiging | Werkgewer se pensioenbydrae, werkgewer se bydrae tot maatskaplike sekerheid | 'n Uitgawerekening en 'n lasterekening |

Skep eers die rekeninge in jou [tabel van rekeninge](/accountants/chart-of-accounts/). Tipiese rekeninge:

- Uitgawes: “Lone en salarisse”, “Werkgewer se pensioenbydraes”
- Laste: “Betaalstaatbelasting betaalbaar”, “Pensioen betaalbaar”

'n Item sonder 'n rekening stuur sy bedrae na `Suspense`.

'n Paar dinge wat help wanneer jy oor items en rekeninge besluit:

- **Items is wat die werknemer sien. Rekeninge is wat jy sien.** Verskeie items kan een rekening deel. “Gewone loon”, “Verlofbetaling” en “Oortyd” kan almal na “Lone en salarisse” gaan, of elkeen na sy eie rekening as jy hulle apart op die inkomstestaat wil hê. Kyk of jou belastingowerheid vra dat sommige soorte besoldiging afsonderlik gerapporteer word.
- **Kies 'n aftrekking se rekening deur te vra wie die geld kry.** Belasting gaan na die belastingowerheid en vakbondgeld na die vakbond, so dit is lasterekeninge. 'n Aftrekking wat die besigheid self hou, soos die terugbetaling van 'n personeellening, gaan na die baterekening wat die lening bevat. Sien [Voorskotte en lenings aan personeel](/payroll/employees/#advances-and-loans-to-staff).
- **'n Bydrae is sowel 'n koste as 'n skuld.** Jy betaal dit bo en behalwe die werknemer se besoldiging, so dit is 'n uitgawe. Jy het dit nog nie oorbetaal nie, so dit is ook 'n las. Dit is hoekom 'n bydrae-item twee rekeninge het. Die werkgewer en die werknemer se pensioenbydraes kan een lasterekening deel, aangesien albei na dieselfde fonds gaan.
- **Ou items.** Merk `Inactive` op 'n item wat jy nie meer gebruik nie. Dit bly op vorige betaalstrokies.

## 2. Skep 'n betaalstrokie

Skakel `Payslips` aan met `Customize`. Klik `New Payslip`.

| Veld | Wat om in te voer |
|---|---|
| `Date` | Die betaaldatum, of die laaste dag van die betaaltydperk |
| `Reference` | Opsioneel |
| `Employee` | Vir wie dit is |
| `Description` | Byvoorbeeld “Loon vir Maart” |
| Lyne onder `Earnings` | `Item`, opsionele `Description`, `Units` en tarief (byvoorbeeld ure × uurtarief; vir 'n salaris, 1 × die bedrag) |
| Lyne onder `Deductions` | `Item`, `Amount` |
| Lyne onder `Contributions` | `Item`, `Amount` |
| `Show totals for the period` | Druk die jaar-tot-datum-totale op die betaalstrokie. Voer die datum in waarvandaan die totale begin |

Klik `Create`. Die betaalstrokie wys `Gross pay`, `Deduction`, `Net pay` en `Contribution`.

- **Bruto besoldiging** = totale verdienste
- **Netto besoldiging** = bruto besoldiging − aftrekkings. Dit is wat die werknemer ontvang.
- **Bydraes** verander nie die netto besoldiging nie.

## 3. Uitgewerkte voorbeeld

Maria verdien 3,000 per maand. Jy weerhou 450 se inkomstebelasting en 150 vir haar pensioen. Jy dra boonop 240 tot haar pensioen by.

| | Bedrag |
|---|--:|
| Verdienste: Salaris | 3,000.00 |
| Aftrekking: Inkomstebelasting | 450.00 |
| Aftrekking: Pensioen (werknemer) | 150.00 |
| **Netto besoldiging** | **2,400.00** |
| Bydrae: Pensioen (werkgewer) | 240.00 |

Wat die betaalstrokie aan jou rekeninge doen:

| Rekening | Debiet | Krediet |
|---|--:|--:|
| Lone en salarisse | 3,000.00 | |
| Werkgewer se pensioenbydraes | 240.00 | |
| Betaalstaatbelasting betaalbaar | | 450.00 |
| Pensioen betaalbaar | | 390.00 |
| Werknemer aansuiweringsrekening (Maria) | | 2,400.00 |

Jou loonkoste vir die maand is 3,240. Jy skuld Maria 2,400, die belastingowerheid 450 en die pensioenfonds 390.

## 4. Betaal die werknemer

Daar is drie maniere om die betaling te begin. Almal eindig met dieselfde boeking.

| Situasie | Doen dit |
|---|---|
| Een betaalstrokie vir een werknemer | Maak die betaalstrokie oop en klik `Copy to` → `New Payment`. Die lyn word ingevul met `Employee clearing account`, die werknemer en die netto besoldiging. Kies die bankrekening in `Paid from` |
| Almal gelyk, op betaaldag | Maak op die oortjie `Employees` `Amount to pay` oop en klik `New Payment`. Die betaling het een lyn vir elke werknemer aan wie jy skuld, met die verskuldigde bedrag. Voer in `Payee` iets soos “Betaalstaat” in |
| Met die hand | `Payments` → `New Payment`. `Paid from`: jou bankrekening. Lyn: `Account` `Employee clearing account`, dan die werknemer. Bedrag: wat jy betaal |

As jy 'n werknemer vir meer as een betaalstrokie skuld, of ook vir uitgawe-eise, betaal hul hele saldo in een lyn. Klik op die saldo op die oortjie `Employees` om te sien waaruit dit bestaan.

Om 'n betaling aan te teken stuur nie geld nie. Doen ook die bankoorplasings, skryf die tjeks uit of vul die loonkoeverte.

| Rekening | Debiet | Krediet |
|---|--:|--:|
| Werknemer aansuiweringsrekening (Maria) | 2,400.00 | |
| Kontant en kontantekwivalente | | 2,400.00 |

Maria se saldo is terug op nul.

::: warning Moenie lone wat betaal is as 'n uitgawe aanteken nie
Die uitgawe is deur die betaalstrokie aangeteken. As die betaling ook na “Lone” gaan, word jou loonkoste verdubbel en hou `Employee clearing account` aan groei. Betalings aan personeel gaan na `Employee clearing account`.
:::

## 5. Betaal die aftrekkings oor

Wanneer jy die belastingowerheid betaal, teken 'n betaling na “Betaalstaatbelasting betaalbaar” aan. Wanneer jy die pensioenfonds betaal, teken 'n betaling na “Pensioen betaalbaar” aan. Daardie rekeninge behoort ná elke betaling na nul terug te keer.

## Betaalstrokies wat herhaal

Vir gesalarieerde personeel wie se betaalstrokie elke maand dieselfde is, stel 'n herhalende betaalstrokie op by `Settings` → `Recurring Transactions`. Sien [Herhalende transaksies](/customize/recurring-transactions/).

## Stuur betaalstrokies

Gebruik `Print`, `PDF` of `Email` vanaf 'n betaalstrokie se aansigskerm. Om 'n hele betaallopie gelyk te druk, gebruik `Batch View` op die oortjie `Payslips`.

## Projekte en afdelings

Verdienstelyne kan 'n `Project` en 'n `Division` dra, sodat loonkoste aan 'n taak of 'n departement toegedeel kan word.

## Algemene vrae

**'n Werknemer is die verkeerde bedrag betaal.** Wysig die betaalstrokie. Hul saldo wys die verskil, wat jy met die volgende betaling vereffen.

**Verlofbetaling, siekteverlofbetaling, toelaes.** Skep 'n verdienste-item vir elke soort wat jy afsonderlik op betaalstrokies en in `Payslip Summary` wil sien.

**Voordele wat belas word maar nie in kontant betaal word nie.** Voeg hulle by as 'n verdienste-item en trek dieselfde bedrag af met 'n aftrekkingsitem, sodat die netto besoldiging onveranderd bly terwyl die totale vir belasting reg is.

**Kontrakteurs.** 'n Kontrakteur wat jou faktureer, is 'n verskaffer, nie 'n werknemer nie.
