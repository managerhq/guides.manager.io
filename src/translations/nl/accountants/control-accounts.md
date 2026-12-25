---
title: "Controlerekeningen"
description: "De balansregels die je klanten, leveranciers, bankrekeningen en andere subadministraties bij elkaar optellen, en hoe je ze opsplitst."
sourceHash: "9ddcd3f29660"
---
Een controlerekening is één regel op de balans die voor veel afzonderlijke saldi staat.

::: owner
`Accounts receivable` op je balans zegt dat klanten je in totaal 12,400 schuldig zijn. Wie dat zijn, staat er niet. Dat zie je op het tabblad `Customers`: elke klant heeft een eigen saldo, en de saldi tellen op tot 12,400. De regel op de balans is de controlerekening. De lijst met klanten erachter heet een subadministratie.
:::

## De controlerekeningen die Manager aanmaakt

| Subadministratie (tabblad) | Standaardcontrolerekening | Waar ze staat |
|---|---|---|
| `Bank and Cash Accounts` | `Cash & cash equivalents` | Activa |
| `Customers` | `Accounts receivable` | Activa |
| `Suppliers` | `Accounts payable` | Vreemd Vermogen |
| `Inventory Items` | `Inventory on hand` | Activa |
| `Fixed Assets` | `Fixed assets, at cost` en `Fixed assets, accumulated depreciation` | Activa |
| `Intangible Assets` | `Intangible assets, at cost` en `Intangible assets, accumulated amortization` | Activa |
| `Investments` | `Investments` | Activa |
| `Employees` | `Employee clearing account` | Vreemd Vermogen |
| `Capital Accounts` | `Capital Accounts` | Eigen Vermogen |
| `Special Accounts` | `Special Accounts` | Activa |

Elke rekening verschijnt wanneer je op het bijbehorende tabblad het eerste record toevoegt.

## Een controlerekening gebruiken op een transactie

Wanneer je op een regel een controlerekening kiest, vraagt Manager welke subrekening je bedoelt:

- `Accounts receivable` vraagt om de `Customer` en, optioneel, de `Invoice`.
- `Accounts payable` vraagt om de `Supplier` en, optioneel, de `Invoice`.
- `Fixed assets, at cost` vraagt om het `Fixed asset`.
- `Capital Accounts` vraagt om de kapitaalrekening.
- `Employee clearing account` vraagt om de `Employee`.

Laat je de subrekening leeg, dan weet Manager niet wiens saldo moet veranderen en boekt het het bedrag op `Suspense`.

## Waarom je er meer dan één zou willen

Standaard krijg je één regel per subadministratie. Soms is dat niet genoeg:

| Situatie | Eigen controlerekeningen om aan te maken |
|---|---|
| Een creditcard is een schuld, geen bezitting | Een controlerekening “Creditcards” onder het vreemd vermogen, voor bankrekeningen |
| Je wilt elke bank op een eigen regel zien | Eén controlerekening per bank |
| Leningen aan en van verbonden partijen, bijgehouden als bijzondere rekeningen | “Verstrekte leningen” onder de activa en “Opgenomen leningen” onder het vreemd vermogen |
| Voertuigen en machines afzonderlijk getoond | “Voertuigen, aanschafprijs”, “Machines, aanschafprijs” en bijpassende rekeningen voor de cumulatieve afschrijving |
| Grondstoffen en gereed product afzonderlijk getoond | Twee controlerekeningen voor voorraad |
| Handelsvorderingen en overige vorderingen | Twee controlerekeningen voor klanten |
| Te betalen lonen en personeelsleningen | Twee controlerekeningen voor werknemers |

## Een eigen controlerekening aanmaken

1. Ga naar `Settings` → `Control Accounts`.
2. Kies het soort subadministratie waarvoor ze bedoeld is.
3. Klik op `New Control Account`.
4. Vul een `Name` in, optioneel een `Code`, en kies de `Group` op de balans waar ze thuishoort. Klik op `Create`.

## Records eraan toewijzen

Zodra er voor een subadministratie ten minste één eigen controlerekening bestaat, heeft elk record in die subadministratie een veld `Control account` op het formulier.

1. Open het record met `Edit`: de bankrekening, de klant, het vaste activum enzovoort.
2. Kies de controlerekening in `Control account`.
3. Klik op `Update`.

Laat je het veld leeg, dan blijft het record op de standaardcontrolerekening staan. Vaste activa hebben twee velden, één voor de aanschafprijs en één voor de cumulatieve afschrijving.

Alle transacties van het record, vroegere en toekomstige, gaan in één keer over naar de nieuwe controlerekening. Als geen enkel record de standaardcontrolerekening nog gebruikt, verdwijnt ze uit het rekeningschema. Ze blijft wel de standaard: een nieuw record met een leeg veld `Control account` brengt haar terug.

::: example Vaste activa per categorie
Een bedrijf wil terreinen en gebouwen, motorvoertuigen en inventaris op aparte regels zien, elk met een eigen cumulatieve afschrijving.

1. Maak onder `Settings` → `Control Accounts` drie controlerekeningen aan voor vaste activa tegen aanschafprijs: “Terreinen en gebouwen”, “Motorvoertuigen” en “Inventaris”.
2. Maak er nog drie aan voor de cumulatieve afschrijving: “Terreinen en gebouwen, cumulatieve afschrijving” en hetzelfde voor de andere twee.
3. Zet alle zes in dezelfde balansgroep, zodat elke regel met de aanschafprijs bij haar afschrijvingsregel staat.
4. Bewerk elk activum op het tabblad `Fixed Assets` en kies de twee controlerekeningen ervan.
:::

::: example Een creditcard
1. `Settings` → `Control Accounts`, soort bankrekeningen, `New Control Account`, naam “Creditcards”, groep `Liabilities`.
2. `Bank and Cash Accounts` → `New Bank or Cash Account`, naam “Zakelijke Visa”, `Control account` “Creditcards”.
3. Leg aankopen met de kaart vast als betalingen vanaf “Zakelijke Visa”. Leg het aflossen van de kaart vast als een interne overboeking van je bankrekening naar “Zakelijke Visa”.

Het saldo van de kaart staat nu onder het vreemd vermogen.
:::

## Wanneer je er een niet meer nodig hebt

Open de controlerekening met `Edit` en vink `Inactive` aan. Ze wordt verborgen in keuzelijsten en behoudt haar geschiedenis. Alleen controlerekeningen die je zelf hebt aangemaakt kun je inactief maken, de ingebouwde niet.
