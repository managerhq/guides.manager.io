---
title: "Grundlæggende om lager"
description: "Hvad en lagervare er, hvordan du opretter en, og hvad der sker, når du køber og sælger den."
sourceHash: "8b1343ea0c40"
---
En lagervare er noget fysisk, som du køber eller fremstiller, opbevarer og sælger. Manager holder styr på to ting ved den: **hvor mange** du har, og **hvad de har kostet dig**.

Brug lagervarer, når du har brug for at kende antal eller fortjenesten på hvert produkt. Hvis du kun sælger tjenesteydelser, eller hvis du køber varer og bruger dem med det samme, har du ikke brug for dem. Til tjenesteydelser og gebyrer, som du fakturerer igen og igen, bruger du ikke-lagerførte varer: se [Salgsfakturaer](/sales/sales-invoices/).

## Idéen i ét afsnit

Køb af varer til lager er ikke en udgift. Du bytter penge til varer, og varerne står i din balance under `Inventory on hand`. Når du sælger en vare, sker der to ting: salgsprisen er en indtægt (`Inventory - sales`), og varens kostpris flyttes fra `Inventory on hand` til en udgift (`Inventory - cost`). Forskellen er din bruttoavance på salget.

## Opret en vare

Slå `Inventory Items` til med `Customize`. Åbn fanen, og klik på `New Inventory Item`.

| Felt | Hvad det gør |
|---|---|
| `Item code` | Valgfrit. Et varenummer eller en SKU. Vises som »nummer - navn«. Brug ikke serienumre: så ville hver enhed blive en særskilt vare |
| `Item name` | Det, varen hedder på dokumenter |
| `Unit Name` | Valgfrit: stk., kasse, kg, meter. Udskrives efter antal. En vare har én enhed, så køb, sælg og tæl den i den enhed |
| `Valuation method` | En betegnelse, der angiver den metode, du bruger. Se [Kostprisberegning for lager](/inventory/costing/) om, hvordan Manager beregner kostprisen |
| `Division` | Hvis du bruger afdelinger |
| `Control account` | Hvis du har oprettet dine egne samlekonti til lager |
| `Reorder point` | Sæt flueben for at angive `Qty desired`: den beholdning, du gerne vil have. Manager fortæller dig så, hvor mange du skal bestille |
| `Custom income account` | Sæt flueben for at bogføre salg af denne vare på en anden konto end `Inventory - sales` |
| `Custom expense account` | Sæt flueben for at bogføre varens vareforbrug på en anden konto end `Inventory - cost` |
| `Autofill` → `Line description` | Tekst, der sættes på en linje, når varen vælges |
| `Autofill` → `Purchases` → `Unit price` | Din sædvanlige købspris |
| `Autofill` → `Sales` → `Unit price` | Din sædvanlige salgspris |
| `Autofill` → `Tax Code` | Den momskode, der sættes på linjen |
| `Hide item name on printed documents` | Udskriver kun varenummeret |
| `Inactive` | Skjuler en vare, du ikke længere sælger |

Hvis du senere ændrer en vares priser eller tekst til automatisk udfyldning, gælder det kun for nye dokumenter. Dokumenter, du allerede har indtastet, beholder deres tal.

En ny vare har intet antal. For varer, du allerede har på lager, indtaster du en udgangsbalance: se [Udgangsbalancer](/accountants/starting-balances/).

Når du opretter din første vare, kommer der fire konti i din kontoplan:

| Konto | Type | Indeholder |
|---|---|---|
| `Inventory on hand` | Aktiv | Kostprisen for de varer, du ejer |
| `Inventory - sales` | Indtægt | Salg af lagervarer |
| `Inventory - cost` | Udgift | Kostprisen for de varer, du har solgt |
| `Negative inventory clearing` | Aktiv | Normalt tom. Se [Lagerproblemer](/inventory/troubleshooting/) |

## Køb varer til lager

Vælg varen på linjen i en købsfaktura (eller i en betaling, hvis du betaler med det samme). Indtast antallet og den pris, du har betalt.

Et køb af 10 enheder til 5.00:

| Konto | Debet | Kredit |
|---|--:|--:|
| Nuværende beholdning | 50.00 | |
| Skyldige poster (kreditorer) | | 50.00 |

Endnu ingen udgift.

## Sælg varer fra lager

Vælg varen på linjen i en salgsfaktura (eller i en indbetaling ved et kontantsalg; i Manager: »Kvittering«). Indtast antallet og salgsprisen.

Et salg af 4 enheder til 12.00, som har kostet 5.00 pr. stk.:

| Konto | Debet | Kredit |
|---|--:|--:|
| Tilgodehavender | 48.00 | |
| Lager - salgsværdi | | 48.00 |
| Lager - kostværdi | 20.00 | |
| Nuværende beholdning | | 20.00 |

