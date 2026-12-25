---
title: "Lönespecifikationer"
description: "Lägg upp lönearter, skapa en lönespecifikation, betala medarbetaren och betala vidare det du har dragit av. Med ett genomräknat exempel."
sourceHash: "594e5123bd7a"
---
En lönespecifikation visar vad en medarbetare har tjänat under en löneperiod, vad som har dragits av och vad medarbetaren får ut. I bokföringen registrerar den lönekostnaden och vad du är skyldig medarbetaren, skattemyndigheten och andra.

En lönespecifikation flyttar inga pengar. Att betala medarbetaren är ett separat steg.

::: note Manager räknar inte ut skatt
Manager känner inte till ditt lands skattetabeller eller socialavgifter. Du räknar själv ut avdragen, eller använder skattemyndighetens beräkningsverktyg, och anger beloppen. Titta under `Extensions` i den övre menyraden: för vissa länder finns ett lönetillägg.
:::

## 1. Lägga upp lönearter

Lönearterna är byggstenarna: de slags inkomster, avdrag och bidrag som förekommer på dina lönespecifikationer. På skärmen kallar Manager dem ”Lönespecifikationsartiklar”. Lägg upp dem en gång under `Settings` → `Payslip Items`.

| Typ | Vad det är | Exempel | Du väljer |
|---|---|---|---|
| Inkomst | Det medarbetaren tjänar | Månadslön, timlön, övertid, bonus, provision | Ett kostnadskonto, till exempel ”Löner” |
| Avdrag | Dras från medarbetarens lön | Innehållen inkomstskatt, medarbetarens pensionsavgift, återbetalning av lån | Oftast ett skuldkonto, till exempel ”Skuld för innehållen skatt” |
| Bidrag | Betalas av dig utöver medarbetarens lön | Arbetsgivarens pensionsavgift, arbetsgivarens socialavgifter | Ett kostnadskonto och ett skuldkonto |

Skapa först kontona i din [kontoplan](/accountants/chart-of-accounts/). Vanliga konton:

- Kostnader: ”Löner”, ”Arbetsgivarens pensionsavgifter”
- Skulder: ”Skuld för innehållen skatt”, ”Pensionsskuld”

En löneart utan konto bokför sina belopp på `Suspense`.

Några saker som hjälper när du bestämmer lönearter och konton:

