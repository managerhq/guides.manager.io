---
title: "Debet en credit"
description: "Wat de twee woorden betekenen, één regel die elk geval dekt, en een quiz om het te laten beklijven."
sourceHash: "a68ec4320b0d"
---
Debet en credit zijn de twee kanten van elke boeking. Mensen vinden ze verwarrend omdat de woorden in het dagelijks taalgebruik anders worden gebruikt (“we hebben het bedrag op uw rekening gecrediteerd” klinkt als goed nieuws). In de boekhouding hebben ze geen goede of slechte betekenis. Ze betekenen alleen **links** en **rechts**.

## De regel

Een boeking somt rekeningen op en zet bij elke rekening een bedrag aan de debetkant of aan de creditkant. Het totaal van de debetbedragen moet gelijk zijn aan het totaal van de creditbedragen.

Welke kant een rekening laat groeien, hangt af van de soort rekening:

| Soort rekening | Neemt toe met een | Neemt af met een |
|---|---|---|
| Activa | Debetboeking | Creditboeking |
| Kosten | Debetboeking | Creditboeking |
| Vreemd vermogen | Creditboeking | Debetboeking |
| Eigen vermogen | Creditboeking | Debetboeking |
| Opbrengsten | Creditboeking | Debetboeking |

Zo kun je het onthouden: **activa en kosten zijn waar het geld naartoe is gegaan, dus die staan aan de debetkant. Vreemd vermogen, eigen vermogen en opbrengsten zijn waar het geld vandaan is gekomen, dus die staan aan de creditkant.**

<div data-widget="dc-rule"></div>

## Waar de regel vandaan komt

De tabel is niet willekeurig. Begin bij de balansvergelijking:

Activa = Vreemd vermogen + Eigen vermogen

Winst is van de eigenaren. Zolang de winst nog niet bij het eigen vermogen is geteld, komen opbrengsten er dus aan de rechterkant bij en gaan kosten er daar af:

Activa = Vreemd vermogen + Eigen vermogen + Opbrengsten − Kosten

Breng de kosten naar de andere kant:

**Activa + Kosten = Vreemd vermogen + Eigen vermogen + Opbrengsten**

De soorten rekeningen aan de linkerkant nemen toe met een debetboeking, en debet betekent “links”. De soorten aan de rechterkant nemen toe met een creditboeking, en credit betekent “rechts”. Omdat in elke boeking debet en credit gelijk zijn, blijven de twee kanten na elke transactie aan elkaar gelijk.

## Een boeking lezen

Dit is een verkoop van 1,200 op rekening, als boeking:

| Rekening | Debet | Credit |
|---|--:|--:|
| Debiteuren | 1,200.00 | |
| Verkopen | | 1,200.00 |

Lees het zo: “De klant is ons 1,200 meer schuldig (een actief is toegenomen, dus debet). We hebben 1,200 verdiend (de opbrengsten zijn toegenomen, dus credit).”

En de klant die betaalt:

| Rekening | Debet | Credit |
|---|--:|--:|
| Liquide Middelen | 1,200.00 | |
| Debiteuren | | 1,200.00 |

“Het banksaldo is toegenomen (een actief debiteren). De klant is ons niets meer schuldig (een actief crediteren om het te verlagen).”

## Waarom je bankafschrift andersom lijkt

Op je bankafschrift staat geld dat je stort als een creditbedrag. In je boekhouding staat het als een debetbedrag. Beide kloppen. Het afschrift is opgesteld vanuit de bank gezien: jouw storting is geld dat de bank jou schuldig is, een schuld voor de bank, en schulden nemen toe met een creditboeking. In jouw boekhouding is hetzelfde geld een actief.

## Oefenen

Tien alledaagse gebeurtenissen. Kies bij elke gebeurtenis de rekening die wordt gedebiteerd en de rekening die wordt gecrediteerd.

<div data-widget="dc-quiz"></div>

## Heb ik dit nodig om Manager te gebruiken?

Voor het dagelijkse werk niet. Als je een betaling voor huur vastlegt, weet Manager dat de bankrekening afneemt en de kosten toenemen. Jij kiest de rekening, en Manager bepaalt de kanten.

Op drie plekken heb je het wel nodig:

- **Memoriaalboekingen**, waarbij je de debet- en creditbedragen zelf typt. Zie [Memoriaalboekingen](/accountants/journal-entries/).
- **Beginsaldi** van sommige rekeningen, waarbij Manager vraagt of het saldo debet of credit is. Activa zijn debet. Vreemd vermogen en eigen vermogen zijn credit.
- **Het grootboek lezen.** Klik op het tabblad `Summary` op een willekeurig bedrag en Manager toont de transacties erachter, met de kolommen `Debit` en `Credit`.

::: tip Een snelle controle
Weet je niet zeker aan welke kant een bedrag hoort, vraag je dan af wat er met de bankrekening is gebeurd, want die is makkelijk: geld erbij is debet, geld eraf is credit. De andere rekening krijgt de tegenovergestelde kant.
:::
