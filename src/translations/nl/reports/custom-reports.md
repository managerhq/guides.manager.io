---
title: "Eigen rapporten en geavanceerde zoekopdrachten"
navTitle: "Eigen rapporten"
description: "Bouw je eigen rapport op basis van het grootboek, of je eigen weergave van een lijst, door kolommen, filters, sortering en groepering te kiezen."
sourceHash: "1ab2f21e90d6"
---
Als geen enkel ingebouwd rapport je vraag beantwoordt, heeft Manager twee hulpmiddelen waarmee je er zelf een ontwerpt. Ze gebruiken dezelfde vier bouwstenen:

| Bouwsteen | Bepaalt |
|---|---|
| `Select` | Welke kolommen worden getoond |
| `Where` | Welke rijen worden meegenomen |
| `Order by` | Hoe er wordt gesorteerd |
| `Group by` | Waarop er wordt getotaliseerd |

`Select` is er altijd. De andere drie zijn selectievakjes: vink er een aan om de bijbehorende regels toe te voegen.

| | Eigen rapporten | Geavanceerde zoekopdrachten |
|---|---|---|
| Werken met | Grootboektransacties: elke boeking in het bedrijf | De rijen van één tabblad, zoals verkoopfacturen of klanten |
| Te vinden bij | `Reports` → `Custom Reports` | De keuzelijst naast `Search` op elke lijst |
| Geschikt voor | “Kosten per leverancier”, “omzet per project en maand” | “Onbetaalde facturen boven 1,000”, “klanten in één stad” |

## Geavanceerde zoekopdrachten

Een geavanceerde zoekopdracht is een opgeslagen weergave van een lijst.

### Er een aanmaken

1. Open het tabblad, bijvoorbeeld `Sales Invoices`.
2. Open de keuzelijst naast het vak `Search` en klik op `New Advanced Query`.
3. Vul bij `Name` een naam in.
4. Kies bij `Select` de kolommen.
5. Voeg desgewenst voorwaarden, sortering en groepering toe.
6. Klik op `Create`.

De zoekopdracht wordt voor dat tabblad opgeslagen. Kies haar in dezelfde keuzelijst wanneer je haar nodig hebt.

### Voorwaarden

Elke voorwaarde vergelijkt een kolom met een waarde: gelijk aan, bevat, groter dan, is leeg enzovoort. Een rij wordt alleen getoond als aan alle voorwaarden is voldaan.

### Groeperen

Groepeer op een kolom om één rij per waarde te krijgen. Numerieke kolommen worden opgeteld.

### Voorbeelden

| Tabblad | Zoekopdracht | Opzet |
|---|---|---|
| `Sales Invoices` | Vervallen per klant | Waarbij `Status` gelijk is aan `Overdue`. Rangschik op `Customer`. Selecteer `Customer`, `Balance due` |
| `Sales Invoices` | Facturen van deze maand | Waarbij `Issue date` binnen de maand valt. Op volgorde van `Issue date` |
| `Payments` | Betalingen aan één ontvanger | Waarbij `Payee` de naam bevat |
| `Inventory Items` | Artikelen om bij te bestellen | Waarbij `Qty to order` groter is dan 0. Selecteer `Item name`, `Qty to be available`, `Qty desired`, `Qty to order` |
| `Customers` | Klanten boven hun limiet | Waarbij `Available credit` kleiner is dan 0 |

Eigen velden kun je gebruiken als kolommen, voorwaarden en groepen. Dat is de belangrijkste reden om ze toe te voegen: zie [Eigen velden](/customize/custom-fields/).

Gebruik `Copy to clipboard` om het resultaat in een spreadsheet te zetten.

## Eigen rapporten

Een eigen rapport bevraagt het grootboek: elke debet- en creditboeking die Manager uit je documenten afleidt.

### Er een aanmaken

1. Ga naar `Reports` → `Custom Reports` → `New Custom Report`.
2. Vul bij `Name` een naam in en geef de periode op bij `From` en `To`.
3. Kies de `Accounting method`.
4. Bouw de zoekvraag op met `Select`, en desgewenst met voorwaarden, sortering en groepering.
5. Klik op `Create`.

Elke regel bij `Select` wordt een kolom. Is de veldnaam lang, typ dan bij `Alias` een kortere kop. Als `Group by` is aangevinkt, kun je ook `Groups to collapse` aanvinken; elke groep wordt dan als één totaalregel getoond.

### Wat je kunt vragen

Elke grootboekboeking kent haar datum, rekening, bedrag, het document waaruit ze voortkomt en, waar van toepassing, de klant, de leverancier, het voorraadartikel, het project, de divisie en het btw-tarief. Je kunt dus dingen vragen als:

| Vraag | Groeperen op | Voorwaarde |
|---|---|---|
| Kosten per leverancier | Leverancier | Rekening zit in je kostengroepen |
| Omzet per project | Project | Rekening is je omzetrekening |
| Uitgaven per divisie en rekening | Divisie, rekening | – |

Begin met een kleine selectie en een korte periode, bekijk het resultaat en verfijn daarna.

Twee dingen waar mensen zich in vergissen:

- **Rijen zijn boekingen, geen documenten.** Eén verkoopfactuur voor een voorraadartikel boekt op debiteuren, omzet, btw, voorraad en kostprijs van de omzet, en verschijnt zonder voorwaarde dus meerdere keren. Voeg bij `Where` een voorwaarde op de rekening toe om alleen de boekingen te houden die je wilt zien.
- **Voorwaarden worden met “en” verbonden.** Een boeking moet aan elke voorwaarde voldoen. Er is geen “of”: wil je “dit of dat”, sluit dan al het andere uit.

Wil je een variant van een rapport maken, open het dan met `View`, klik op `Clone` en pas de kopie aan.

## Wanneer gebruik je wat

| Je wilt | Gebruik |
|---|---|
| Andere kolommen in een lijst | `Edit columns`: zie [Lijsten en bulkfuncties](/customize/lists-and-bulk-tools/) |
| Een gefilterde of getotaliseerde lijst met documenten | Een geavanceerde zoekopdracht |
| Totalen van mutaties op rekeningen, uitgesplitst naar een bepaald kenmerk | Een eigen rapport |
| Standaardoverzichten | De [ingebouwde rapporten](/reports/all-reports/) |
