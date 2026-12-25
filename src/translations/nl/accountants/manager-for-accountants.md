---
title: "Manager voor accountants"
description: "Wat er anders is aan Manager als je het dubbel boekhouden al kent. Het grootboek, controlerekeningen, het jaareinde en de dingen die je zullen verrassen."
sourceHash: "4dc3ee6ed1d7"
---
Als je met andere boekhoudpakketten hebt gewerkt, zal het grootste deel van Manager je bekend voorkomen. Een paar ontwerpkeuzes wijken zo sterk af dat je ze beter kent voordat je begint. Deze pagina zet ze op een rij en verwijst naar de details.

## Het grootboek wordt afgeleid, niet opgeslagen

Manager slaat documenten op: ontvangsten, betalingen, facturen, loonstroken, memoriaalboekingen. Grootboekboekingen slaat het niet op. Het grootboek wordt uit de documenten opgebouwd op het moment dat er een cijfer nodig is.

De gevolgen:

- **Geen boekingsstap, geen batches, geen ongeboekte status.** Een opgeslagen document staat in het grootboek.
- **Wijzigingen boeken het verleden opnieuw.** Als je een oude factuur wijzigt, of de rekening achter een voorraadartikel, de controlerekening van een klant of het percentage van een btw-tarief, verandert het grootboek voor elke betrokken transactie, op de oorspronkelijke datums.
- **Verwijderen laat geen tegenboeking achter.** Het controlespoor is het scherm `History`, dat elke aanmaak, wijziging en verwijdering vastlegt met de waarden ervoor en erna, en niet een keten van tegenboekingen.
- **De perioden bewaak je zelf.** Gebruik de [blokkeerdatum](/accountants/lock-date/) zodra over een periode is gerapporteerd.

## Er is geen jaarafsluiting

Resultaatrekeningen worden nooit afgesloten naar het eigen vermogen. Elke boeking op een resultaatrekening telt op hetzelfde moment mee in `Retained earnings` op de balans. Een balans per willekeurige datum toont de niet uitgekeerde winst dus inclusief het resultaat tot en met die datum, en is altijd in evenwicht.

Een winst- en verliesrekening telt eenvoudig de opbrengsten- en kostenrekeningen tussen twee datums op. Een nieuw jaar begint op nul omdat je nieuwe datums kiest. Zie [Jaareinde](/accountants/year-end/).

## Subadministraties zijn automatisch controlerekeningen

Klanten, leveranciers, bankrekeningen, werknemers, voorraadartikelen, vaste activa, beleggingen, kapitaalrekeningen en bijzondere rekeningen zijn subadministraties. Elke subadministratie telt op tot een controlerekening die Manager aanmaakt zodra het eerste record wordt toegevoegd: `Accounts receivable`, `Accounts payable`, `Cash & cash equivalents`, `Employee clearing account`, `Inventory on hand` enzovoort.

- Je kunt niet op een controlerekening boeken zonder de subrekening te noemen. Een regel op `Accounts receivable` vraagt om de klant. Ontbreekt de subrekening, dan gaat het bedrag naar `Suspense`.
- De subadministratie sluit altijd aan op haar controlerekening, omdat het dezelfde gegevens zijn.
- Je kunt extra controlerekeningen aanmaken en er afzonderlijke klanten, bankrekeningen of activa aan toewijzen, bijvoorbeeld om een creditcard als schuld te tonen. Zie [Controlerekeningen](/accountants/control-accounts/).

## Het rekeningschema begint vrijwel leeg

Er is geen standaardschema en geen veld voor het “type” van een rekening. De aard van een rekening volgt uit de plaats waar je haar neerzet: aan de balanskant onder `Assets`, `Liabilities` of `Equity`, of aan de kant van de winst- en verliesrekening in een opbrengsten- of kostengroep. De indeling van de winst- en verliesrekening bouw je zelf op met groepen en subtotalen. Zie [Rekeningschema](/accountants/chart-of-accounts/).

Rekeningcodes zijn optioneel.

## Tussenrekening in plaats van foutmeldingen

Manager slaat een onvolledig document liever op en markeert het, dan dat het weigert op te slaan. Bij een regel zonder rekening, een memoriaalboeking die niet in evenwicht is of een niet-gecategoriseerde bankimport wordt het onverklaarde bedrag geboekt op `Suspense`. Die rekening staat alleen op het tabblad `Summary` als ze een saldo heeft. Zie [De Tussenrekening](/accountants/suspense/).

## Boeken op transactiebasis, kasbasis op verzoek