Bruttoavance: 28.00. Du indtaster aldrig selv det andet par linjer. Manager tilføjer dem ud fra varens enhedsomkostning på salgsdatoen.

::: warning To ting, du skal gøre, for at det virker
**1. Fortæl Manager, hvornår varerne fysisk kommer ind og går ud.** En faktura ændrer, hvem der ejer varerne. Den flytter dem ikke ind på eller ned fra din hylde, medmindre du sætter flueben ved `Also acts as goods receipt` (købsfakturaer) eller `Also acts as delivery note` (salgsfakturaer) eller indtaster særskilte varemodtagelser og følgesedler. Se [De antal, Manager holder styr på](/inventory/quantities/).

**2. Hold enhedsomkostningerne opdaterede.** Kostprisen for et salg kommer fra varens enhedsomkostning, og enhedsomkostningerne opdateres, når du kører `Inventory Cost Correction`. Hvis en vare ikke har nogen enhedsomkostning, bogføres dens salg med en kostpris på nul. Se [Kostprisberegning for lager](/inventory/costing/).
:::

## Returnering og ombytning

Varer, der kommer retur fra en kunde, du har faktureret, registreres med en [kreditnota](/sales/credit-notes/). Varer, du sender retur til en leverandør, der har faktureret dig, registreres med en [debetnota](/purchases/debit-notes/), som Manager på skærmen kalder »Bogføring - notat«.

Når der ikke er nogen faktura, fordi varerne blev betalt med det samme, kan du registrere en ombytning i ét dokument. Giv hver vare sin egen linje, og indtast et **negativt** antal for den vare, der returneres.

| Hvem | Dokument | Positivt antal | Negativt antal |
|---|---|---|---|
| En kunde bytter en vare | Indbetaling | Den vare, kunden tager med | Den vare, kunden leverer tilbage |
| Du bytter en vare hos en leverandør | Betaling | Den vare, du får | Den vare, du sender retur |

Brug samme pris og momskode på den returnerede vare som på det oprindelige salg eller køb. Totalen er prisforskellen. En negativ total betyder, at pengene går den anden vej: på en indbetaling betaler du penge tilbage til kunden.

::: example
En kunde, der har betalt 195 kontant for en lampe, kommer tilbage med den og tager i stedet et lampesæt til 87. Indtast en indbetaling med to linjer: lampesæt, antal 1, pris 87, og lampe, antal −1, pris 195. Totalen er −108, det beløb, du giver tilbage. Antallet af lamper stiger med én, og antallet af lampesæt falder med ét.
:::

Brug en indbetaling til en kunde og en betaling til en leverandør, ikke omvendt. En indbetaling behandler sine linjer som salg, så den returnerede vare tilbagefører indtægt og vareforbrug. En betaling behandler sine linjer som køb, så den returnerede vare går ud af `Inventory on hand` til den pris, du indtaster.

## Læs fanen Lagervarer

Listen begynder med disse kolonner:

| Kolonne | Betydning |
|---|---|
| `Item name` | |
| `Qty owned` | Hvor mange du ejer |
| `Average cost` | `Total cost` ÷ `Qty owned` |
| `Total cost` | Hvad de varer, du ejer, har kostet dig. Summen af denne kolonne er din `Inventory on hand` |

Der er mange flere antalskolonner. Tilføj dem med `Edit columns`. De er alle forklaret i [De antal, Manager holder styr på](/inventory/quantities/).

Klik på et tal for at se de transaktioner, der ligger bag.

## En enkel opsætning, der virker

Til en lille butik eller handlende, der ikke har brug for følgesedler eller varemodtagelser:

1. Slå `Inventory Items`, `Suppliers` og `Purchase Invoices` til, og også `Customers` og `Sales Invoices`, hvis du sælger på kredit.
2. Sæt flueben ved `Also acts as goods receipt` i `Form Defaults` for købsfakturaer. Sæt flueben ved `Also acts as delivery note` i `Form Defaults` for salgsfakturaer.
3. Opret dine varer med salgspriser.
4. Indtast køb og salg, efterhånden som de sker.
5. Kør `Inventory Cost Correction` en gang om måneden, eller før du ser på resultatet.
6. Tæl dit lager op en gang imellem, og afskriv forskellen. Se [Lokationer, overførsler og afskrivninger](/inventory/locations-and-write-offs/).

## Rapporter

| Rapport | Viser |
|---|---|
| `Inventory Value Summary` | For hver vare i en periode: primoværdi, køb, produktion, reguleringer, vareforbrug, ultimoværdi |
| `Inventory Quantity Summary` | Det samme i enheder |
| `Inventory Profit Margin` | Salg, vareforbrug, fortjeneste og avance for hver vare |
| `Inventory Price List` | Dine salgspriser |
| `Inventory Quantity by Location` | Antal til rådighed på hver lokation |
