---
title: "Onkostendeclaraties"
description: "Leg zakelijke kosten vast die iemand uit eigen zak heeft betaald, en betaal ze terug."
sourceHash: "c3de8b983313"
---
Een werknemer koopt printerpapier met een eigen betaalpas. De eigenaar betaalt een zakenlunch contant uit eigen portemonnee. Het bedrijf heeft niet betaald, dus er valt geen betaling te boeken. Maar er zijn wel kosten gemaakt, en het bedrijf is die persoon nu geld verschuldigd.

Een onkostendeclaratie legt beide vast.

Gebruik een onkostendeclaratie ook voor zakelijke kosten die met een privécreditcard zijn betaald. Maak van de privékaart geen bankrekening in Manager.

Onkostendeclaraties zijn ook geschikt voor vergoedingen: een bedrag per kilometer voor het gebruik van een privéauto, of een dagvergoeding voor maaltijden. Er is geen winkel betaald, maar het bedrijf heeft wel kosten en is de persoon geld verschuldigd. Omschrijf de vergoeding bij `Payee` of `Description`, bijvoorbeeld “Kilometervergoeding”, en vul op de regel het aantal en het tarief in.

Schakel `Expense Claims` in via `Customize`.

## Wie de betaler kan zijn

| Betaler | Aangemaakt bij | Het bedrijf is het geld dan verschuldigd via |
|---|---|---|
| Een werknemer | Tabblad `Employees` | `Employee clearing account` |
| Een eigenaar | Tabblad `Capital Accounts` | De kapitaalrekening van de eigenaar |
| Iemand anders | `Settings` → `Expense Claim Payers` | `Expense claims` |

Dezelfde persoon kan op meer dan één van deze plaatsen zijn aangemaakt. Een vennoot kan bijvoorbeeld ook als declaratiebetaler worden toegevoegd, om alledaagse declaraties buiten de kapitaalrekening te houden. Die persoon staat dan twee keer in de lijst `Paid by`. Geef de twee daarom namen die je uit elkaar kunt houden.

## Een declaratie invoeren

Open `Expense Claims` en klik op `New Expense Claim`.

| Veld | Wat je invult |
|---|---|
| `Date` | De datum op de bon |
| `Reference` | Optioneel |
| `Paid by` | De persoon die heeft betaald |
| `Payee` | De winkel of leverancier die het geld heeft gekregen |
| `Description` | Optioneel |
| Regels | `Account` (de kostenrekening), `Description`, `Qty`, `Unit price`, `Tax Code` |
| `Amounts are tax inclusive` | Vink aan als de bedragen op de bon inclusief btw zijn, wat meestal zo is |

Voeg na het opslaan een foto van de bon toe als bijlage.

Als de kosten worden doorberekend aan een klant, kies dan `Billable expenses` als rekening en daarna de klant. Zie [Factureerbare tijd en kosten](/sales/billable-time/).

## Wat de declaratie doet

Een declaratie van een werknemer voor 66.00 aan kantoorartikelen, inclusief 10% btw:

| Rekening | Debet | Credit |
|---|--:|--:|
| Kantoorartikelen | 60.00 | |
| Af te dragen BTW | 6.00 | |
| Werknemer rekening (de werknemer) | | 66.00 |

## De persoon terugbetalen

Boek een betaling op dezelfde rekening als waarop de declaratie is gecrediteerd:

| De betaler was | Betalingsregel |
|---|---|
| Een werknemer | `Employee clearing account` → de werknemer. Of tel het bedrag op bij de volgende loonbetaling: de declaratie zit al in het saldo van de werknemer |
| Een eigenaar | Vaak niets. De declaratie heeft verhoogd wat het bedrijf de eigenaar verschuldigd is, net als een storting. Betaal je het bedrag toch uit: `Capital Accounts` → de eigenaar |
| Een declaratiebetaler | `Expense claims` → de betaler |

Een bestuurder of eigenaar van een eenmanszaak die als declaratiebetaler is aangemaakt, wil het geld misschien niet terug. Boek de declaratie dan weg met een [memoriaalboeking](/accountants/journal-entries/): debiteer `Expense claims` → de betaler, crediteer de rekening-courant van de bestuurder of de vermogensrekening van de eigenaar.

## Onkostendeclaratie of betaling?

| Wie heeft betaald | Gebruik |
|---|---|
| Het bedrijf, van de bankrekening, met de bedrijfskaart of uit de kassa | Een betaling |
| Een persoon, met eigen geld | Een onkostendeclaratie |
| Een leverancier, op rekening | Een inkoopfactuur |

`Reports` → `Expense Claims Summary` toont per declaratiebetaler de declaraties, de terugbetalingen en het nog verschuldigde saldo. Declaraties van werknemers staan er niet in: die zitten in het saldo van elke werknemer op het tabblad `Employees`. Declaraties van eigenaren ook niet: die zitten in hun kapitaalrekeningen. Wil je de declaraties van iedereen in één rapport zien, maak dan iedereen aan als declaratiebetaler.
