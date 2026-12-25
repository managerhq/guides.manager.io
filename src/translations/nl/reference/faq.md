---
title: "Veelgestelde vragen en problemen"
navTitle: "Veelgestelde vragen"
description: "Korte antwoorden op de vragen die het vaakst worden gesteld, elk met een link naar de volledige handleiding."
sourceHash: "2faf14128f93"
---
## Aan de slag

**Is de desktopeditie echt gratis?** Ja. Ze heeft alle functies, zonder tijdslimiet en zonder registratie. Zie [Wat is Manager?](/start/what-is-manager/).

**Waar staan mijn gegevens?** In één bestand per bedrijf, in de map `Manager.io` in je map Documenten. Zie [Een bedrijf verplaatsen](/admin/moving-data/).

**Waar is de knop Opslaan?** Die is er niet voor het bedrijf. Elk formulier wordt opgeslagen wanneer je op `Create` of `Update` klikt.

**Ik zie maar vier tabbladen.** Klik onder de tabbladen op `Customize` en vink aan welke je nodig hebt. Zie [Kies je tabbladen](/start/tabs/).

**Ik kan een veld uit een handleiding niet vinden.** Velden verschijnen wanneer ze gebruikt kunnen worden. Voor `Tax Code` moet er een btw-tarief bestaan, voor `Currency` een vreemde valuta, voor `Division` een divisie en voor `Control account` een eigen controlerekening. Andere velden zitten achter een selectievakje op het formulier.

**Kunnen twee mensen tegelijk met de desktopeditie werken?** Nee. Gebruik daarvoor de server- of cloudeditie. Zie [Gebruikers en rechten](/admin/users-and-permissions/).

## Het tabblad Overzicht

**Er staat een rekening met de naam Tussenrekening.** Er is iets niet compleet. Klik op het saldo en herstel elke transactie. Zie [De Tussenrekening](/accountants/suspense/).

**De winst lijkt veel te hoog.** Controleer achtereenvolgens: de periode van het tabblad Overzicht beslaat meer dan één jaar ([Het tabblad Overzicht](/reports/summary/)); leningen of geld van de eigenaar zijn als opbrengst geboekt ([Geen opbrengst, geen kosten](/concepts/not-income-not-expense/)); betalingen van klanten zijn naast de factuur nog eens als omzet geboekt ([Betaald krijgen](/sales/getting-paid/)); voorraadartikelen hebben geen eenheidskosten ([Kostprijs van de voorraad](/inventory/costing/)).

**De winst lijkt veel te laag.** Apparatuur of voorraad is als kosten geboekt; betalingen aan leveranciers zijn naast de inkoopfactuur nog eens als kosten geboekt; loonbetalingen zijn naast de loonstrook nog eens als kosten geboekt.

**Mijn banksaldo klopt, maar de winst is niet wat ik op de bank heb staan.** Dat zijn twee verschillende dingen. Zie [Winst is geen geld](/concepts/profit-vs-cash/).

**Hoe begin ik een nieuw boekjaar?** Wijzig de datum bij `From` op het tabblad `Summary`. Meer is niet nodig. Zie [Jaareinde](/accountants/year-end/).

**Niet uitgekeerde winst verandert elke dag.** De winst tot nu toe zit erin. Zo werkt Manager. Zie [Jaareinde](/accountants/year-end/).

**Er staat een saldo op Interne Overboekingen.** Eén kant van een overboeking ontbreekt. Zie [Overboekingen tussen rekeningen](/banking/transfers/).

## Bank

**Het saldo in Manager komt niet overeen met dat van mijn bank.** Vergelijk `Cleared balance`, niet `Actual balance`, met het afschrift en stem daarna af. Zie [Bankafstemming](/banking/reconciliation/).

**Ik heb een afschrift twee keer geïmporteerd.** Regels met dezelfde datum en hetzelfde bedrag als bestaande, door de bank verwerkte transacties worden overgeslagen, dus meestal komt er niets dubbel in. Zie [Bankafschriften importeren](/banking/import-bank-statements/).

**Hoe leg ik een creditcard vast?** Als een bankrekening op een controlerekening onder het vreemd vermogen. Zie [Bank- en kasrekeningen](/banking/bank-accounts/).

**Hoe leg ik een lening vast?** Het ontvangen geld gaat naar een schuldrekening, niet naar de opbrengsten. Zie [Bijzondere rekeningen](/assets/special-accounts/).

## Verkoop en inkoop

**Een factuur staat nog steeds als onbetaald nadat ik de betaling heb vastgelegd.** De ontvangst is waarschijnlijk op een opbrengstenrekening geboekt. Ze hoort naar `Accounts receivable` → de klant te gaan. Zie [Betaald krijgen](/sales/getting-paid/).

**Een klant heeft vooruitbetaald.** Boek de ontvangst op `Accounts receivable` → de klant. Ze wordt met de volgende factuur van die klant verrekend. Zie [Betaald krijgen](/sales/getting-paid/).

