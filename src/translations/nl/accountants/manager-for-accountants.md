---
title: "Manager voor accountants"
description: "Wat er anders is aan Manager als je het dubbel boekhouden al kent, en waarom het zo is gebouwd. Het grootboek, controlerekeningen, het jaareinde en meer."
sourceHash: "aa8c8382c328"
---
Als je met andere boekhoudpakketten hebt gewerkt, zal het grootste deel van Manager je bekend voorkomen. Een paar dingen werken anders, elk met een reden. Deze pagina legt uit welke dat zijn en wat je eraan hebt, zegt eerlijk waar het ontwerp werk aan jou overlaat, en verwijst naar de details.

## Het grootboek wordt afgeleid, niet opgeslagen

Manager slaat documenten op: ontvangsten, betalingen, facturen, loonstroken, memoriaalboekingen. Grootboekboekingen slaat het niet op. Het grootboek wordt uit de documenten opgebouwd op het moment dat er een cijfer nodig is, zodat het grootboek en de documenten elkaar nooit kunnen tegenspreken.

Wat dit je oplevert:

- **Een opgeslagen document staat in het grootboek.** Er is geen boekingsstap, er zijn geen batches en er is geen ongeboekte status om achteraan te gaan.
- **Je herstelt een fout op de plek waar hij is gemaakt.** Corrigeer een oude factuur, de rekening achter een voorraadartikel, de controlerekening van een klant of het percentage van een btw-tarief, en elke betrokken transactie klopt op haar oorspronkelijke datum. Er zijn geen tegenboekingen en opnieuw ingevoerde boekingen die je later moet uitleggen.
- **Het controlespoor is volledig zonder tegenboekingen.** Het scherm `History` legt elke aanmaak, wijziging en verwijdering vast met de waarden ervoor en erna.
- **Jij bepaalt wanneer een periode definitief is.** Stel de [blokkeerdatum](/accountants/lock-date/) in zodra over een periode is gerapporteerd, en niets op of vóór die datum kan nog veranderen.

## Het jaareinde vraagt geen afsluitboeking

Resultaatrekeningen worden nooit afgesloten naar het eigen vermogen, omdat dat niet nodig is. Elke boeking op een resultaatrekening telt op hetzelfde moment mee in `Retained earnings` op de balans. Een balans per willekeurige datum toont de niet uitgekeerde winst dus inclusief het resultaat tot en met die datum, en is altijd in evenwicht.

Een winst- en verliesrekening telt de opbrengsten- en kostenrekeningen tussen twee willekeurige datums op, dus een nieuw jaar begint op nul omdat je nieuwe datums kiest. Er is geen afsluitprocedure om uit te voeren en niets om te heropenen als een cijfer van een vorig jaar moet worden gecorrigeerd. Over elke periode kun je op dezelfde manier rapporteren: een boekjaar, een kalenderjaar of de laatste twaalf maanden. Zie [Jaareinde](/accountants/year-end/).

## Subadministraties zijn automatisch controlerekeningen

Klanten, leveranciers, bankrekeningen, werknemers, voorraadartikelen, vaste activa, beleggingen, kapitaalrekeningen en bijzondere rekeningen zijn subadministraties. Elke subadministratie telt op tot een controlerekening die Manager aanmaakt zodra het eerste record wordt toegevoegd: `Accounts receivable`, `Accounts payable`, `Cash & cash equivalents`, `Employee clearing account`, `Inventory on hand` enzovoort.

- Je kunt niet op een controlerekening boeken zonder de subrekening te noemen. Een regel op `Accounts receivable` vraagt om de klant. Ontbreekt de subrekening, dan gaat het bedrag naar `Suspense`.
- De subadministratie sluit altijd aan op haar controlerekening, omdat het dezelfde gegevens zijn.
- Je kunt extra controlerekeningen aanmaken en er afzonderlijke klanten, bankrekeningen of activa aan toewijzen, bijvoorbeeld om een creditcard als schuld te tonen. Zie [Controlerekeningen](/accountants/control-accounts/).

## Het rekeningschema ontwerp je zelf

