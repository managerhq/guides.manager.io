---
title: "Divisies en projecten"
description: "Twee manieren om de winst van een deel van het bedrijf te zien. Divisies voor blijvende onderdelen zoals vestigingen, projecten voor klussen met een begin en een einde."
sourceHash: "bb71ad9292a0"
---
Ook één boekhouding kan antwoord geven op “hoe doet de vestiging in Sydney het?” of “hebben we geld verdiend aan de verbouwing voor Smith?”. Manager heeft daar twee hulpmiddelen voor.

| | Divisies | Projecten |
|---|---|---|
| Voor | Blijvende onderdelen van het bedrijf: vestigingen, afdelingen, fondsen, productlijnen | Klussen met een begin en een einde: een bouwcontract, een evenement, een opdracht voor een cliënt |
| Houdt bij | Opbrengsten, kosten en ook activa en schulden | Alleen opbrengsten en kosten |
| Instellen via | `Settings` → `Divisions` | Het tabblad `Projects` |
| Levert op | Een winst- en verliesrekening en een balans per divisie, naast elkaar | Een winstcijfer per project |

Je kunt ze allebei tegelijk gebruiken.

## Divisies

### Divisies aanmaken

`Settings` → `Divisions` → `New Division`. Vul een `Name` in en optioneel een `Code`.

Wanneer een divisie sluit, bewerk je haar en vink je `Inactive` aan. Ze wordt dan niet meer aangeboden op nieuwe transacties en blijft in rapporten over eerdere perioden staan.

### Transacties labelen

Zodra er een divisie bestaat, verschijnt er op twee soorten plaatsen een veld `Division`.

**Op regels van transacties**, wanneer de rekening op de regel een opbrengsten- of kostenrekening is, een balansrekening die je zelf hebt aangemaakt, of `Retained earnings`. Je kiest de divisie voor die regel.

**Op records**, voor zaken die in hun geheel bij één divisie horen. Je stelt de divisie één keer in op het record en elke transactie ervan volgt:

- bank- en kasrekeningen
- klanten en leveranciers
- werknemers
- materiële en immateriële vaste activa
- voorraadartikelen
- kapitaalrekeningen en bijzondere rekeningen
- betalers van onkostendeclaraties

Een record zonder divisie hoort bij het bedrijf als geheel. Het saldo ervan staat op overzichten van het hele bedrijf en niet in de kolom van een divisie.

Wil je één kostenpost over divisies verdelen, voer hem dan in op meerdere regels, één per divisie, elk met zijn deel van het bedrag.

::: tip Divisies toevoegen aan een bestaand bedrijf
Je hoeft niet opnieuw te beginnen. Maak de divisies aan, bewerk daarna elke bankrekening, klant, leverancier, elk activum en elk ander record en kies de divisie ervan. De eerdere transacties volgen vanzelf.
:::

### Wanneer divisies zaken met elkaar doen

Als de bankrekening van de ene divisie een kostenpost van een andere divisie betaalt, heeft de eerste divisie de tweede geld geleend. Manager houdt elke divisie in evenwicht door het verschil te boeken op een rekening met de naam `Interdivisional loan`. Die staat op de balans van een divisie en komt over het hele bedrijf genomen op nul uit.

### Rapporteren per divisie

Op de `Profit and Loss Statement`, de `Balance Sheet` en de `Trial Balance` kan elke kolom op een divisie worden ingesteld. Voeg een kolom per divisie toe om ze naast elkaar te vergelijken, en laat `Division` in nog een kolom leeg om het hele bedrijf te tonen. Zie [Financiële overzichten](/reports/financial-statements/).

De kolom van een divisie bevat alleen wat met die divisie is gelabeld. Opbrengsten en kosten zonder label staan alleen in de kolom van het hele bedrijf, zodat de divisiekolommen samen niet per se op dat totaal uitkomen.

`Reports` → `Division Exception Report` vindt wat je bent vergeten te labelen. Het toont voor een periode de opbrengsten- en kostenrekeningen waarop bedragen zonder divisie staan. Klik op een bedrag om de transacties te zien en open ze een voor een met `Edit` om de divisie toe te voegen. Het rapport kan je alleen vertellen dat er een divisie ontbreekt, niet dat de gekozen divisie de juiste is.

## Projecten

### Projecten aanmaken

Zet het tabblad `Projects` aan met `Customize`. Klik op `New Project` en vul een `Name` in.

### Transacties labelen

Er verschijnt een veld `Project` op regels van ontvangsten, betalingen, verkoop- en inkoopfacturen, credit- en debetnota's, memoriaalboekingen, onkostendeclaraties, loonstroken, voorraadafschrijvingen en inkooporders. Het wordt aangeboden wanneer de regel een opbrengst of een kostenpost is. Regels die alleen geld tussen balansrekeningen verplaatsen, zoals het betalen van een factuur, worden niet gelabeld. De opbrengst of de kosten zijn al op de factuur gelabeld, en als je de betaling ook zou labelen, zou het bedrag dubbel tellen.

Voeg voor een project geen rekeningen aan je rekeningschema toe. Projecten lopen af, en rekeningen blijven voorgoed op je overzichten staan.

### Het tabblad Projecten lezen

| Kolom | Betekenis |
|---|---|
| `Income` | Opbrengsten die aan het project zijn gekoppeld |
| `Expenses` | Kosten die aan het project zijn gekoppeld |
| `Profit` | Opbrengsten min kosten. Klik erop voor een winstoverzicht van het project |
| `Purchase Orders` | Inkooporders voor het project die nog niet zijn gefactureerd: kosten waartoe je je al hebt verplicht |
| `Revised profit` | Winst min die verplichtingen |

Wanneer een project is afgerond, vink je er `Inactive` op aan. Het verdwijnt uit lijsten en behoudt zijn geschiedenis.

## Welke moet ik gebruiken?

- Als je er ooit een **balans** van zou willen, of als het blijft bestaan zolang het bedrijf bestaat: een divisie.
- Als het afloopt en je alleen wilt weten of het geld heeft opgeleverd: een project.
- Als je alleen iets wilt labelen, bijvoorbeeld welke verkoper een verkoop heeft gedaan, gebruik dan een [eigen veld](/customize/custom-fields/).