**Hoe betaal ik een klant terug?** Bij een gefactureerde verkoop: een creditnota en daarna een betaling op `Accounts receivable`. Bij een contante verkoop die als ontvangst is vastgelegd: een negatieve ontvangst. Zie [Creditnota's en terugbetalingen](/sales/credit-notes/).

**Hoe krijg ik automatische factuurnummers?** Vink `Automatic reference` aan en stel dit in bij `Form Defaults`, zodat het altijd aanstaat. Zie [Verkoopfacturen](/sales/sales-invoices/).

**Het automatische factuurnummer is naar een enorm getal gesprongen.** Een eerdere factuur heeft een referentie met letters of leestekens erin, zoals “INV2018-45”. Manager leest alleen de cijfers, dus die telt als 201845. Verander die referentie in een gewoon getal. Zie [Lijsten en bulkfuncties](/customize/lists-and-bulk-tools/).

**Hoe zet ik mijn bankgegevens op facturen?** Met een voettekst. Zie [Sjablonen en voetteksten](/customize/themes-and-footers/).

**Kan ik andere bestanden meesturen met een gemailde factuur?** Ja. Voeg ze eerst als bijlage toe aan de factuur en vink ze daarna aan op het e-mailscherm. Zie [E-mail](/customize/email/).

**Kan ik zien of de klant mijn e-mail heeft geopend?** Nee. `Emails` laat zien wat er is verzonden, aan wie en wanneer.

**Kan ik de naam van de klant in een e-mailsjabloon zetten?** Nee. De enige plaatshouder is `{{reference}}`, het nummer van het document. Zie [E-mail](/customize/email/).

**Hoe boek ik een oninbare vordering af?** Zie [Memoriaalboekingen](/accountants/journal-entries/).

**Hoe leg ik een korting vast?** Schakel op de factuur de kortingskolom in. Is de factuur al verstuurd, maak dan een creditnota.

## Voorraad

**Aanwezige hoeveelheid verandert nooit.** Vink `Also acts as delivery note` aan op verkoopfacturen en `Also acts as goods receipt` op inkoopfacturen, of gebruik pakbonnen en goederenontvangsten. Zie [De hoeveelheden die Manager bijhoudt](/inventory/quantities/).

**De kostprijs van de omzet is nul.** Voer `Inventory Cost Correction` uit. Zie [Kostprijs van de voorraad](/inventory/costing/).

**Er staat een saldo op Negatieve voorraad afboeking.** Zie [Voorraadproblemen](/inventory/troubleshooting/).

**Wat is het verschil tussen Aanwezige hoeveelheid en Aantal in eigendom?** Aanwezig is wat fysiek bij jou ligt. In eigendom is wat van jou is. Zie [De hoeveelheden die Manager bijhoudt](/inventory/quantities/).

## Btw

**Er wordt btw bijgeteld terwijl die al in mijn prijzen zit.** Vink op de factuur `Amounts are tax inclusive` aan. Zie [Btw op transacties](/tax/tax-on-transactions/).

**Hoe leg ik de betaling van mijn btw-aanslag vast?** Een betaling op `Tax payable`, zonder btw-tarief. Zie [Btw-rapporten](/tax/tax-reports/).

**Het btw-percentage is veranderd.** Maak een nieuw btw-tarief aan. Wijzig het oude niet. Zie [Btw-tarieven](/tax/tax-codes/).

**Een deel van een uitgave is privé.** Splits de uitgave in twee regels: het zakelijke deel met het btw-tarief, het privédeel zonder, geboekt op de eigenaar. Zie [Btw op transacties](/tax/tax-on-transactions/).

**Ik koop in het buitenland en moet de btw zelf aangeven.** Gebruik een btw-tarief waarbij `Reverse charged` is aangevinkt. Zie [Btw-tarieven](/tax/tax-codes/).

**Een klant heeft minder betaald omdat hij belasting heeft ingehouden.** Leg de inhouding vast op de verkoopfactuur, niet op de ontvangst. Zie [Bronbelasting](/tax/withholding-tax/).

## Salarisadministratie

**Werknemer rekening blijft maar groeien.** Loonbetalingen gaan waarschijnlijk naar een kostenrekening. Ze horen naar `Employee clearing account` → de werknemer te gaan. Zie [Loonstroken](/payroll/payslips/).

**Berekent Manager de loonheffingen?** Nee. Je voert de bedragen zelf in. Zie [Loonstroken](/payroll/payslips/).

## Valuta

**Een saldo in vreemde valuta toont een enorme winst of een enorm verlies.** Een wisselkoers ontbreekt of is omgekeerd ingevoerd. Zie [Valutawinsten en -verliezen](/currencies/gains-and-losses/).

**Hoe factureer ik in een andere valuta?** Stel bij de klant `Currency` in. Zie [Valuta instellen](/currencies/setup/).

## Gegevens

**Hoe maak ik een back-up?** Met `Backup`, rechtsboven in het bedrijf. Zie [Back-up maken en terugzetten](/admin/backup/).

**Ik heb per ongeluk iets verwijderd.** Kijk in `History`. Zie [Historie en updates](/admin/history-and-updates/).

**Hoe stuur ik mijn boekhouding naar mijn accountant?** Met een back-upbestand, of voeg je accountant toe als gebruiker. Zie [Een bedrijf verplaatsen](/admin/moving-data/).

**Kan ik gegevens uit een spreadsheet importeren?** Ja, met `Batch Create`. Zie [Lijsten en bulkfuncties](/customize/lists-and-bulk-tools/).

**Kan ik naar een spreadsheet exporteren?** Ja: met `Copy to clipboard` op elke lijst en elk rapport.

**Kan ik een som in een bedragveld typen?** Ja. Typ `1200/12` of `(40+25)*2` en Manager gebruikt de uitkomst. Zie [Lijsten en bulkfuncties](/customize/lists-and-bulk-tools/).

**Zoeken vindt niets, maar ik weet dat het record er is.** Zoeken kijkt alleen in de getoonde kolommen. Voeg de kolom toe met `Edit columns`. Zie [Lijsten en bulkfuncties](/customize/lists-and-bulk-tools/).


**Manager zegt dat een nieuwere versie nodig is.** Het bestand is opgeslagen met een nieuwere versie. Werk Manager bij. Zie [Historie en updates](/admin/history-and-updates/).

## Kom je er nog niet uit?

Doorzoek deze handleidingen met het zoekvak boven aan de pagina, of stel je vraag op het [forum](https://forum.manager.io).
