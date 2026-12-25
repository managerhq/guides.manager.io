---
title: "Btw-tarieven"
description: "Omzetbelasting, btw of GST instellen. Percentages, samengestelde belastingen, verlegde heffing en de rekening waarop de belasting terechtkomt."
sourceHash: "c373a0837853"
---
Als je omzetbelasting, btw of GST in rekening brengt, of de belasting op je inkopen kunt terugvragen, leg je dat in Manager vast met btw-tarieven. Een btw-tarief is een percentage met een naam, dat je op een regel van een transactie zet. Manager rekent dan de btw uit en houdt doorlopend bij wat je de belastingdienst verschuldigd bent.

Als je voor geen enkele belasting van dit soort bent geregistreerd, sla dit onderdeel dan over. Zonder btw-tarieven verschijnen de btw-velden niet.

::: tip Kijk eerst of er een kant-en-klare inrichting is
Open `Extensions` in de bovenste balk. Voor veel landen is er een pakket dat de juiste btw-tarieven voor je aanmaakt, en soms ook rapporten voor de btw-aangifte. Zie [Uitbreidingen](/customize/extensions/).
:::

## Hoe btw in je boekhouding werkt

De btw die je klanten in rekening brengt, is geen opbrengst van jou. Je int die voor de overheid. De btw die je aan leveranciers betaalt, is geen kostenpost als je die kunt terugvragen. Beide komen op één balansrekening, `Tax payable`:

- Btw op verkopen verhoogt wat je verschuldigd bent.
- Btw op inkopen verlaagt het.
- Het saldo is wat je aan de belastingdienst moet betalen, of wat je van de belastingdienst terugkrijgt.

## Een btw-tarief aanmaken

Ga naar `Settings` → `Tax Codes` en klik op `New Tax Code`.

| Veld | Wat je invult |
|---|---|
| `Name` | Wat je ziet als je het tarief kiest, bijvoorbeeld “GST 10%” of “Btw 20% standaard” |
| `Label` | Optioneel. Wat in plaats van de naam op documenten wordt afgedrukt |
| Belastingpercentage | `Zero (0%)`, `Pass-through (100%)` of `Custom %` |
| `Rate` | Bij `Custom %`: het percentage |
| `Account` | Waar de btw naartoe gaat. Laat dit op `Tax payable` staan, tenzij je aparte rekeningen nodig hebt |
| `Reverse charged` | Zie hieronder |
| `Custom sales invoice title`, `Custom credit note title` | Als facturen met dit btw-tarief bijvoorbeeld de kop “Belastingfactuur” moeten hebben |
| `Inactive` | Verbergt een btw-tarief dat je niet meer gebruikt |

### Welke btw-tarieven heb ik nodig?

Maak er één aan voor elke behandeling die je in je btw-aangifte apart moet opgeven. Een gebruikelijke set:

| Btw-tarief | Percentage | Voor |
|---|---|---|
| Standaardtarief | Het tarief van je land | De meeste verkopen en inkopen |
| Verlaagd tarief | Een lager tarief | Goederen en diensten die tegen een verlaagd tarief worden belast |
| Nultarief | `Zero (0%)` | Belast tegen 0%, zoals export. Moet wel worden aangegeven |
| Vrijgesteld | `Zero (0%)` | Vrijgestelde prestaties, als je aangifte om het totaal ervan vraagt |

Een btw-tarief van nul procent berekent geen btw, maar de transactie komt wel in de btw-rapporten. Een regel zonder enig btw-tarief blijft buiten de btw-rapporten. Dat is het verschil tussen “belast tegen 0%” en “heeft niets met btw te maken”.

## Meerdere percentages in één btw-tarief

Op sommige plaatsen worden over dezelfde verkoop twee belastingen geheven, bijvoorbeeld een federale belasting en een belasting van de deelstaat. Kies `Custom %`, daarna `Multiple rates`, en voeg voor elk onderdeel een regel toe met `Name`, `Rate` en `Account`. De percentages worden opgeteld en de rapporten tonen elk onderdeel.

Elk onderdeel wordt afzonderlijk over het regelbedrag berekend. Als de ene belasting over de andere heen wordt geheven, vul dan voor dat onderdeel het effectieve percentage in.

Als de onderdelen aan verschillende instanties of op verschillende data worden betaald, geef dan elk onderdeel zijn eigen schuldrekening. `Summary` toont dan wat je elke instantie verschuldigd bent, en je betaalt elke instantie met een betaling op de eigen rekening van die instantie.

::: example Belasting van staat, county en vervoersdistrict
Over een verkoop heft de staat 4%, de county 1.5% en een vervoersdistrict 0.75%. Eén btw-tarief, “Omzetbelasting 6.25%”, heeft drie onderdelen, die boeken op “Af te dragen omzetbelasting staat”, “Af te dragen omzetbelasting county” en “Af te dragen vervoersbelasting”.

Op verkopen die buiten de county worden geleverd, rust de belasting van de county niet. Maak daarvoor een tweede btw-tarief aan, “Omzetbelasting 4.75%”, met alleen de onderdelen van de staat en het vervoersdistrict, die op dezelfde twee rekeningen boeken.
:::

