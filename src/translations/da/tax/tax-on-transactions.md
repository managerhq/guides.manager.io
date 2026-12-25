---
title: "Moms på transaktioner"
description: "Sæt en momskode på en linje, beløb inklusive og eksklusive moms, og hvor afkrydsningsfeltet er forskelligt fra dokument til dokument."
sourceHash: "faf4d62d41a2"
---
Når du har mindst én [momskode](/tax/tax-codes/), vises kolonnen `Tax Code` på linjerne i dine transaktioner. Vælg en kode på en linje, så beregner Manager momsen for den linje.

## Inklusive eller eksklusive

En pris kan være angivet **før** moms (»100 plus moms«) eller **inklusive** moms (»110 inklusive moms«). Du fortæller Manager, hvilken slags tal du indtaster.

<div data-widget="tax"></div>

Beregningen for et beløb på 110 med 10 %:

| Du indtaster | Betydning | Moms | Netto | Total |
|---|---|--:|--:|--:|
| 110, eksklusive moms | 110 før moms | 110 × 10 % = 11.00 | 110.00 | 121.00 |
| 110, inklusive moms | 110 inklusive moms | 110 ÷ 110 × 10 = 10.00 | 100.00 | 110.00 |

Momsen beregnes og afrundes på hver linje.

## Afkrydsningsfeltet er forskelligt på forskellige dokumenter

Her er der mange, der går galt i byen.

| Dokument | Beløbene behandles som | Sæt flueben her for at ændre det |
|---|---|---|
| Salgstilbud, salgsordrer og salgsfakturaer; kreditnotaer | **Eksklusive** moms | `Amounts are tax inclusive` |
| Indkøbstilbud, indkøbsordrer og købsfakturaer; debetnotaer (i Manager: »Bogføring - notater«) | **Eksklusive** moms | `Amounts are tax inclusive` |
| Udgiftsbilag | **Eksklusive** moms | `Amounts are tax inclusive` |
| Indbetalinger (i Manager: »Kvitteringer«) og betalinger | **Inklusive** moms | `Amounts are tax exclusive` |
| Posteringer | **Inklusive** moms, altid | – |

Begrundelsen: en faktura bygges som regel op af priser før moms. En indbetaling eller betaling tager udgangspunkt i det beløb, der faktisk er bevæget i banken, og det er inklusive moms.

Hvis du altid arbejder på den ene måde, kan du indstille afkrydsningsfeltet i `Form Defaults` for den pågældende fane.

::: warning Varepriser omregnes ikke
En salgspris eller købspris, der er gemt på en lagervare eller en ikke lagerført vare, udfyldes, som den er. Den genberegnes ikke, når du sætter eller fjerner fluebenet. Beslut, om dine varepriser er inklusive moms, og indstil afkrydsningsfeltet, så det passer.
:::

## Hvad der bogføres

Nettobeløbet går til kontoen på linjen. Momsen går til momskodens konto, normalt `Tax payable`.

Et salg på 100 plus 10 % moms:

| Konto | Debet | Kredit |
|---|--:|--:|
| Tilgodehavender | 110.00 | |
| Salg | | 100.00 |
| Skyldig moms | | 10.00 |

Et køb på 100 plus 10 % moms:

| Konto | Debet | Kredit |
|---|--:|--:|
| Reparationer | 100.00 | |
| Skyldig moms | 10.00 | |
| Skyldige poster (kreditorer) | | 110.00 |

Efter begge dele står `Tax payable` i nul: du har opkrævet 10 og betalt 10.

## Linjer, hvor du ikke skal bruge en momskode

- **Betaling af en faktura.** En indbetalings- eller betalingslinje til `Accounts receivable` eller `Accounts payable` har ingen momskode. Momsen blev håndteret på fakturaen.
- **Penge, der hverken er salg eller køb:** overførsler, lån, ejerens penge, lønninger.
- **Betaling til skattemyndighederne.** Det er en betaling til `Tax payable` uden momskode.
- **Køb, hvor du ikke kan fradrage momsen.** Indtast hele beløbet uden momskode, så momsen bliver en del af omkostningen.

## Delvist private udgifter

Når en del af et køb er til ejerens private brug, kan momsen af den del som regel ikke fradrages. Del købet op i to linjer: virksomhedens andel med momskoden, og den private andel, inklusive dens moms, uden momskode og bogført på ejeren.

::: example Brændstof for 110 inklusive 10 % moms, hvoraf halvdelen er privat
Indtastet på en betaling, hvor beløbene er inklusive moms:

| Linje | Konto | Beløb | Momskode |
|---|---|--:|---|
| Virksomhedens andel | Udgifter til køretøjer | 55.00 | GST 10% |
| Privat andel | Ejerens kapitalkonto, som hævninger | 55.00 | Ingen |

| Konto | Debet | Kredit |
|---|--:|--:|
| Udgifter til køretøjer | 50.00 | |
| Skyldig moms | 5.00 | |
| Kapital konti (ejer) | 55.00 | |
| Kontanter og lignende | | 110.00 |

Kun 5 af de 10 i moms fradrages, og momsrapporterne viser et køb på 50.
:::

Den samme opdeling virker på en købsfaktura eller et udgiftsbilag. Spørg din revisor, hvor stor en andel der er tilladt.

## Moms på posteringer

Hvis en linje i en postering skal med i momsrapporterne, skal du give den en momskode. Beløbet behandles som inklusive moms, og Manager udskiller momsen. Brug `For tax purposes, this is` til at angive, om linjen tæller som et salg eller et køb.

## Blandede satser på ét dokument

Hver linje har sin egen momskode, så én faktura kan blande linjer med standardsats, reduceret sats og nulsats.

## Momskolonnen på udskrevne dokumenter

Sæt flueben i `Show tax amount column` på et dokument for at udskrive momsen for hver linje. Summerne for hver momskode udskrives nederst.

## Moms efter kontantprincippet

Hvis du indberetter momsen, når du får betaling, og ikke når du fakturerer, indtaster du stadig alt på samme måde. Vælg `Cash basis` som `Accounting method` i momsrapporterne. Se [Momsrapporter](/tax/tax-reports/).