Het rekeningschema heeft vrijwel geen vaste structuur. De indeling van de winst- en verliesrekening bouw je zelf op met groepen, geneste groepen en subtotalen, zodat een winst- en verliesrekening in meerdere stappen met brutowinst, bedrijfsresultaat en elk ander subtotaal waarover je rapporteert een kwestie van rangschikken is. Er is geen veld voor het “type” van een rekening: de aard van een rekening volgt uit de plaats waar je haar neerzet, aan de balanskant onder `Assets`, `Liabilities` of `Equity`, of aan de kant van de winst- en verliesrekening in een opbrengsten- of kostengroep. Het type van een rekening en haar plaats in de overzichten kunnen elkaar daardoor niet tegenspreken.

Om dezelfde reden is er geen standaardschema. Een nieuw bedrijf begint met maar een paar rekeningen, en controlerekeningen verschijnen naarmate functies worden gebruikt, zodat het schema bevat wat het bedrijf nodig heeft in plaats van een standaardlijst die je moet uitdunnen. De prijs is dat de eerste inrichting werk is dat je met de hand doet. Zie [Rekeningschema](/accountants/chart-of-accounts/).

Rekeningcodes zijn optioneel.

## Onvolledige invoer wordt opgeslagen en gemarkeerd, niet geweigerd

Manager slaat een onvolledig document op en markeert het, in plaats van te weigeren het op te slaan. Bij een regel zonder rekening, een memoriaalboeking die niet in evenwicht is of een niet-gecategoriseerde bankimport wordt het onverklaarde bedrag geboekt op `Suspense`. Er gaat nooit werk verloren omdat één gegeven ontbreekt, de boekhouding blijft in evenwicht en alles wat aandacht vraagt staat op één plek. `Suspense` staat alleen op het tabblad `Summary` als er een saldo op staat, dus in een schone boekhouding zie je de rekening niet. Zie [De Tussenrekening](/accountants/suspense/).

## Boeken op transactiebasis, kasbasis op verzoek

De boekhouding wordt altijd op transactiebasis gevoerd (het baten-en-lastenstelsel). De kasbasis (het kasstelsel) is een rapportageoptie (`Accounting method`) op de financiële overzichten en de btw-rapporten. Ze wordt ter plekke berekend door elke factuur te verwerken naar rato van het betaalde bedrag. Eén boekhouding levert beide beelden op. Zie [Winst is geen geld](/concepts/profit-vs-cash/).

## Betalingen worden automatisch toegewezen, tenzij je iets anders opgeeft

Een ontvangst die voor een klant op `Accounts receivable` wordt geboekt zonder dat er een factuur is gekozen, wordt afgeboekt op de facturen van die klant, te beginnen bij de vroegste vervaldatum. Voor leveranciers geldt hetzelfde. Kies een factuur op de regel om hiervan af te wijken. Zie [Betaald krijgen](/sales/getting-paid/).

## Vreemde valuta wordt in rapporten geherwaardeerd, nooit met een boeking

Saldi in vreemde valuta (bankrekeningen, klanten, leveranciers, werknemers, bijzondere rekeningen) worden bij elke uitvoering van een rapport omgerekend tegen de laatste wisselkoers op of vóór de rapportdatum. Het verschil gaat naar `Foreign exchange gains (losses)`. Een balans per willekeurige datum is dus al geherwaardeerd: er is aan het einde van de maand geen herwaarderingspost te boeken en de maand erna geen om terug te draaien.

De winst- en verliesrekening toont één cijfer voor koersverschillen, gerealiseerd en ongerealiseerd samen. Het totaal is snel berekend. De uitsplitsing niet, omdat daarvoor elke transactie in vreemde valuta in de periode moet worden doorlopen. Ze wordt daarom alleen berekend als je erom vraagt, in een afzonderlijk rapport. Zo blijven de financiële overzichten snel, en blijft de uitsplitsing een analyse van het totaal, geen boeking in je boekhouding. Zie [Valutawinsten en -verliezen](/currencies/gains-and-losses/).

## Voorraad: permanent bijgehouden, en kosten veranderen alleen als jij dat zegt