Maak één btw-tarief aan voor elke combinatie van onderdelen die kan voorkomen. Als het percentage van één onderdeel verandert, maak dan nieuwe btw-tarieven aan met het nieuwe percentage en behoud dezelfde rekeningen.

## Passeren (100%)

Bij `Pass-through (100%)` is het hele regelbedrag btw. Gebruik dit als je alleen btw betaalt, zonder nettobedrag, zoals btw bij invoer die je aan de douane of aan een expediteur betaalt.

## Verlegde heffing

Bij een verlegde heffing koop je iets zonder dat je btw in rekening wordt gebracht en moet je de btw zelf aangeven, alsof je zowel verkoper als koper bent. Dat komt veel voor bij diensten die je uit het buitenland afneemt.

Vink `Reverse charged` aan bij een btw-tarief met `Custom %`. Manager berekent dan de btw en boekt die twee keer: één keer als verschuldigde btw en één keer als terug te vragen btw. De twee vallen in `Tax payable` tegen elkaar weg, het bedrag dat je de leverancier betaalt verandert niet, en beide cijfers komen in je btw-rapporten.

::: example Software uit het buitenland gekocht voor 1,000, met 5% verlegde heffing
| Rekening | Debet | Credit |
|---|--:|--:|
| Computerkosten | 1,000.00 | |
| Af te dragen BTW | 50.00 | |
| Af te dragen BTW | | 50.00 |
| Crediteuren | | 1,000.00 |

Je betaalt de leverancier 1,000. De 50 wordt voor dit btw-tarief twee keer gerapporteerd: als btw op verkopen en als btw op inkopen.
:::

Een btw-tarief van nul procent zou hetzelfde saldo opleveren, maar btw-aangiftes vragen meestal om beide cijfers. Daarvoor dient een btw-tarief met verlegde heffing.

## Forfaitaire regelingen

Bij een forfaitaire regeling breng je klanten het standaardtarief in rekening, maar draag je een lager percentage af aan de belastingdienst, en vraag je geen btw op inkopen terug. Het verschil mag je als opbrengst houden.

Richt dit in als een btw-tarief met `Multiple rates` en twee onderdelen:

| Onderdeel | `Name` | `Rate` | `Account` |
|---|---|--:|---|
| De btw die de klant ziet | Bijvoorbeeld “GST” | 10 | Je btw-rekening |
| Het deel dat je houdt | Leeg laten | -3 | Dezelfde btw-rekening |

De klant krijgt 10% in rekening gebracht. Slechts 7% blijft op de btw-rekening staan. De overige 3% wordt bij de opbrengstrekening op de regel geteld.

::: example Een verkoop van 100 met dit btw-tarief
| Rekening | Debet | Credit |
|---|--:|--:|
| Debiteuren | 110.00 | |
| Verkopen | | 103.00 |
| Af te dragen BTW | | 7.00 |
:::

Beide onderdelen worden berekend over het bedrag exclusief btw. Als je regeling het percentage uitdrukt als deel van het totaal inclusief btw, reken het dan eerst om. Gebruik bij zo'n regeling geen btw-tarief op inkopen: boek ze met de btw in de kosten inbegrepen.

## Aparte btw-rekeningen

Standaard boekt elk btw-tarief op `Tax payable`. Heb je aparte saldi nodig, bijvoorbeeld voor twee verschillende belastingen die je aan twee instanties betaalt, maak dan schuldrekeningen aan in je [rekeningschema](/accountants/chart-of-accounts/) en kies ze bij `Account` in het btw-tarief.

## Btw-tarieven vanzelf laten invullen

Je wilt zelden op elke regel met de hand een btw-tarief kiezen.

| Stel de standaard in bij | Waar | Effect |
|---|---|---|
| Een rekening | `Settings` → `Chart of Accounts` → de rekening → `Autofill` → `Tax Code` | Als je de rekening op een regel kiest, wordt het btw-tarief ingevuld |
| Een voorraadartikel of niet-voorraadartikel | Het artikel → `Autofill` → `Tax Code` | Als je het artikel kiest, wordt het btw-tarief ingevuld |

## Een percentage wijzigen

Als de overheid een tarief wijzigt, **maak dan een nieuw btw-tarief aan** voor het nieuwe percentage en markeer het oude als `Inactive`. Wijzig het percentage van het bestaande btw-tarief niet: dan zou de btw op elke eerdere transactie die het gebruikte opnieuw worden berekend.

Een inactief btw-tarief wordt niet meer aangeboden als je op een regel een btw-tarief kiest. Eerdere transacties behouden het, en je kunt `Inactive` uitvinken als het btw-tarief weer in gebruik komt. Een btw-tarief dat is gebruikt, kan niet worden verwijderd. Als je het oude btw-tarief een andere naam geeft, bijvoorbeeld “GST 10% (tot 2025)”, zijn oude rapporten makkelijker te lezen.

## Verder

- [Btw op transacties](/tax/tax-on-transactions/): bedragen inclusief en exclusief btw.
- [Btw-rapporten](/tax/tax-reports/): de cijfers voor je aangifte, en de btw betalen.
