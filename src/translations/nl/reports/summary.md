---
title: "Het tabblad Overzicht"
description: "Hoe je het eerste scherm van elk bedrijf leest, de periode instelt die het beslaat en het gebruikt om problemen op te sporen."
sourceHash: "8e867a6b164a"
---
`Summary` is het eerste tabblad van elk bedrijf. Het toont je twee belangrijkste financiële overzichten naast elkaar, altijd actueel:

| Links: `Balance Sheet` | Rechts: `Profit and Loss Statement` |
|---|---|
| Wat het bedrijf heeft en schuldig is | Wat het heeft verdiend en uitgegeven |
| `Assets`, `Liabilities`, `Equity` | Opbrengsten, kosten, `Net profit (loss)` |
| Een stand op een datum | Een totaal over een periode |

De rekeningen en hun volgorde komen uit je [rekeningschema](/accountants/chart-of-accounts/).

## Het scherm lezen

Begin met vijf getallen.

| Kijk naar | Het vertelt je |
|---|---|
| `Net profit (loss)` | Of het bedrijf in de periode winst of verlies heeft gemaakt |
| `Cash & cash equivalents` | Hoeveel geld je hebt |
| `Accounts receivable` | Hoeveel klanten je schuldig zijn |
| `Accounts payable` | Hoeveel je leveranciers schuldig bent |
| Totaal `Equity` | Wat er voor de eigenaren zou overblijven als alles werd verkocht en elke schuld werd betaald tegen boekwaarde |

Twee controles of de boekhouding op orde is:

- Activa = Vreemd vermogen + Eigen vermogen. In Manager klopt dit altijd.
- Er staat geen regel `Suspense`. Staat die er wel, dan is er iets niet af: zie [De Tussenrekening](/accountants/suspense/).

Zijn deze woorden nieuw voor je, lees dan [Boekhouden in tien minuten](/concepts/the-big-picture/).

## Elk getal is een link

Klik op een saldo om te zien waaruit het bestaat.

- `Accounts receivable` → de lijst met klanten met een saldo → de facturen en betalingen van één klant → het document.
- Een kostenrekening → elke transactie die erop is geboekt.
- `Retained earnings` → de boekingen op opbrengsten- en kostenrekeningen erachter.

De knop `Transactions` toont elke boeking in het bedrijf.

## De periode instellen

Een nieuw bedrijf toont alles wat ooit is ingevoerd. Voor het eerste jaar is dat prima. Daarna zou de winst-en-verlieskant alle jaren bij elkaar opgeteld tonen, dus stel je een periode in.

1. Klik op het tabblad `Summary` op `Edit`, naast de titel.
2. Vink `Show balances for specified period` aan.
3. Vul `From` in: de eerste dag van je lopende boekjaar.
4. Laat `To` op vandaag staan, of kies een datum. Met vandaag is het scherm altijd actueel en blijven transacties met een datum in de toekomst buiten beeld tot hun dag is aangebroken.
5. Klik op `Update`.

De balans wordt dan getoond per de datum bij `To`, en de winst- en verliesrekening beslaat de periode van `From` tot en met `To`.

Kom aan het begin van elk boekjaar terug en schuif de datum bij `From` op. Meer komt er in Manager niet kijken bij het beginnen van een nieuw jaar: zie [Jaareinde](/accountants/year-end/).

::: tip Overgestapt vanuit een ander systeem?
Heb je oude onbetaalde facturen ingevoerd met een datum vóór je begindatum, stel de periode dan meteen in. Anders zitten de opbrengsten van die oude facturen in de getoonde winst.
:::

## Andere opties in het formulier Bewerken

| Optie | Wat ze doet |
|---|---|
| `Show balances on cash basis` | Laat onbetaalde facturen weg, zodat opbrengsten en kosten tellen wanneer ze zijn betaald. Alleen voor de weergave. Zie [Winst is geen geld](/concepts/profit-vs-cash/) |
| `Show account codes` | Toont de code van elke rekening naast de naam |
| `Exclude zero balances` | Verbergt rekeningen waar niets op staat |
| `Groups to collapse` | Toont de gekozen groepen elk als één regel, voor een korter scherm |

## Niet uitgekeerde winst en nettowinst

`Retained earnings` aan de linkerkant bevat de `Net profit (loss)` van de rechterkant al. Winst is van de eigenaren, dus ze maakt deel uit van het eigen vermogen vanaf het moment dat ze is verdiend. Manager kent geen stap die haar bij de jaarafsluiting “overboekt”.

## Overzicht is geen rapport dat je verstuurt

Het is een werkscherm. Voor een overzicht om af te drukken, te mailen of aan een bank te geven gebruik je het tabblad `Reports`: zie [Financiële overzichten](/reports/financial-statements/).

## Cijfers verbergen

Twee kleine pictogrammen bovenaan het werkgebied helpen wanneer iemand over je schouder meekijkt of wanneer je je scherm deelt: het ene klapt de lijst met tabbladen in, het andere verbergt financiële cijfers.