De voorraad wordt permanent bijgehouden. Inkopen worden gedebiteerd op `Inventory on hand`. Verkopen boeken de kostprijs van de omzet op de factuurdatum, op basis van gedateerde eenheidskosten. De eenheidskosten worden bijgewerkt wanneer je `Inventory Cost Correction` uitvoert. Die functie berekent uit de transactiegeschiedenis een voortschrijdend gewogen gemiddelde en laat je zien wat ze wil wijzigen voordat er iets wordt opgeslagen.

Dit is een bewuste stap. Als de kosten automatisch werden herberekend, zou een inkoop met een datum in het verleden ongemerkt de kostprijs van de omzet in latere maanden veranderen, mogelijk in perioden waarover je al hebt gerapporteerd. Veel systemen voorkomen dat door na een boeking met een datum in het verleden nooit opnieuw kosten te berekenen, waardoor je geen manier hebt om een echte fout recht te zetten. Manager laat je met terugwerkende kracht corrigeren, maar alleen wanneer jij daarvoor kiest en nadat je de wijzigingen hebt gezien. Omdat eenheidskosten opgeslagen cijfers zijn, verschuift je boekhouding ook niet alleen maar doordat een nieuwe versie van Manager de kosten anders berekent.

Wat het van je vraagt: voer de functie regelmatig uit, en vóór je rapporteert. Zolang je dat niet doet, boeken verkopen van een artikel zonder eenheidskosten een kostprijs van nul. Zie [Kostprijs van de voorraad](/inventory/costing/).

Hoeveelheden worden in twee dimensies bijgehouden, eigendom en fysieke locatie, zodat goederen die wel gefactureerd maar nog niet geleverd zijn zichtbaar blijven, net als goederen die wel geleverd maar nog niet gefactureerd zijn.

Het eigendom volgt de factuur, niet de beweging van de goederen. Een verkoopfactuur boekt de verkoop en de kostprijs van de omzet. Een pakbon boekt niets. Goederen die je hebt geleverd maar nog niet gefactureerd, blijven daarom in `Inventory on hand` staan en er worden nog geen opbrengsten voor vastgelegd. Aan de inkoopkant staan goederen die je hebt ontvangen maar waarvoor je nog geen factuur hebt gekregen niet in `Inventory on hand` en wordt er geen schuld vastgelegd.

Dit is een bewuste vereenvoudiging. Eén document bepaalt elke boeking, zodat een pakbon of goederenontvangst kan worden ingevoerd, gewijzigd of weggelaten zonder dat een rekeningsaldo verandert, en een bedrijf dat ze nooit gebruikt toch een juiste boekhouding heeft.

Wat het van je vraagt: als een verkoop moet worden verantwoord op het moment dat de goederen vertrekken, geef de factuur dan die datum. `Qty to invoice` en `Qty awaiting invoice` laten zien wat er zonder factuur is bewogen, zodat je dat kunt controleren voordat je rapporteert. Zie [De hoeveelheden die Manager bijhoudt](/inventory/quantities/).

## Afschrijvingen worden ingevoerd, niet ingepland

Manager houdt geen afschrijvingsschema per activum bij en boekt afschrijvingen niet uit zichzelf. Je voert de afschrijving van elke periode zelf in, zodat er niets in de boekhouding komt wat je niet hebt gezien. Een werkbladrapport berekent de bedragen volgens de degressieve methode en kan de boeking voor je aanmaken; bij elke andere methode bereken je het bedrag en voer je het in. Met veel activa is dit meer werk dan een ingeplande run. Zie [Vaste activa en afschrijving](/assets/fixed-assets/).

## Beginsaldi hebben geen datum

Beginsaldi voer je in onder `Settings` → `Starting Balances`. Ze liggen vóór elke gedateerde transactie en elk beginsaldo heeft `Retained earnings` als tegenrekening, zodat er geen openingsboeking is die je in evenwicht moet brengen en je ze per onderdeel kunt invoeren, in willekeurige volgorde. Vorderingen en schulden worden als afzonderlijke onbetaalde facturen ingebracht. Zie [Beginsaldi](/accountants/starting-balances/).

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
