---
title: "Bijzondere rekeningen"
description: "Een flexibele plek voor leningen, waarborgsommen, inhoudingen en al het andere waarvoor je veel aparte saldi nodig hebt."
sourceHash: "d98f10bb54f2"
---
Soms heb je veel rekeningen van dezelfde soort nodig, elk met een eigen saldo, die geen klanten, leveranciers, werknemers of bankrekeningen zijn. Als je voor elk daarvan een aparte rekening in het rekeningschema zou aanmaken, wordt je balans onoverzichtelijk. Bijzondere rekeningen lossen dat op.

Een bijzondere rekening werkt als een klant of leverancier: ze heeft een eigen saldo, en alle bijzondere rekeningen van één soort tellen op tot één regel op de balans.

## Waarvoor ze geschikt zijn

| Gebruik | Elke bijzondere rekening is | Controlerekening onder |
|---|---|---|
| Leningen die je hebt opgenomen | Eén lening | Vreemd vermogen |
| Leningen die je hebt verstrekt | Eén lener | Activa |
| Waarborgsommen die je van klanten of huurders onder je hebt | Eén klant of huurder | Vreemd vermogen |
| Waarborgsommen die je hebt betaald | Eén verhuurder of leverancier | Activa |
| Inhoudingen op contracten | Eén contract | Activa of vreemd vermogen |
| Geld dat je voor cliënten beheert | Eén cliënt | Vreemd vermogen |
| Rekeningen-courant van bestuurders of aandeelhouders | Eén persoon | Vreemd vermogen of activa |
| Cadeaubonnen en winkeltegoed | Eén bon of klant | Vreemd vermogen |

Bijzondere rekeningen zijn uitsluitend balansrekeningen. Je kunt ze niet gebruiken voor opbrengsten of kosten.

## Instellen

1. Schakel `Special Accounts` in via `Customize`.
2. Bepaal waar ze op de balans thuishoren. Standaard telt elke bijzondere rekening mee in één regel met de naam `Special Accounts` onder de activa. Voor vreemd vermogen, of om verschillende soorten te scheiden, maak je eigen controlerekeningen aan: `Settings` → `Control Accounts`, bij bijzondere rekeningen, `New Control Account`, met een naam zoals “Opgenomen leningen” en de juiste balansgroep. Zie [Controlerekeningen](/accountants/control-accounts/).
3. Klik op `New Special Account`.

| Veld | Wat je invult |
|---|---|
| `Name` | Bijvoorbeeld “Lening apparatuur, First Bank” |
| `Code` | Optioneel |
| `Currency` | Als het saldo in een vreemde valuta wordt bijgehouden |
| `Tax Code` | Een standaard-btw-tarief voor transacties op de rekening, als dat er is |
| `Division` | Als je divisies gebruikt |
| `Control account` | De controlerekening waarin ze meetelt |

## Gebruiken

Kies op een regel van een ontvangst, betaling, factuur of memoriaalboeking de controlerekening (bijvoorbeeld “Opgenomen leningen”) en daarna de bijzondere rekening.

::: example Een lening
1. Controlerekening “Opgenomen leningen” onder vreemd vermogen. Daarin de bijzondere rekening “Lening apparatuur, First Bank”.
2. De lening komt binnen: ontvangst van 30,000 op “Opgenomen leningen” → “Lening apparatuur, First Bank”.
3. Elke maand los je 900 af, waarvan 200 rente is: betaling met twee regels, 700 op de bijzondere rekening en 200 op een rekening “Rentelasten”.

Het tabblad `Special Accounts` toont het saldo dat nog openstaat.
:::

::: example De waarborgsom van een klant
1. Controlerekening “Ontvangen waarborgsommen klanten” onder vreemd vermogen. Eén bijzondere rekening per klant.
2. Waarborgsom ontvangen: ontvangst op de bijzondere rekening.
3. Waarborgsom terugbetaald: betaling op de bijzondere rekening.
:::

::: example Derdengelden
Een vastgoedbeheerder int de huur voor de eigenaren van de gebouwen die ze beheert. Ze maakt een controlerekening “Derdengelden” aan onder vreemd vermogen en één bijzondere rekening voor elk pand. Ontvangen huur gaat naar de bijzondere rekening van het pand. Geld dat wordt doorbetaald aan de eigenaar, of aan het pand wordt uitgegeven, gaat eraf. De balans toont één regel, hoeveel panden ze ook beheert, en het tabblad `Special Accounts` toont wat er voor elk pand wordt aangehouden.
:::

::: example Winkeltegoed
1. Controlerekening “Winkeltegoed” onder vreemd vermogen. Eén bijzondere rekening voor elke cadeaubon of klant.
2. Er wordt een cadeaubon verkocht voor 400: ontvangst op de bijzondere rekening.
3. De klant koopt iets voor 500 en gebruikt de bon: een ontvangst met twee regels, 500 op je omzetrekening en −400 op de bijzondere rekening. De klant betaalt de resterende 100.

De bijzondere rekening staat weer op nul, dus hetzelfde tegoed kan niet twee keer worden gebruikt. Je kunt het saldo van een klant opzoeken op het tabblad `Special Accounts`, ook als de klant de bon vergeet.
:::

Als een bijzondere rekening is afgehandeld, zoals een lening die is afgelost, bewerk je haar en vink je `Inactive` aan. Ze kan niet worden verwijderd zolang er transacties naar verwijzen.

## Bijzondere rekening of iets anders?

| Je hebt nodig | Gebruik |
|---|---|
| Een of twee leningen | Een gewone schuldenrekening in het rekeningschema is genoeg |
| Veel saldi van dezelfde soort | Bijzondere rekeningen |
| Een saldo per eigenaar | [Kapitaalrekeningen](/assets/capital-accounts/) |
| Een saldo per klant voor goederen en diensten | [Klanten](/sales/customers/) |
| Een vooruitbetaling van een klant op een factuur | De eigen rekening van de klant: zie [Betaald krijgen](/sales/getting-paid/) |
