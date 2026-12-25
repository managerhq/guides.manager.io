---
title: "Terugkerende transacties"
description: "Stel facturen, inkoopfacturen, loonstroken en memoriaalboekingen in die zich herhalen, en maak ze elke periode met een paar klikken aan."
sourceHash: "1a0ba54e5fab"
---
Sommige transacties zijn elke maand hetzelfde: huur, een factuur voor een vast maandbedrag, een salaris, een aflossing van een lening. Een terugkerende transactie is een sjabloon met een schema. Wanneer er een aan de beurt is, herinnert Manager je eraan en maakt het document voor je aan.

## Wat kan terugkeren

Verkoopoffertes, verkooporders, verkoopfacturen, inkooporders, inkoopfacturen, ontvangsten, betalingen, interne overboekingen, loonstroken en memoriaalboekingen. Elke soort is beschikbaar zodra het bijbehorende tabblad is ingeschakeld.

## Een terugkerende transactie aanmaken

**Vanuit een bestaand document** (het makkelijkst): open het document met `View`, klik op `Copy to` en kies `New Recurring Sales Invoice` of de overeenkomstige optie. Manager kopieert de inhoud; jij voegt het schema toe.

**Vanaf nul:** ga naar `Settings` → `Recurring Transactions`, kies de soort en klik op de knop `New Recurring …`.

### Het schema

| Veld | Betekenis |
|---|---|
| Volgende uitgiftedatum | De datum die het volgende document moet krijgen |
| `Every` | Hoe vaak: een aantal maanden, weken of dagen. Gebruik voor jaarlijks 12 maanden |
| Dag van de maand | Voor maandelijkse schema's: elke maand dezelfde dag, of de laatste dag |
| Eindigt | `Until further notice`, of op een datum |

De rest van het formulier is hetzelfde als bij het gewone document: klant of leverancier, regels, bedragen, btw-tarieven. Terugkerende verkoopfacturen hebben ook de betalingstermijn in dagen.

## Hoe ze worden aangemaakt

Terugkerende transacties worden **niet stilzwijgend aangemaakt**. Manager wacht op jouw bevestiging, zodat er niets in je boekhouding wordt geboekt of naar een klant wordt gestuurd zonder dat je het weet.

1. Als de volgende datum van een sjabloon is aangebroken, verschijnt er een aantal naast het betreffende tabblad en toont het tabblad een melding dat er terugkerende transacties klaarstaan.
2. Klik op de melding om de lijst met klaarstaande transacties te zien.
3. Vink aan welke je wilt aanmaken en klik op `Batch Create`.

Elk document:

- krijgt de geplande datum,
- krijgt het volgende automatische referentienummer, en
- is vanaf dat moment een gewoon document. Als je het bewerkt, verandert het sjabloon niet.

De volgende datum van het sjabloon schuift daarna één interval op.

::: tip Achterstand inhalen
Als je Manager drie maanden niet hebt geopend, loopt een maandelijks sjabloon drie perioden achter. Elke keer `Batch Create` maakt één periode aan, dus herhaal het totdat er niets meer klaarstaat.
:::

## Wijzigen of stoppen

Ga naar `Settings` → `Recurring Transactions`, open het sjabloon en bewerk het. Wijzigingen gelden voor documenten die vanaf dat moment worden aangemaakt. Om het te stoppen stel je een einddatum in of verwijder je het sjabloon. Documenten die al zijn aangemaakt, veranderen niet.

Om één periode over te slaan, bijvoorbeeld wanneer een klant een abonnement een maand onderbreekt, bewerk je het sjabloon en verzet je de volgende uitgiftedatum naar de eerstvolgende datum waarop je wel een document wilt.

Om alleen één document te wijzigen, maak je het eerst aan en bewerk je daarna het document.

## Dingen die een beetje variëren

Als het bedrag elke keer anders is, zoals bij een elektriciteitsrekening, bespaart een terugkerende transactie toch werk: maak het document aan vanuit de lijst met klaarstaande transacties en pas daarna het bedrag op het document aan.

## Ideeën

| Terugkerend | Voor |
|---|---|
| Verkoopfactuur | Huur die je aan huurders doorberekent, vaste maandbedragen, abonnementen, onderhoudscontracten |
| Inkoopfactuur | Huur, leasetermijnen, verzekeringstermijnen, softwareabonnementen |
| Betaling | Aflossingen van leningen, periodieke overboekingen |
| Loonstrook | Werknemers met een vast salaris |
| Memoriaalboeking | Een vooruitbetaling maand voor maand laten vrijvallen, een maandelijkse overlopende post |
| Interne overboeking | Een regelmatige overboeking naar een spaarrekening of een rekening waarop je geld voor de belasting reserveert |
