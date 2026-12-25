---
title: "Bronbelasting"
description: "Als klanten een deel van wat ze je verschuldigd zijn moeten inhouden en aan de overheid afdragen, of als jij dat bij leveranciers moet doen."
sourceHash: "342a3184fd9f"
---
In sommige landen moet degene die een factuur betaalt een percentage inhouden en dat namens de leverancier aan de belastingdienst afdragen. De leverancier ontvangt minder geld en krijgt een verklaring om de belasting te kunnen verrekenen.

Dit is iets anders dan omzetbelasting, btw of GST, die je met [btw-tarieven](/tax/tax-codes/) verwerkt. Als bronbelasting bij jou niet bestaat, sla deze pagina dan over.

Het is ook iets anders dan belasting die op het loon van werknemers wordt ingehouden. Dat is een inhouding op de [loonstrook](/payroll/payslips/).

Manager verwerkt beide richtingen.

| Richting | Wie houdt in | Instelling |
|---|---|---|
| Te ontvangen | Je klanten houden in op wat ze jou betalen | `Withholding tax receivable` |
| Te betalen | Jij houdt in op wat je leveranciers betaalt | `Withholding tax payable` |

## Inschakelen

Ga naar `Settings` → `Withholding tax` en vink één of beide aan. Elk voegt zijn balansrekening toe, en een selectievakje `Withholding tax` op facturen.

Bronbelasting wordt alleen op facturen vastgelegd. Een ontvangst of betaling heeft dit selectievakje niet. Een verkoop met bronbelasting moet je dus als verkoopfactuur invoeren, ook als die direct wordt betaald.

## Als klanten bij jou inhouden

### Op de factuur

Vink op een verkoopfactuur `Withholding tax` aan en vul een `Rate` in procenten in, of een `Amount`.

Een `Rate` wordt toegepast op het factuurtotaal, inclusief eventuele omzetbelasting, btw of GST. Geldt voor jou een andere regel, bijvoorbeeld een percentage van het bedrag exclusief btw, of verschillende percentages voor verschillende regels, reken het bedrag dan zelf uit en vul het in als `Amount`.

Het factuurtotaal verandert niet. Het ingehouden deel gaat af van wat de klant je verschuldigd is en wordt overgebracht naar een apart saldo, dat ook per klant wordt bijgehouden: `Withholding tax receivable`.

::: example
Factuur van 1,000. De klant moet 10% inhouden.

| Rekening | Debet | Credit |
|---|--:|--:|
| Debiteuren (klant) | 900.00 | |
| Te Ontvangen Bronbelasting (klant) | 100.00 | |
| Verkopen | | 1,000.00 |

De klant betaalt je 900 en de factuur is volledig betaald.
:::

Het tabblad `Customers` heeft een kolom `Withholding tax receivable`, die toont wat elke klant heeft ingehouden en waarvoor je nog geen verklaring hebt ontvangen.

Een [creditnota](/sales/credit-notes/) heeft hetzelfde selectievakje `Withholding tax`. Gebruik het wanneer je een factuur crediteert waarop belasting is ingehouden, zodat ook het ingehouden bedrag wordt verlaagd.

### Als de verklaring binnenkomt

De klant geeft je een verklaring waaruit blijkt dat de 100 aan de belastingdienst is betaald.

De snelste manier is via het tabblad `Customers`: klik op het bedrag van de klant in de kolom `Withholding tax receivable` en daarna op `New Receipt`. De klant is al ingevuld. Vul de `Date`, het `Amount` en een `Description` in, zoals het nummer van de verklaring.

Of schakel het tabblad `Withholding Tax Receipts` in met `Customize` en klik op `New Withholding Tax Receipt`. Het tabblad toont alle verklaringen die je hebt vastgelegd.

| Rekening | Debet | Credit |
|---|--:|--:|
| Bronbelasting | 100.00 | |
| Te Ontvangen Bronbelasting (klant) | | 100.00 |

`Withholding tax` is een actiefpost: belasting die al namens jou is betaald en die je met je eigen belastingaanslag kunt verrekenen. De rekening verschijnt zodra je je eerste ontvangst van bronbelasting hebt vastgelegd.

### Als je het tegoed in je belastingaangifte gebruikt

Het tegoed verreken je in de belastingaangifte, niet in Manager. Boek daarna het verrekende bedrag weg met een [memoriaalboeking](/accountants/journal-entries/) die `Withholding tax` crediteert. Wat je debiteert, hangt ervan af wiens belasting ermee is betaald:

| De belasting is | Debiteer |
|---|---|
| Een belasting van het bedrijf, zoals vennootschapsbelasting | De rekening voor belastingkosten of belastingschuld die erdoor lager wordt |
| De persoonlijke inkomstenbelasting van de eigenaar, zoals bij een eenmanszaak of personenvennootschap | De kapitaalrekening van de eigenaar, als privéopname |

| Rekening | Debet | Credit |
|---|--:|--:|
| Kosten vennootschapsbelasting | 100.00 | |
| Bronbelasting | | 100.00 |

Je accountant vertelt je welke van de twee van toepassing is.

## Als jij bij leveranciers inhoudt

### Op de inkoopfactuur

Voer de inkoopfactuur in voor de volledige kosten, met de gebruikelijke rekeningen en btw-tarieven. Vink daarna `Withholding tax` aan en vul het percentage of het bedrag in. De inhouding is geen kostenpost van jou: de kosten blijven op het volledige bedrag staan, en alleen wat je de leverancier verschuldigd bent, wordt lager.

::: example
Een factuur van een leverancier van 2,000. Je moet 5% inhouden.

| Rekening | Debet | Credit |
|---|--:|--:|
| Advieskosten | 2,000.00 | |
| Crediteuren (leverancier) | | 1,900.00 |
| Te betalen bronbelasting (leverancier) | | 100.00 |

Je betaalt de leverancier 1,900.
:::

Het tabblad `Suppliers` heeft een kolom `Withholding tax payable`.

### Afdragen aan de belastingdienst

Klik op het tabblad `Suppliers` op het bedrag van de leverancier in de kolom `Withholding tax payable` en daarna op `New Payment`. De betaling opent met een regel voor `Withholding tax payable`, waarop de leverancier en het verschuldigde bedrag al zijn ingevuld. Kies de bankrekening en sla op.

Je kunt ook beginnen bij `Payments`: kies op de regel de rekening `Withholding tax payable` en daarna de leverancier.

| Rekening | Debet | Credit |
|---|--:|--:|
| Te betalen bronbelasting (leverancier) | 100.00 | |
| Liquide Middelen | | 100.00 |

Dit verandert niet wat je de leverancier verschuldigd bent. Betaal de leverancier de resterende 1,900 zoals gebruikelijk.

Als je leveranciers een verklaring moet geven, of ze in een aangifte moet opgeven, vind je op het scherm achter elk bedrag in de kolom `Withholding tax payable` alle bedragen die voor die leverancier zijn ingehouden en afgedragen.

## Wat je lokaal moet nagaan

De percentages, de betalingen die eronder vallen, of het percentage vóór of na omzetbelasting geldt en hoe verklaringen eruitzien, hangt allemaal af van je land. Vraag het je accountant of de belastingdienst, en vul een `Amount` in plaats van een `Rate` in als de berekening geen eenvoudig percentage van de factuur is.
