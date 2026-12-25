---
title: "Loonstroken"
description: "Stel loonstrookitems in, maak een loonstrook aan, betaal de werknemer en draag af wat je hebt ingehouden. Met een uitgewerkt voorbeeld."
sourceHash: "594e5123bd7a"
---
Een loonstrook vermeldt wat een werknemer in een loonperiode heeft verdiend, wat daarop is ingehouden en wat hij of zij ontvangt. In je boekhouding legt de loonstrook de loonkosten vast en wat je schuldig bent aan de werknemer, de belastingdienst en anderen.

Een loonstrook verplaatst geen geld. De werknemer betalen is een aparte stap.

::: note Manager berekent geen belasting
Manager kent de belastingtabellen en de premies voor sociale verzekeringen van je land niet. Je berekent de inhoudingen zelf, of gebruikt een rekenhulp van je belastingdienst, en vult de bedragen in. Kijk bij `Extensions` in de bovenste balk: voor sommige landen is er een uitbreiding voor de salarisadministratie.
:::

## 1. Loonstrookitems instellen

Loonstrookitems zijn de bouwstenen: de soorten verdiensten, inhoudingen en bijdragen die op je loonstroken staan. Stel ze één keer in bij `Settings` → `Payslip Items`.

| Soort | Wat het is | Voorbeelden | Je kiest |
|---|---|---|---|
| Verdiensten | Wat de werknemer verdient | Salaris, uurloon, overwerk, bonus, provisie | Een kostenrekening, zoals “Lonen” |
| Inhoudingen | Wat van het loon van de werknemer af gaat | Ingehouden inkomstenbelasting, pensioenpremie werknemer, aflossing van een lening | Meestal een schuldenrekening, zoals “Af te dragen loonbelasting” |
| Bijdragen | Wat jij bovenop het loon van de werknemer betaalt | Pensioenpremie werkgever, sociale premies werkgever | Een kostenrekening en een schuldenrekening |

Maak de rekeningen eerst aan in je [rekeningschema](/accountants/chart-of-accounts/). Gebruikelijke rekeningen:

- Uitgaven: “Lonen en salarissen”, “Pensioenpremies werkgever”
- Vreemd Vermogen: “Af te dragen loonbelasting”, “Af te dragen pensioenpremies”

Een item zonder rekening boekt zijn bedragen op `Suspense`.

Een paar dingen die helpen bij het kiezen van items en rekeningen:

