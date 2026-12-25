---
title: "Immateriële vaste activa en afschrijving"
navTitle: "Immateriële vaste activa"
description: "Software, licenties, octrooien en goodwill. Hetzelfde idee als bij vaste activa, voor dingen die je niet kunt aanraken."
sourceHash: "d767ff305c8a"
---
Een immaterieel vast activum is iets van waarde dat geen fysieke vorm heeft en langer dan een jaar meegaat: gekochte software, een licentie, een octrooi, een handelsmerk, een franchisevergoeding, goodwill uit de overname van een bedrijf.

Net als bij een vast activum wordt de aanschafprijs gespreid over de gebruiksduur. Bij immateriële activa heet dat spreiden ook wel **amortisatie** in plaats van afschrijving. Verder werkt alles op dezelfde manier.

| Vaste activa | Immateriële vaste activa |
|---|---|
| Tabblad `Fixed Assets` | Tabblad `Intangible Assets` |
| Tabblad `Depreciation Entries` | Tabblad `Amortization Entries` |
| `Fixed assets, at cost` | `Intangible assets, at cost` |
| `Fixed assets, accumulated depreciation` | `Intangible assets, accumulated amortization` |
| `Fixed assets - depreciation` | `Intangible assets - amortization` |
| `Fixed assets - loss on disposal` | `Intangible assets - loss on disposal` |
| `Depreciation rate` | `Amortization rate` |
| `Depreciation Calculation Worksheet` | `Amortization Calculation Worksheet` |
| `Fixed Asset Summary` | `Intangible Asset Summary` |

## De stappen

1. Schakel `Intangible Assets` en `Amortization Entries` in via `Customize`.
2. Maak het activum aan: `New Intangible Asset`, met een `Item name` en een `Amortization rate`.
3. Boek de aankoop met een betaling of inkoopfactuur. Kies op de regel `Intangible assets, at cost` en daarna het activum.
4. Boek aan het einde van elke periode de afschrijving met `New Amortization Entry`, of laat `Reports` → `Amortization Calculation Worksheet` haar berekenen en klik op het rapport op `New Amortization Entry`.
5. Als het activum is verkocht of geen waarde meer heeft, bewerk je het, vink je `Disposed intangible asset` aan en vul je de datum in. Heb je het verkocht, boek dan eerst de ontvangst op `Intangible assets, at cost` → het activum, precies zoals bij een vast activum.

Lees voor de details van elke stap [Vaste activa en afschrijving](/assets/fixed-assets/) en vervang de namen aan de hand van de tabel hierboven.

Als je het activum al bezat voordat je met Manager begon, vul dan de aanschafprijs en de afschrijving tot dat moment in onder `Settings` → `Starting Balances` → `Intangible Assets`.

::: note Een activum dat niet uit een aankoop voortkomt
Niet elk immaterieel activum wordt in één transactie gekocht. Een deel van de prijs van een bedrijf dat je overneemt, kan goodwill of een klantenbestand zijn. Ontwikkelingskosten die je eerst als kosten hebt geboekt, moeten later misschien als activum op de balans komen, bijvoorbeeld als octrooi. In die gevallen verplaatst een [memoriaalboeking](/accountants/journal-entries/) het bedrag: debiteer `Intangible assets, at cost` → het activum, crediteer de rekening waarop de kosten nu staan. Je verslaggevingsregels bepalen wanneer dit is toegestaan.
:::

## Wat eronder valt

| Meestal een immaterieel activum | Meestal kosten |
|---|---|
| Software die je in één keer koopt met een meerjarige licentie | Maandelijkse softwareabonnementen |
| Een octrooi of handelsmerk waarvoor je hebt betaald om het te verwerven | Verlengingskosten |
| Een franchise- of licentievergoeding voor meerdere jaren | Jaarlijkse licentiekosten |
| Goodwill die je betaalt bij de overname van een bedrijf | Reclame, opleiding |

De boekhoud- en belastingregels voor immateriële activa verschillen per land. Vraag je accountant welke van je kosten in aanmerking komen.
