---
title: "Beginsaldi"
description: "Hoe je een bestaand bedrijf in Manager onderbrengt. Een begindatum kiezen en invoeren wat je op die dag bezat en schuldig was."
sourceHash: "54928ee58f72"
---
Een gloednieuw bedrijf heeft niets om in te brengen: sla deze handleiding over. Een bedrijf dat al bestaat, heeft banksaldi, onbetaalde facturen, voorraad, apparatuur en schulden op de dag dat het Manager gaat gebruiken. Dat zijn de beginsaldi.

## Kies een begindatum

Kies de dag vanaf wanneer elke transactie in Manager wordt ingevoerd. De eerste dag van een boekjaar is het makkelijkst, omdat je de cijfers dan uit de eindbalans van vorig jaar kunt overnemen. De eerste dag van een willekeurige maand kan ook.

Je beginsaldi zijn de saldi **aan het einde van de dag ervoor**.

Manager heeft geen veld voor de begindatum. Beginsaldi worden simpelweg vóór elke gedateerde transactie geplaatst. Je houdt je aan je begindatum door geen gewone transacties in te voeren met een datum ervoor.

## Waar je beginsaldi invoert

Ga naar `Settings` → `Starting Balances`. Het scherm toont een onderdeel voor elk soort rekening dat een beginsaldo kan hebben. Open een onderdeel en klik op `New Starting Balance`.

| Onderdeel | Wat je invoert |
|---|---|
| `Bank and Cash Accounts` | De rekening en het `Cleared balance`: het saldo op het bankafschrift bij de start |
| `Sales Invoices` | Voor een factuur die vóór de start gedeeltelijk was betaald: de factuur en de `Partial payment` |
| `Purchase Invoices` | Hetzelfde, voor facturen van leveranciers |
| `Inventory Items` | Aantallen en `Average cost` per artikel |
| `Fixed Assets` | `Acquisition cost` en `Accumulated depreciation` per activum |
| `Intangible Assets` | Aanschafwaarde en cumulatieve afschrijving |
| `Investments` | Aantal en `Market price` |
| `Employees` | Of het saldo `Debit` of `Credit` is, en het bedrag |
| `Capital Accounts` | `Debit` of `Credit`, en het bedrag |
| `Special Accounts` | `Debit` of `Credit`, en het bedrag |
| `Balance Sheet Accounts` | Voor rekeningen die je zelf hebt aangemaakt: `Debit` of `Credit`, en het bedrag |
| `Exchange Rates` | De koers van elke vreemde valuta bij de start |

Opbrengsten- en kostenrekeningen hebben geen beginsaldi. Ze beginnen op nul.

::: tip Debet of credit?
Bezittingen staan debet. Schulden en eigen vermogen staan credit. Een lening die je moet aflossen is dus credit. Loon dat je een werknemer schuldig bent is credit. Geld dat een werknemer jou schuldig is, is debet.
:::

## Bankrekeningen

Vul in `Cleared balance` het saldo in dat op het bankafschrift staat aan het einde van de dag vóór je begindatum.

Als cheques die je had uitgeschreven of stortingen die je had gedaan nog niet op het afschrift stonden, voer ze dan elk in als een gewone betaling of ontvangst, met de datum waarop ze zijn uitgeschreven of gedaan, en laat ze op lopend staan. Zie [Bankafstemming](/banking/reconciliation/).

Kijk ter controle op het tabblad `Bank and Cash Accounts`. `Cleared balance` moet gelijk zijn aan het afschrift en `Actual balance` aan het saldo in je oude boekhouding; `Pending deposits` en `Pending withdrawals` verklaren het verschil.

## Klanten en leveranciers

Een klant heeft niet één “beginsaldo”. Manager moet weten welke facturen onbetaald zijn, zodat betalingen kunnen worden afgeletterd en rekeningoverzichten en ouderdomsanalyses kloppen.

1. Maak elke factuur die bij de start onbetaald was aan op het tabblad `Sales Invoices`, met haar **oorspronkelijke** factuurdatum, vervaldatum en referentie.
2. Was een factuur gedeeltelijk betaald, ga dan naar `Settings` → `Starting Balances` → `Sales Invoices`, klik op `New Starting Balance`, kies de factuur en vul het al ontvangen bedrag in bij `Partial payment`.

Doe hetzelfde voor leveranciers met `Purchase Invoices`.

Een klant die jou vooruit had betaald, of aan wie je nog een bedrag moest terugbetalen, voer je in als een creditnota.