- **Items zijn wat de werknemer ziet. Rekeningen zijn wat jij ziet.** Meerdere items kunnen één rekening delen. “Regulier loon”, “Vakantiegeld” en “Overwerk” kunnen allemaal naar “Lonen en salarissen” gaan, of elk naar een eigen rekening als je ze apart op de winst- en verliesrekening wilt zien. Ga na of je belastingdienst vraagt om bepaalde soorten loon apart op te geven.
- **Kies de rekening van een inhouding door je af te vragen wie het geld krijgt.** Belasting gaat naar de belastingdienst en vakbondscontributie naar de vakbond, dus dat zijn schuldenrekeningen. Een inhouding die het bedrijf zelf houdt, zoals de aflossing van een personeelslening, gaat naar de activarekening waarop de lening staat. Zie [Voorschotten en leningen aan personeel](/payroll/employees/#advances-and-loans-to-staff).
- **Een bijdrage is zowel een kostenpost als een schuld.** Je betaalt die bovenop het loon van de werknemer, dus het zijn kosten. Je hebt die nog niet afgedragen, dus het is ook een schuld. Daarom heeft een bijdrage-item twee rekeningen. De pensioenpremies van werkgever en werknemer kunnen één schuldenrekening delen, omdat beide naar hetzelfde fonds gaan.
- **Oude items.** Vink `Inactive` aan bij een item dat je niet meer gebruikt. Het blijft op oude loonstroken staan.

## 2. Een loonstrook aanmaken

Schakel `Payslips` in via `Customize`. Klik op `New Payslip`.

| Veld | Wat je invult |
|---|---|
| `Date` | De betaaldatum, of de laatste dag van de loonperiode |
| `Reference` | Optioneel |
| `Employee` | Voor wie de loonstrook is |
| `Description` | Bijvoorbeeld “Loon maart” |
| Regels onder `Earnings` | `Item`, optioneel `Description`, `Units` en tarief (bijvoorbeeld uren × uurloon; voor een salaris 1 × het bedrag) |
| Regels onder `Deductions` | `Item`, `Amount` |
| Regels onder `Contributions` | `Item`, `Amount` |
| `Show totals for the period` | Drukt de cumulatieve totalen van het jaar op de loonstrook af. Vul de datum in vanaf wanneer de totalen tellen |

Klik op `Create`. De loonstrook toont `Gross pay`, `Deduction`, `Net pay` en `Contribution`.

- **Bruto Betaling** (het brutoloon) = totaal van de verdiensten
- **Netto Betaling** (het nettoloon) = brutoloon − inhoudingen. Dit is wat de werknemer ontvangt.
- **Bijdragen** veranderen het nettoloon niet.

## 3. Uitgewerkt voorbeeld

Maria verdient 3,000 per maand. Je houdt 450 inkomstenbelasting in en 150 voor haar pensioen. Daarbovenop draag jij 240 bij aan haar pensioen.

| | Bedrag |
|---|--:|
| Verdiensten: Salaris | 3,000.00 |
| Inhouding: Inkomstenbelasting | 450.00 |
| Inhouding: Pensioen (werknemer) | 150.00 |
| **Nettoloon** | **2,400.00** |
| Bijdrage: Pensioen (werkgever) | 240.00 |

Wat de loonstrook met je rekeningen doet:

| Rekening | Debet | Credit |
|---|--:|--:|
| Lonen en salarissen | 3,000.00 | |
| Pensioenpremies werkgever | 240.00 | |
| Af te dragen loonbelasting | | 450.00 |
| Af te dragen pensioenpremies | | 390.00 |
| Werknemer rekening (Maria) | | 2,400.00 |

Je loonkosten voor de maand zijn 3,240. Je bent Maria 2,400 schuldig, de belastingdienst 450 en het pensioenfonds 390.

## 4. De werknemer betalen

Je kunt de betaling op drie manieren starten. Ze leiden allemaal tot dezelfde boeking.

| Situatie | Doe dit |
|---|---|
| Eén loonstrook voor één werknemer | Open de loonstrook en klik op `Copy to` → `New Payment`. De regel is al ingevuld met `Employee clearing account`, de werknemer en het nettoloon. Kies de bankrekening bij `Paid from` |
| Iedereen tegelijk, op betaaldag | Open op het tabblad `Employees` `Amount to pay` en klik op `New Payment`. De betaling heeft één regel voor elke werknemer aan wie je geld schuldig bent, met het verschuldigde bedrag. Vul bij `Payee` iets in als “Salarissen” |
| Met de hand | `Payments` → `New Payment`. `Paid from`: je bankrekening. Regel: `Account` `Employee clearing account`, daarna de werknemer. Bedrag: wat je betaalt |

Als je een werknemer meer dan één loonstrook schuldig bent, of ook nog onkostendeclaraties, betaal dan het hele saldo in één regel. Klik op het saldo op het tabblad `Employees` om te zien waaruit het bestaat.

Door een betaling vast te leggen wordt er geen geld verstuurd. Doe dus ook de bankoverschrijvingen, schrijf de cheques uit of vul de loonzakjes.

| Rekening | Debet | Credit |
|---|--:|--:|
| Werknemer rekening (Maria) | 2,400.00 | |
| Liquide Middelen | | 2,400.00 |

Het saldo van Maria is weer nul.

::: warning Boek uitbetaald loon niet als kosten
De kosten zijn al door de loonstrook geboekt. Als de betaling ook naar “Lonen” gaat, zijn je loonkosten verdubbeld en blijft `Employee clearing account` groeien. Betalingen aan personeel gaan naar `Employee clearing account`.
:::

## 5. De inhoudingen afdragen

Als je de belastingdienst betaalt, leg je een betaling vast op “Af te dragen loonbelasting”. Als je het pensioenfonds betaalt, leg je een betaling vast op “Af te dragen pensioenpremies”. Die rekeningen horen na elke betaling weer op nul te staan.

## Loonstroken die zich herhalen

Voor personeel met een vast salaris van wie de loonstrook elke maand hetzelfde is, stel je een terugkerende loonstrook in bij `Settings` → `Recurring Transactions`. Zie [Terugkerende transacties](/customize/recurring-transactions/).

## Loonstroken versturen

Gebruik in het weergavescherm van een loonstrook `Print`, `PDF` of `Email`. Om een hele loonronde in één keer af te drukken, gebruik je `Batch View` op het tabblad `Payslips`.

## Projecten en divisies

Regels met verdiensten kunnen een `Project` en een `Division` hebben, zodat loonkosten aan een opdracht of een afdeling kunnen worden toegerekend.

## Veelgestelde vragen

**Een werknemer heeft het verkeerde bedrag gekregen.** Bewerk de loonstrook. Het saldo van de werknemer toont het verschil, dat je met de volgende betaling vereffent.

**Vakantiegeld, ziekengeld, toeslagen.** Maak een verdiensten-item aan voor elke soort die je apart wilt zien op loonstroken en in `Payslip Summary`.

**Voordelen die worden belast maar niet in geld worden uitbetaald.** Voeg ze toe als verdiensten-item en haal hetzelfde bedrag er weer af met een inhoudingsitem, zodat het nettoloon gelijk blijft terwijl de totalen voor de belasting kloppen.

**Opdrachtnemers.** Een opdrachtnemer die jou een factuur stuurt, is een leverancier, geen werknemer.
