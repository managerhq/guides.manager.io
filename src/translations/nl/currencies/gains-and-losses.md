---
title: "Valutawinsten en -verliezen"
description: "Waar het bedrag bij Valutawinsten (verliezen) vandaan komt, gerealiseerd tegenover ongerealiseerd, en hoe je het controleert."
sourceHash: "4ab156596423"
---
Als je saldi in vreemde valuta hebt, staat er op je winst- en verliesrekening een regel `Foreign exchange gains (losses)`. Je boekt er nooit zelf op. Deze pagina legt uit hoe Manager aan dat bedrag komt.

## De berekening

Elke keer dat een rapport voor een datum wordt gemaakt, doet Manager het volgende voor elke bankrekening, klant, leverancier, werknemer en bijzondere rekening in vreemde valuta:

1. Het telt het saldo in de **vreemde valuta** op tot en met de rapportdatum.
2. Het telt op waarvoor dat saldo in de **basisvaluta** is vastgelegd, met de koers waartegen elke transactie is ingevoerd.
3. Het rekent het saldo in vreemde valuta om tegen de **slotkoers**: de laatste wisselkoers op of vóór de rapportdatum.
4. Het verschil tussen 3 en 2 is de winst of het verlies.

De balans toont het saldo tegen de waarde volgens de slotkoers. De winst of het verlies komt op `Foreign exchange gains (losses)`.

Voor een periode toont de winst- en verliesrekening de **verandering** van dat bedrag tussen de dag vóór het begin van de periode en de dag waarop ze eindigt.

::: example
Op een bankrekening in euro's staat 5,000 EUR. De euro's kwamen binnen toen de koers 1.08 was, dus ze staan voor 5,400 USD in de boeken.

| Rapportdatum | Slotkoers | Waarde op de balans | Winst (verlies) tot nu toe |
|---|--:|--:|--:|
| 31 maart | 1.10 | 5,500 | 100 |
| 30 april | 1.07 | 5,350 | (50) |

De winst- en verliesrekening over april toont een verlies van 150: de beweging van +100 naar −50.
:::

## Gerealiseerd en ongerealiseerd

| | Betekenis |
|---|---|
| **Ongerealiseerd** | Het saldo staat nog open. De winst bestaat op papier en verandert met de volgende koers |
| **Gerealiseerd** | Het saldo is vereffend of omgewisseld. De winst is definitief |

De winst- en verliesrekening maakt **geen** onderscheid tussen de twee. `Foreign exchange gains (losses)` is het totaal.

Het gerealiseerde deel zie je via `Reports` → `Realized Currency Gains and Losses`. Dat rapport toont de vereffeningen met hun `Acquisition cost`, `Settlement amount` en `Realized Gain`. Het ongerealiseerde deel is het bedrag op de winst- en verliesrekening min het totaal van dit rapport.

::: accountant
Het rapport met gerealiseerde resultaten voegt alle saldi **per valuta** samen, niet per rekening, en waardeert elke afname van die pool tegen de gemiddelde koers van de pool. Een overboeking tussen twee rekeningen in dezelfde vreemde valuta is daarom geen realisatie. Schrijven je belastingregels een andere methode voor, zoals first in, first out per factuur, bereken die dan buiten Manager.
:::

## De koers die het meest telt: de slotkoers

De balanswaarde van elk saldo in vreemde valuta hangt af van de laatste wisselkoers op of vóór de rapportdatum. Als je laatste eurokoers van januari is en je een balans per juni maakt, worden euro's gewaardeerd tegen de koers van januari.

Voer de koers voor de einddatum van de periode in voordat je rapporten per einde periode maakt. Zie [Valuta instellen](/currencies/setup/).

Is er helemaal geen koers, dan valt Manager terug op de startwisselkoers, en als die er ook niet is, op 1.

## Waarom het bedrag verandert terwijl ik niets wijzig

Omdat het elke keer opnieuw wordt berekend. Als je een nieuwe wisselkoers toevoegt, verandert de slotkoers voor elk rapport met een datum op of na die koers. Dat is de bedoeling: zo blijven saldi tegen de actuele waarde staan.

Rapporten over een voorbije periode veranderen niet, tenzij je een koers toevoegt of bewerkt met een datum in of vóór die periode, of transacties in die periode bewerkt. Gebruik de [blokkeerdatum](/accountants/lock-date/) om dat te voorkomen.

## Een saldo controleren

1. Klik op `Summary` op de controlerekening, bijvoorbeeld `Accounts receivable`.
2. Klik op het saldo van de buitenlandse klant.
3. De transactielijst toont elk bedrag in de valuta van de klant en in de basisvaluta, en de herwaardering als een eigen regel.

Een saldo van nul in vreemde valuta met een saldo in basisvaluta dat niet nul is, is normaal: dat bedrag in basisvaluta is de gerealiseerde winst of het gerealiseerde verlies op de vereffende transacties.

## Veelvoorkomende problemen

| Symptoom | Waarschijnlijke oorzaak |
|---|---|
| Een enorme winst of een enorm verlies | Geen wisselkoers voor de valuta (dus is 1 gebruikt), een koers die omgekeerd is ingevoerd, of een document dat met een verkeerde koers is opgeslagen |
| Een volledig betaalde factuur toont nog een klein saldo | De ontvangst had geen valutabedrag, dus is de koers uit de tabel gebruikt. Bewerk de ontvangst en vul het bedrag in vreemde valuta in |
| Het saldo van een bankrekening in vreemde valuta in Manager wijkt af van dat van de bank | Vergelijk in de **vreemde** valuta. De waarde in basisvaluta komt nooit overeen met iets wat de bank toont |
| Er verschijnen winsten op een rekening waarvan je denkt dat ze in basisvaluta is | Het veld `Currency` is ingevuld. Controleer het record |

## Boek ik ooit zelf een herwaardering?

Nee. En boek er ook geen “voor de zekerheid”: Manager zou nog steeds zijn eigen herwaardering toepassen en de winst zou dubbel worden geteld.