::: warning Oude facturen en de winst van dit jaar
Een factuur met een datum vóór je begindatum draagt haar opbrengst op die eerdere datum. Als je tabblad `Summary` de hele looptijd toont, zit die opbrengst in het winstcijfer. Stel de periode van het overzicht in op je huidige boekjaar om haar buiten beschouwing te laten: klik op het tabblad `Summary` op `Edit`, vink `Show balances for specified period` aan en stel de datums in. Zie [Het tabblad Overzicht](/reports/summary/).
:::

## Voorraad

Voor elk artikel, in `Settings` → `Starting Balances` → `Inventory Items`:

1. Kies het `Inventory Item`.
2. Vink `Qty on hand` aan en vul het aantal op elke locatie in.
3. Had je goederen gekocht die nog niet waren aangekomen, vink dan `Qty to receive` aan en vul ze per leverancier in. Had je goederen verkocht die je nog niet had afgegeven, vink dan `Qty to deliver` aan en vul ze per klant in.
4. Vul de `Average cost` per eenheid in. Manager toont `Qty owned` en `Total cost`.

Voeg daarna eenheidskosten toe voor het artikel, zodat je eerste verkopen een kostprijs meekrijgen: zie [Kostprijs van de voorraad](/inventory/costing/).

::: warning Oude facturen verplaatsen ook voorraad
Een onbetaalde factuur die je met haar oorspronkelijke datum invoert, telt nog steeds haar voorraadartikelen mee. Een oude verkoopfactuur haalt haar eenheden uit de voorraad en een oude inkoopfactuur voegt haar eenheden aan de voorraad toe, boven op het beginsaldo. Het beginaantal van een artikel is dus het aantal **vóór** die facturen:

- tel de eenheden op oude onbetaalde verkoopfacturen op bij wat je hebt geteld, en
- laat de eenheden op oude onbetaalde inkoopfacturen weg.

Waren de goederen al afgegeven of ontvangen, vink dan op de oude factuur `Also acts as delivery note` of `Also acts as goods receipt` aan. Controleer daarna of `Qty on hand` op het tabblad `Inventory Items` gelijk is aan wat er op je begindatum werkelijk op de plank lag.
:::

## Vaste activa

Maak elk activum eerst aan op het tabblad `Fixed Assets`. Vul daarna onder `Starting Balances` → `Fixed Assets` de oorspronkelijke `Acquisition cost` in en de `Accumulated depreciation` tot aan de begindatum. Het verschil is de boekwaarde.

## Al het andere op de balans

Leningen, verschuldigde belasting, nog te betalen kosten, vooruitbetalingen: maak de rekening aan in het rekeningschema en vul daarna het saldo in onder `Balance Sheet Accounts`.

Voor `Tax payable` is het het eenvoudigst om wat je de belastingdienst bij de start schuldig was als creditbedrag op die rekening in te voeren.

## Hoe het in evenwicht blijft

Elk beginsaldo boekt zijn tegenpost automatisch op `Retained earnings`. Je voert nooit een sluitpost in en er is niets “uit balans” terwijl je halverwege bent.

Wanneer je alles hebt ingevoerd, is `Retained earnings` gelijk aan de activa min de schulden min het kapitaal van de eigenaren bij de start, en zo hoort het ook.

## Controleer je werk

1. Open `Reports` → `Balance Sheet` en maak een rapport aan met als datum de dag vóór je begindatum.
2. Vergelijk het regel voor regel met de eindbalans uit je oude systeem.
3. Vergelijk het totaal van `Accounts receivable` met je oude lijst van onbetaalde facturen aan klanten, en `Accounts payable` met de onbetaalde facturen van leveranciers.

Wijkt `Retained earnings` af van het oude systeem, dan ontbreekt er iets, is er iets aan de verkeerde kant ingevoerd, of was de oude balans niet in evenwicht. Zoek de oorzaak en verbeter dat beginsaldo. Boek geen correctie op `Retained earnings` om de cijfers kloppend te maken: dat verbergt de fout en laat een andere rekening onjuist achter.

## Als je oude systeem een proefbalans kan exporteren

Gebruik die als je controlelijst. Elke balansregel erop moet via een van de bovenstaande onderdelen in Manager terechtkomen. De regels van de winst- en verliesrekening op een proefbalans per jaareinde zitten al in de niet uitgekeerde winst en worden niet ingevoerd.

Als je in de loop van een jaar begint en de opbrengsten en kosten van dit jaar tot nu toe in Manager wilt hebben, voer dan ofwel de transacties sinds het begin van het jaar in, ofwel boek één memoriaalboeking met als datum de dag vóór je begindatum, met de cumulatieve totalen van elke opbrengsten- en kostenrekening tot die dag en `Retained earnings` als tegenrekening.