De boekhouding wordt altijd op transactiebasis gevoerd (het baten-en-lastenstelsel). De kasbasis (het kasstelsel) is een rapportageoptie (`Accounting method`) op de financiële overzichten en de btw-rapporten. Ze wordt ter plekke berekend door elke factuur te verwerken naar rato van het betaalde bedrag. Eén boekhouding levert beide beelden op. Zie [Winst is geen geld](/concepts/profit-vs-cash/).

## Betalingen worden automatisch toegewezen, tenzij je iets anders opgeeft

Een ontvangst die voor een klant op `Accounts receivable` wordt geboekt zonder dat er een factuur is gekozen, wordt afgeboekt op de facturen van die klant, te beginnen bij de vroegste vervaldatum. Voor leveranciers geldt hetzelfde. Kies een factuur op de regel om hiervan af te wijken. Zie [Betaald krijgen](/sales/getting-paid/).

## Vreemde valuta wordt in rapporten geherwaardeerd, nooit met een boeking

Saldi in vreemde valuta (bankrekeningen, klanten, leveranciers, werknemers, bijzondere rekeningen) worden bij elke uitvoering van een rapport omgerekend tegen de laatste wisselkoers op of vóór de rapportdatum. Het verschil gaat naar `Foreign exchange gains (losses)`. Je boekt nooit een herwaarderingspost. Gerealiseerde en ongerealiseerde bedragen worden in de winst- en verliesrekening niet gescheiden; een afzonderlijk rapport geeft het gerealiseerde deel. Zie [Valutawinsten en -verliezen](/currencies/gains-and-losses/).

## Voorraad: permanent bijgehouden, met een kostprijsstap die je zelf uitvoert

De voorraad wordt permanent bijgehouden. Inkopen worden gedebiteerd op `Inventory on hand`. Verkopen boeken de kostprijs van de omzet op de factuurdatum, op basis van gedateerde eenheidskosten. Die eenheidskosten worden niet automatisch bijgehouden: je voert `Inventory Cost Correction` uit, dat uit de transactiegeschiedenis een voortschrijdend gewogen gemiddelde berekent en ze bijwerkt. Zolang je dat niet doet, boeken verkopen van een artikel zonder eenheidskosten een kostprijs van nul. Zie [Kostprijs van de voorraad](/inventory/costing/).

Hoeveelheden worden in twee dimensies bijgehouden, eigendom en fysieke locatie, zodat goederen die wel gefactureerd maar nog niet geleverd zijn zichtbaar blijven. Zie [De hoeveelheden die Manager bijhoudt](/inventory/quantities/).

## Afschrijvingen worden ingevoerd, niet ingepland

Er is geen automatische afschrijvingsrun. Een werkbladrapport berekent de bedragen volgens de degressieve methode en kan de boeking voor je aanmaken; al het andere voer je als bedrag in. Zie [Vaste activa en afschrijving](/assets/fixed-assets/).

## Beginsaldi hebben geen datum

Beginsaldi voer je in onder `Settings` → `Starting Balances`. Ze liggen vóór elke gedateerde transactie en elk beginsaldo heeft `Retained earnings` als tegenrekening, zodat er geen openingsboeking is die je in evenwicht moet brengen. Vorderingen en schulden worden als afzonderlijke onbetaalde facturen ingebracht. Zie [Beginsaldi](/accountants/starting-balances/).

## Werken met cliënten

- Een cliënt met de desktopeditie kan je een back-upbestand sturen. Je importeert het, doet je werk en stuurt een back-up terug. Slechts één van jullie mag tegelijk gegevens invoeren.
- Bij de server- of cloudeditie voegt de cliënt je toe als gebruiker. Zie [Gebruikers en rechten](/admin/users-and-permissions/).
- Bulkwijzigingen doe je door een lijst naar een spreadsheet te kopiëren, die te bewerken en terug te plakken. Zie [Lijsten en bulkfuncties](/customize/lists-and-bulk-tools/).

## Snel opzoeken

| Je wilt | Ga naar |
|---|---|
| De proefbalans bekijken | `Reports` → `Trial Balance` |
| Het grootboek van één rekening bekijken | Klik op het saldo ervan op `Summary`, of `Reports` → `General Ledger Transactions` |
| Een correctie boeken | `Journal Entries` |
| Zien wat een document boekt | [Wat elke transactie boekt](/reference/postings/) |
| Een periode blokkeren | `Settings` → `Lock Date` |
| Zien wie wat heeft gewijzigd | `History`, rechtsboven binnen het bedrijf |
