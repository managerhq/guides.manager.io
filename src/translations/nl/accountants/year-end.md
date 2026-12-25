---
title: "Jaareinde en niet uitgekeerde winst"
description: "Manager kent geen afsluitboeking. Hoe de niet uitgekeerde winst werkt, wat je aan het einde van een boekjaar doet, en een controlelijst."
navTitle: "Jaareinde"
sourceHash: "44fa56712d7b"
---
In veel boekhoudsystemen “sluit je het jaar af”: een procedure brengt de winst van het jaar over naar de niet uitgekeerde winst en zet de opbrengsten- en kostenrekeningen terug op nul. Manager heeft zo'n procedure niet, omdat het die niet nodig heeft.

## Hoe het werkt

Elk bedrag dat op een opbrengsten- of kostenrekening wordt geboekt, telt op hetzelfde moment ook mee in `Retained earnings` op de balans.

Dus:

- **De balans bevat altijd de winst tot dan toe.** Op elke datum is `Retained earnings` alle winst en verlies die ooit tot en met die datum zijn vastgelegd, plus alles wat rechtstreeks op `Retained earnings` is geboekt.
- **De winst- en verliesrekening telt gewoon een datumbereik op.** Voor 1 januari tot en met 31 december toont ze dat jaar. Een nieuw jaar begint op nul omdat je om andere datums vraagt.

::: owner
Denk aan een auto. De kilometerteller toont elke kilometer die ooit is gereden: dat is de niet uitgekeerde winst. De dagteller toont de kilometers sinds je voor het laatst opnieuw bent gaan tellen: dat is de winst- en verliesrekening. Een nieuw jaar beginnen is op de knop van de dagteller drukken. Met de kilometerteller gebeurt niets.
:::

Op het tabblad `Summary` zit `Net profit (loss)` aan de rechterkant al in `Retained earnings` aan de linkerkant.

## Wat “overgaan naar een nieuw jaar” in Manager betekent

Eén ding: de datums wijzigen waarnaar je kijkt.

1. Klik op het tabblad `Summary` op `Edit`.
2. Vink `Show balances for specified period` aan.
3. Zet `From` op de eerste dag van het nieuwe boekjaar.
4. Klik op `Update`.

Voor rapporten maak je een nieuw rapport aan, of je dupliceert dat van vorig jaar en wijzigt de datums.

## De winst van het jaar apart zien van eerdere jaren

De balans toont één bedrag voor `Retained earnings`. Om te zien hoe het is opgebouwd, gebruik je `Reports` → `Statement of Changes in Equity`. Voor de niet uitgekeerde winst toont dat rapport het saldo aan het begin van de periode, de winst of het verlies over de periode, overige mutaties en het saldo aan het einde.

## Winst overbrengen naar de eigenaren

Wat er met de winst gebeurt, hangt af van het soort onderneming. Niets hiervan gaat automatisch.

| Onderneming | Wat er meestal gebeurt | Hoe |
|---|---|---|
| Eenmanszaak | De winst is van de eigenaar. Velen laten haar op `Retained earnings` staan; sommigen brengen haar over naar de kapitaalrekening van de eigenaar | Memoriaalboeking: debiteer `Retained earnings`, crediteer `Capital Accounts` → eigenaar |
| Personenvennootschap | De winst wordt volgens de overeenkomst over de vennoten verdeeld | Memoriaalboeking: debiteer `Retained earnings`, crediteer de kapitaalrekening van elke vennoot |
| Kapitaalvennootschap | De winst blijft op `Retained earnings` staan totdat er dividend wordt vastgesteld | Memoriaalboeking: debiteer `Retained earnings`, crediteer een rekening “Te betalen dividend” |

Uitgewerkte voorbeelden staan in [Memoriaalboekingen](/accountants/journal-entries/).

## Een eenvoudigere opzet voor eenmanszaken

Als je de enige eigenaar bent, is alle winst van jou, en alles wat op `Retained earnings` staat ook. Je kunt dan helemaal zonder kapitaalrekeningen en overboekingen aan het jaareinde.

1. Ga naar `Settings` → `Chart of Accounts`, klik op `Edit` naast `Retained earnings` en geef de rekening een andere naam, bijvoorbeeld “Ondernemingsvermogen”.
2. Wanneer je geld in het bedrijf stopt, boek je de ontvangst op die rekening. Wanneer je geld opneemt, boek je de betaling erop.
3. Geef die regels een vaste omschrijving, zoals “Privéopnamen” en “Privéstortingen”.

De balans heeft dan één regel voor het eigen vermogen. Om te zien hoeveel je dit jaar hebt opgenomen, maak je een `Statement of Changes in Equity` voor het jaar aan: mutaties op de rekening worden per omschrijving opgeteld, zodat alle regels met de omschrijving “Privéopnamen” als één bedrag naast de winst van het jaar staan.

Dit past alleen bij een bedrijf met één eigenaar. Bij vennoten of aandeelhouders moet je het aandeel van elke persoon kennen, en daar zijn [kapitaalrekeningen](/assets/capital-accounts/) voor.

## Controlelijst voor het jaareinde

| Stap | Handleiding |
|---|---|
| Stem elke bankrekening af met het afschrift per de datum van het jaareinde | [Bankafstemming](/banking/reconciliation/) |
| Maak `Suspense` leeg en werk de niet-gecategoriseerde banktransacties weg | [De Tussenrekening](/accountants/suspense/) |
| Loop `Aged Receivables` na. Boek vorderingen af die niet meer worden betaald | [Klanten](/sales/customers/) |
| Loop `Aged Payables` na. Controleer of er nog facturen van leveranciers moeten worden ingevoerd | [Leveranciers](/purchases/suppliers/) |
| Tel de voorraad. Boek tekorten af. Voer `Inventory Cost Correction` uit | [Kostprijs van de voorraad](/inventory/costing/) |
| Voer de afschrijvingen over het jaar in | [Vaste activa en afschrijving](/assets/fixed-assets/) |
| Voer de nog te betalen en vooruitbetaalde kosten in | [Memoriaalboekingen](/accountants/journal-entries/) |
| Voer de wisselkoersen per de datum van het jaareinde in, als je vreemde valuta hebt | [Valuta instellen](/currencies/setup/) |
| Controleer `Tax payable` aan de hand van je btw-aangiften | [Btw-rapporten](/tax/tax-reports/) |
| Stel de winst- en verliesrekening, de balans en de proefbalans op | [Financiële overzichten](/reports/financial-statements/) |
| Maak een back-up en bewaar die | [Back-up maken en terugzetten](/admin/backup/) |
| Zet de blokkeerdatum op de datum van het jaareinde | [Blokkeerdatum](/accountants/lock-date/) |
| Verschuif de periode van `Summary` naar het nieuwe jaar | Hierboven |