- **Lönearterna är det medarbetaren ser. Kontona är det du ser.** Flera lönearter kan dela på ett konto. ”Ordinarie lön”, ”Semesterlön” och ”Övertid” kan alla gå till ”Löner”, eller var och en till sitt eget konto om du vill ha dem åtskilda i resultaträkningen. Kontrollera om din skattemyndighet kräver att vissa slags ersättningar redovisas separat.
- **Välj konto för ett avdrag genom att fråga vem som får pengarna.** Skatten går till skattemyndigheten och fackavgiften till fackförbundet, så de är skuldkonton. Ett avdrag som företaget självt behåller, till exempel återbetalning av ett personallån, går till det tillgångskonto där lånet ligger. Se [Förskott och lån till personal](/payroll/employees/#advances-and-loans-to-staff).
- **Ett bidrag är både en kostnad och en skuld.** Du betalar det utöver medarbetarens lön, så det är en kostnad. Du har ännu inte betalat det vidare, så det är också en skuld. Därför har en löneart av typen bidrag två konton. Arbetsgivarens och medarbetarens pensionsavgifter kan dela på ett skuldkonto, eftersom båda går till samma pensionsinstitut.
- **Gamla lönearter.** Kryssa i `Inactive` på en löneart som du inte längre använder. Den finns kvar på tidigare lönespecifikationer.

## 2. Skapa en lönespecifikation

Slå på `Payslips` med `Customize`. Klicka på `New Payslip`.

| Fält | Vad du anger |
|---|---|
| `Date` | Utbetalningsdagen eller löneperiodens sista dag |
| `Reference` | Valfritt |
| `Employee` | Vem den gäller |
| `Description` | Till exempel ”Lön för mars” |
| Rader under `Earnings` | `Item`, valfri `Description`, `Units` och sats (till exempel timmar × timlön; för en månadslön 1 × beloppet) |
| Rader under `Deductions` | `Item`, `Amount` |
| Rader under `Contributions` | `Item`, `Amount` |
| `Show totals for the period` | Skriver ut ackumulerade summor för året på lönespecifikationen. Ange det datum som summorna ska räknas från |

Klicka på `Create`. Lönespecifikationen visar `Gross pay`, `Deduction`, `Net pay` och `Contribution`.

- **Bruttolön** = summan av inkomsterna
- **Nettolön** = bruttolön − avdrag. Det är vad medarbetaren får ut.
- **Bidrag** ändrar inte nettolönen.

## 3. Genomräknat exempel

Maria tjänar 3,000 i månaden. Du innehåller 450 i inkomstskatt och 150 till hennes pension. Du betalar därutöver 240 till hennes pension.

| | Belopp |
|---|--:|
| Inkomst: Månadslön | 3,000.00 |
| Avdrag: Inkomstskatt | 450.00 |
| Avdrag: Pension (medarbetare) | 150.00 |
| **Nettolön** | **2,400.00** |
| Bidrag: Pension (arbetsgivare) | 240.00 |

Så här påverkar lönespecifikationen din bokföring:

| Konto | Debet | Kredit |
|---|--:|--:|
| Löner | 3,000.00 | |
| Arbetsgivarens pensionsavgifter | 240.00 | |
| Skuld för innehållen skatt | | 450.00 |
| Pensionsskuld | | 390.00 |
| Medarbetares avräkningskonto (Maria) | | 2,400.00 |

Din lönekostnad för månaden är 3,240. Du är skyldig Maria 2,400, skattemyndigheten 450 och pensionsinstitutet 390.

## 4. Betala medarbetaren

Det finns tre sätt att påbörja betalningen. Alla slutar i samma bokning.

| Situation | Gör så här |
|---|---|
| En lönespecifikation för en medarbetare | Öppna lönespecifikationen och klicka på `Copy to` → `New Payment`. Raden fylls i med `Employee clearing account`, medarbetaren och nettolönen. Välj bankkontot i `Paid from` |
| Alla på en gång, på löningsdagen | Öppna `Amount to pay` på fliken `Employees` och klicka på `New Payment`. Betalningen har en rad för varje medarbetare som du är skyldig pengar, med det belopp du är skyldig. I `Payee` anger du något i stil med ”Löner” |
| För hand | `Payments` → `New Payment`. `Paid from`: ditt bankkonto. Rad: `Account` `Employee clearing account`, sedan medarbetaren. Belopp: det du betalar |

Om du är skyldig en medarbetare för mer än en lönespecifikation, eller även för kostnadsutlägg, betalar du hela saldot på en rad. Klicka på saldot på fliken `Employees` för att se vad det består av.

Att registrera en betalning skickar inga pengar. Du måste också göra banköverföringarna, skriva checkarna eller fylla lönekuverten.

| Konto | Debet | Kredit |
|---|--:|--:|
| Medarbetares avräkningskonto (Maria) | 2,400.00 | |
| Kontantkonto och motsvarande | | 2,400.00 |

Marias saldo är tillbaka på noll.

::: warning Bokför inte utbetald lön som en kostnad
Kostnaden bokfördes av lönespecifikationen. Om även betalningen går till ”Löner” fördubblas din lönekostnad, och `Employee clearing account` fortsätter att växa. Betalningar till personalen går till `Employee clearing account`.
:::

## 5. Betala vidare avdragen

När du betalar skattemyndigheten registrerar du en betalning till ”Skuld för innehållen skatt”. När du betalar pensionsinstitutet registrerar du en betalning till ”Pensionsskuld”. De kontona ska vara tillbaka på noll efter varje betalning.

## Lönespecifikationer som upprepas

För personal med fast månadslön, vars lönespecifikation är densamma varje månad, lägger du upp en återkommande lönespecifikation under `Settings` → `Recurring Transactions`. Se [Återkommande transaktioner](/customize/recurring-transactions/).

## Skicka lönespecifikationer

Från en lönespecifikations visningsskärm använder du `Print`, `PDF` eller `Email`. Om du vill skriva ut en hel lönekörning på en gång använder du `Batch View` på fliken `Payslips`.

## Projekt och avdelningar

Inkomstrader kan ha `Project` och `Division`, så att lönekostnaden kan belasta ett uppdrag eller en avdelning.

## Vanliga frågor

**En medarbetare fick fel belopp.** Redigera lönespecifikationen. Medarbetarens saldo visar skillnaden, som du reglerar med nästa betalning.

**Semesterlön, sjuklön, tillägg.** Skapa en löneart av typen inkomst för varje slag som du vill se separat på lönespecifikationerna och i `Payslip Summary`.

**Förmåner som beskattas men inte betalas ut kontant.** Lägg till dem som en löneart av typen inkomst och dra av samma belopp med en löneart av typen avdrag, så att nettolönen är oförändrad medan summorna för skatten blir rätt.

**Uppdragstagare.** En uppdragstagare som fakturerar dig är en leverantör, inte en medarbetare.
