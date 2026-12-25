---
title: "Toeslagen voor te late betaling en kortingen voor vroege betaling"
description: "Breng klanten die te laat betalen een toeslag in rekening en beloon klanten die vroeg betalen."
sourceHash: "6f0ed76f5a3a"
---
## Toeslagen voor te late betaling

Een toeslag voor te late betaling is een extra bedrag op een vervallen factuur. In Manager is het een klein, zelfstandig document dat wordt opgeteld bij wat de klant op die factuur schuldig is.

### Instellen

1. Schakel het tabblad `Late Payment Fees` in met `Customize`.
2. Vink op elke factuur waarvoor toeslagen moeten gelden `Late payment fees` aan en vul het maandelijkse percentage in. Wil je dit op elke nieuwe factuur, stel het dan in bij `Form Defaults` voor verkoopfacturen.

### De toeslagen in rekening brengen

Manager voegt niet ongemerkt toeslagen toe. Het berekent welke er verschuldigd zijn en vraagt het aan jou.

1. Open het tabblad `Late Payment Fees`. Zijn er toeslagen verschuldigd, dan toont Manager een melding met het aantal dat klaarstaat.
2. Open de lijst met klaarstaande toeslagen. Elke rij is een vervallen factuur met de toeslag die Manager heeft berekend.
3. Vink aan welke je in rekening wilt brengen en klik op `New Late Payment Fee`.

Zo wordt de toeslag berekend:

- De eerste toeslag is verschuldigd op de dag na de vervaldatum van de factuur.
- Elke volgende toeslag is verschuldigd één maand na de vorige.
- Het bedrag is het openstaande bedrag van de factuur op dat moment, vermenigvuldigd met het maandelijkse percentage.

::: example Toeslag op toeslag
Op een factuur van 100.00 geldt 1.5% per maand. De dag na de vervaldatum stelt Manager een toeslag van 1.50 voor en wordt het openstaande bedrag 101.50. Een maand later is de factuur nog steeds niet betaald, dus de volgende toeslag is 1.5% van 101.50, dat is 1.52. Elke toeslag wordt berekend over wat er openstaat, inclusief eerdere toeslagen.
:::

Details die goed zijn om te weten:

- **Eén toeslag per factuur tegelijk.** Loopt een factuur meerdere maanden achter, dan toont de lijst alleen de eerstvolgende toeslag. Maak die aan en de lijst toont de volgende. Herhaal dit tot er niets meer klaarstaat. Dat is nodig omdat elke toeslag afhangt van de vorige.
- **Korte maanden.** “Eén maand later” volgt de kalender. Na een toeslag met datum 31 oktober volgt 30 november en daarna 30 december.
- **De termijn loopt vanaf de laatste toeslag op de factuur**, ook als je die met de hand hebt ingevoerd. Een handmatige toeslag met de datum van vandaag schuift de volgende automatische toeslag op naar een maand na vandaag.
- **Op een betaalde factuur komt niets meer bij.** De toeslagen stoppen zodra het openstaande bedrag nul is.
- Een factuur die is gemarkeerd als `Closed invoice` levert geen toeslagen meer op.

::: tip Genoegen nemen met minder
Spreek je een lagere toeslag af om een oude factuur betaald te krijgen, verwijder dan de al berekende toeslagen op het tabblad `Late Payment Fees`, voer het afgesproken bedrag met de hand in als één toeslag en haal op de factuur het vinkje bij `Late payment fees` weg, zodat er geen nieuwe meer worden voorgesteld.
:::

Je kunt een toeslag ook met de hand invoeren: `New Late Payment Fee` en daarna `Date`, `Customer`, `Sales Invoice` en `Amount`.

### Wat de toeslag doet

| Rekening | Debet | Credit |
|---|--:|--:|
| Debiteuren (de klant, op die factuur) | 15.00 | |
| Toeslagen te late betaling (opbrengsten) | | 15.00 |

Het openstaande bedrag van de factuur stijgt met de toeslag. De opbrengstenrekening `Late payment fees` wordt door Manager aan je rekeningschema toegevoegd. Je kunt de naam wijzigen of de rekening naar een andere groep verplaatsen onder `Settings` → `Chart of Accounts`.

## Kortingen voor vroege betaling

Een korting voor vroege betaling is een aanbod: betaal binnen een bepaald aantal dagen en betaal minder.

### De korting aanbieden

Vink op de factuur `Early payment discount` aan. Vul de korting in als percentage of als bedrag, en het aantal dagen bij `If paid within`.

Het aanbod wordt op de factuur afgedrukt. In je boekhouding verandert er nog niets, want je weet niet of de klant er gebruik van maakt.

De dagen tellen vanaf de factuurdatum. Een percentage wordt berekend over het factuurtotaal, inclusief btw.

Dit is iets anders dan de kolom `Discount` op de regels. Een regelkorting verlaagt de prijs voor iedereen, en meteen. Een korting voor vroege betaling is voorwaardelijk en geldt voor de hele factuur.

### Als de klant er gebruik van maakt

De klant betaalt het verlaagde bedrag op tijd. Leg de ontvangst vast voor het bedrag dat je werkelijk hebt ontvangen.

Op de factuur staat nu nog een klein bedrag open: de korting. Manager merkt dat de factuur binnen de kortingstermijn is betaald en zet de factuur als klaarstaande korting op het tabblad `Credit Notes`. Open de lijst met klaarstaande kortingen, vink de factuur aan en klik op `New Credit Note`. De creditnota boekt het resterende bedrag weg en verlaagt je opbrengsten met de korting.

De klant komt alleen in aanmerking als uiterlijk op de laatste dag van de termijn alles behalve de korting is betaald. Een kleinere deelbetaling levert de korting niet op.

::: example
Een factuur van 300.00 plus 10% btw komt uit op 330.00 en biedt 5% korting bij betaling binnen 10 dagen. De korting is 16.50.

De klant betaalt 313.50 op dag 8. Je legt een ontvangst van 313.50 vast op de factuur, waarna er 16.50 openstaat. Manager toont de factuur als klaarstaande korting. `New Credit Note` maakt dit aan:

| Rekening | Debet | Credit |
|---|--:|--:|
| Verkopen | 15.00 | |
| Af te dragen BTW | 1.50 | |
| Debiteuren (de klant, op die factuur) | | 16.50 |

De factuur heeft nu de status `Paid in full`.
:::

De creditnota krijgt de datum van de dag waarop je de creditnota aanmaakt. De creditnota gebruikt dezelfde rekeningen en btw-tarieven als de factuurregels en verdeelt de korting daar naar verhouding over, zodat zowel de opbrengsten als de btw dalen.

::: warning Btw over de korting
In de meeste landen verlaagt een korting voor vroege betaling de prijs waarover btw wordt berekend, en dat is wat de creditnota doet. In sommige landen blijft de btw over de volle prijs verschuldigd. Geldt dat voor jou, bewerk dan de creditnota en verwijder het btw-tarief van de regels, zodat de hele korting van de opbrengsten afgaat. Vraag je accountant welke regel van toepassing is.
:::

### Als de klant te laat betaalt

De klant is het volledige bedrag schuldig. Heeft de klant toch het verlaagde bedrag betaald, dan blijft de factuur gedeeltelijk onbetaald. Vraag om betaling van het verschil of maak er met de hand een creditnota voor.
