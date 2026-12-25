---
title: "Werknemers"
description: "Voeg de mensen toe die je betaalt en begrijp het saldo dat Manager voor ieder van hen bijhoudt."
sourceHash: "8b2e4ff1237c"
---
Op het tabblad `Employees` staan de mensen op je loonlijst. Voor ieder van hen houdt Manager een lopend saldo bij: wat het bedrijf hun schuldig is, of wat zij het bedrijf schuldig zijn.

Schakel `Employees` in via `Customize`.

## Heb je dit tabblad nodig?

::: note Wie geldt als werknemer
Dat bepaalt de plaatselijke wetgeving. Iemand die regelmatig wordt betaald, kan toch een vennoot of eenmanszaakeigenaar zijn, bij wie de betaling een [opname](/assets/capital-accounts/) is, of een onderaannemer, die een [leverancier](/purchases/suppliers/) is. Voer iemand in als werknemer als wat je hem of haar betaalt loon is.
:::

Als een salarisverwerker of je accountant het loon berekent en de gegevens per persoon bijhoudt, heb je `Employees` en `Payslips` misschien helemaal niet nodig. Leg elke loonronde dan vast als een paar totaalbedragen, op basis van de cijfers die je van de verwerker krijgt: de uitbetaalde lonen, en de belasting en andere bedragen die zijn afgedragen. Dit is de eenvoudigste keuze waar de regels voor salarisverwerking ingewikkeld zijn of vaak veranderen.

Gebruik de tabbladen als je wilt dat Manager loonstroken maakt en per persoon een saldo bijhoudt.

## Een werknemer toevoegen

Open `Employees`, klik op `New Employee`, vul het formulier in en klik op `Create`.

| Veld | Wat het doet |
|---|---|
| `Name` | Wordt op loonstroken afgedrukt |
| `Code` | Optioneel: een personeelsnummer |
| `Address` | Wordt op loonstroken afgedrukt |
| `Email` | Wordt gebruikt als je loonstroken e-mailt |
| `Currency` | Als de werknemer in een vreemde valuta wordt betaald |
| `Division` | Als je divisies gebruikt |
| `Control account` | Als je eigen controlerekeningen voor werknemers hebt aangemaakt |
| `Inactive` | Verbergt iemand die is vertrokken. De geschiedenis blijft bewaard. Haal het vinkje weg als de werknemer terugkomt |

Als je een werknemer loon schuldig was, of de werknemer jou geld schuldig was, op de dag dat je met Manager begon, voer je dat in onder `Settings` → `Starting Balances` → `Employees`. Zie [Beginsaldi](/accountants/starting-balances/).

## Het saldo van de werknemer

Het saldo van elke werknemer staat op een rekening met de naam `Employee clearing account`, die op je balans onder Vreemd Vermogen staat.

| Wat er gebeurt | Effect op het saldo |
|---|---|
| Je maakt een loonstrook aan | Stijgt met het nettoloon: je bent het de werknemer schuldig |
| Je betaalt het loon uit | Daalt |
| De werknemer declareert kosten die hij of zij heeft voorgeschoten | Stijgt |
| Je geeft een voorschot | Daalt, mogelijk tot onder nul: de werknemer is jou geld schuldig |

De lijst toont het saldo en een status:

| `Status` | Betekenis |
|---|---|
| `Paid` | Het saldo is nul |
| `Unpaid` | Je bent de werknemer geld schuldig |
| `Paid in advance` | De werknemer is jou geld schuldig, of is betaald voordat er een loonstrook was |

Klik op een saldo om de loonstroken en betalingen erachter te zien.

De knop `Amount to pay` toont elke werknemer aan wie je geld schuldig bent. Dat is handig op betaaldag.

## De gebruikelijke werkwijze

1. **Maak een loonstrook aan** voor elke werknemer voor de loonperiode. Daarmee leg je de loonkosten vast en wat je schuldig bent. Zie [Loonstroken](/payroll/payslips/).
2. **Betaal** elke werknemer. Leg een betaling vast met `Employee clearing account` en de werknemer op de regel.
3. **Draag** de bedragen die je hebt ingehouden **af aan de belastingdienst** en de pensioenfondsen.

## Voorschotten en leningen aan personeel

Om een voorschot te geven, leg je een betaling vast op `Employee clearing account` → de werknemer. De status wordt `Paid in advance`. De volgende loonstrook brengt het voorschot omlaag.

Voor een langere lening die over veel maanden wordt afgelost, kun je beter een aparte eigen controlerekening voor werknemers gebruiken, met een naam als “Personeelsleningen”, zodat leningen niet door het verschuldigde loon heen lopen. Zie [Controlerekeningen](/accountants/control-accounts/).

Een andere manier is de lening buiten het saldo van de werknemer te houden en de aflossingen op het loon in te houden:

1. Maak in het rekeningschema een activarekening aan, zoals “Personeelsleningen”.
2. Leg bij het verstrekken van de lening een betaling vast op die rekening.
3. Maak een [loonstrookitem](/payroll/payslips/) aan van het type inhouding, zoals “Aflossing lening”, met “Personeelsleningen” als rekening.
4. Voeg de inhouding toe aan elke loonstrook tot de lening is afgelost.

Elke loonstrook verlaagt dan de lening en het nettoloon van de werknemer met hetzelfde bedrag. Een gewone rekening bevat één totaal voor al het personeel, dus dit past bij een bedrijf dat maar een paar leningen hoeft te volgen.

## Rapporten

| Rapport | Toont |
|---|---|
| `Employee Summary` | De loonstrooktotalen per werknemer over een periode |
| `Employee Statements (Transactions)` | Elke loonstrook en betaling van een werknemer |
| `Payslip Summary` | De totalen van elk loonstrookitem over een periode |
| `Payslip Totals per Item and Employee` | Hetzelfde, uitgesplitst per werknemer |
