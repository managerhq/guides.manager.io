---
title: "Betaald krijgen"
description: "Leg de betaling van een klant vast op een factuur. Deelbetalingen, één betaling voor meerdere facturen, aanbetalingen en hoe Manager betalingen zelf toewijst."
sourceHash: "1d26f8855b38"
---
Als een klant een factuur betaalt, leg je een ontvangst vast. De ontvangst gaat naar `Accounts receivable`, niet naar een verkooprekening: de verkoop is al meegeteld toen je de factuur uitreikte. Als je de ontvangst nog eens als verkoop vastlegt, telt de verkoop dubbel.

## De snelle manier

1. Open de factuur met `View`.
2. Klik op `Copy to` → `New Receipt`.
3. Manager vult de klant, de rekening, de factuur en het openstaande bedrag in. Stel de `Date` in, kies de rekening bij `Received in` en wijzig het bedrag als het om een deelbetaling gaat.
4. Klik op `Create`.

## De lange manier

Op een nieuwe ontvangst:

1. `Paid by`: `Customer`, en kies de klant.
2. Op de regel, `Account`: `Accounts receivable`.
3. Er verschijnen nog twee velden. `Customer`: kies de klant. `Invoice`: kies de factuur, of laat `Automatic` staan.
4. Vul het bedrag in.

## Wat het in je boekhouding doet

| Rekening | Debet | Credit |
|---|--:|--:|
| Liquide Middelen (de bankrekening) | 1,100.00 | |
| Debiteuren (de klant) | | 1,100.00 |

De winst verandert niet.

## Deelbetalingen

Vul het bedrag in dat je werkelijk hebt ontvangen. De factuur houdt de status `Coming due` of `Overdue`, met een lager bedrag bij `Balance due`. Leg de volgende betaling op dezelfde manier vast.

## Eén betaling voor meerdere facturen

Je kunt:

- voor elke factuur een regel toevoegen, elk met `Accounts receivable`, de klant, de factuur en het bedrag voor die factuur; of
- één regel gebruiken, `Invoice` op `Automatic` laten staan en Manager het geld laten verdelen.

Vanuit een rapport `Customer Statements (Unpaid Invoices)` maakt `Copy to` → `New Receipt` een ontvangst aan met één regel voor elke onbetaalde factuur.

## Automatisch toewijzen

Als er geld op een klant wordt gecrediteerd zonder dat er een factuur wordt genoemd, wijst Manager het voor je toe:

1. Het neemt de onbetaalde facturen van de klant op volgorde van **vervaldatum**, de vroegste eerst. Facturen die op dezelfde dag vervallen, gaan op volgorde van referentie.
2. Het betaalt de eerste af en neemt wat overblijft mee naar de volgende.
3. Wat er over is als alle facturen zijn betaald, blijft als tegoed op de rekening van de klant staan en wordt met de volgende factuur verrekend.

Als je op de regel een factuur noemt, gaat dat voor dat bedrag hiervoor in de plaats.

Probeer het uit. De klant hieronder heeft drie onbetaalde facturen. Vul een ontvangen bedrag in en kijk waar het terechtkomt. Gebruik daarna de knop “+ … toevoegen” bovenaan om op de ontvangstregel een factuur te noemen.

<div data-widget="allocation"></div>

Dezelfde toewijzing geldt voor creditnota's waarbij geen factuur is gekozen, en aan de inkoopkant voor betalingen die je aan leveranciers doet.

::: tip Wanneer je de factuur noemt
Laat het automatisch gaan als de klant gewoon betaalt wat er openstaat, het oudste eerst. Noem de factuur als de klant je vertelt welke factuur wordt betaald, vooral als de klant een oudere betwist.
:::

## Aanbetalingen en vooruitbetalingen

Een klant betaalt voordat je hebt gefactureerd.

1. Leg de ontvangst vast op `Accounts receivable` → de klant. Er is geen factuur om te kiezen.
2. De `Status` van de klant wordt `Overpaid` en het saldo is negatief: je bent de klant goederen schuldig, of het geld terug.
3. Als je de factuur uitreikt, wordt de aanbetaling er automatisch mee verrekend.

Tot dat moment is het geld geen opbrengst. Het staat op je bankrekening, maar je bent het de klant schuldig.

Waar je op moet letten:

- **Kies niets bij `Item`** op de regel van de aanbetaling, ook niet als de aanbetaling voor goederen is. Met een artikel zou je een verkoop vastleggen. De verkoop wordt later vastgelegd, door de factuur.
- **Btw.** Op een aanbetaling staat meestal niets bij `Tax Code`, omdat er nog niets is geleverd. Sommige belastingdiensten belasten aanbetalingen wel bij ontvangst. Ga na welke regel bij jou geldt.
- **Iemand anders betaalt de aanbetaling.** Zet `Paid by` op `Other` en typ de naam van de betaler. Op de regel `Accounts receivable` kun je dan elke klant kiezen.
- **De aanbetaling wordt alleen door een factuur gebruikt.** Leg je de verkoop later vast als een gewone ontvangst op een opbrengstenrekening, dan blijft de aanbetaling onaangeroerd op de rekening van de klant staan. Maak een factuur voor de verkoop en leg daarop een ontvangst vast voor het deel dat de aanbetaling niet dekte.
- **De klant heeft oudere onbetaalde facturen.** Een aanbetaling die je zo vastlegt, wordt eerst daarmee verrekend, de oudste vervaldatum eerst, en dat is misschien niet wat jullie hebben afgesproken. Wil je dat voorkomen, houd de aanbetaling dan buiten `Accounts receivable`, zoals hierna beschreven.

### Een aanbetaling apart houden

Mag een aanbetaling niet door andere facturen worden opgeslokt, of wil je aanbetalingen als apart bedrag op de balans zien, zet de aanbetaling dan op een [bijzondere rekening](/assets/special-accounts/).

1. Maak een bijzondere rekening aan voor de aanbetaling van de klant, in een controlerekening onder het vreemd vermogen, zoals “Ontvangen aanbetalingen van klanten”.
2. Leg de ontvangst vast op die bijzondere rekening in plaats van op `Accounts receivable`. De facturen van de klant blijven onbetaald en de bijzondere rekening toont wat je onder je hebt.
3. Als je de opdracht factureert, voeg dan aan de factuur een regel toe voor dezelfde bijzondere rekening, met de aanbetaling als negatief bedrag. Het factuurtotaal is wat de klant nog moet betalen, en de bijzondere rekening staat weer op nul.

::: example
Een klant met twee onbetaalde facturen betaalt 5,000 aan als aanbetaling op een nieuwe order. Vastgelegd op `Accounts receivable` zou de 5,000 de twee oude facturen afbetalen. Vastgelegd op de bijzondere rekening blijven de oude facturen openstaan. De order wordt later gefactureerd voor 12,000, met een tweede regel van −5,000 op de bijzondere rekening, zodat de factuur om 7,000 vraagt.
:::

Dit is optioneel. Voor de meeste bedrijven is de eenvoudige manier hierboven voldoende.

## Te veel betaald

Betaalt een klant meer dan er openstaat, leg dan vast wat je hebt ontvangen. Het meerdere blijft als tegoed op de rekening van de klant staan. Laat het staan voor de volgende factuur of [betaal het terug](/sales/credit-notes/).

## Als de toewijzing je verrast

### Een nieuwe factuur is al gedeeltelijk betaald

Je maakt een factuur aan en het bedrag bij `Balance due` is meteen lager dan het totaal. De klant had een tegoed op de rekening, en Manager heeft het gebruikt. Meestal klopt dat: je hoort een klant niet om geld te vragen dat je al hebt.

Had je geen tegoed verwacht, zoek dan uit waar het vandaan komt:

1. Klik op het bedrag bij `Balance due` van de factuur. De lijst toont welke ontvangst of creditnota ermee is verrekend.
2. Klik voor het volledige beeld op het bedrag bij `Accounts receivable` van de klant op het tabblad `Customers`, of maak voor de klant een rapport `Customer Statements (Transactions)` aan.

De gebruikelijke oorzaken:

| Oorzaak | Oplossing |
|---|---|
| De klant heeft echt te veel of vooruit betaald | Niets. Dit is juist |
| Een ontvangst is op de verkeerde klant vastgelegd | Bewerk de ontvangst en kies de juiste klant |
| Een ontvangst of creditnota die voor één factuur bedoeld was, is op `Automatic` blijven staan, en die factuur was niet de oudste | Bewerk de ontvangst of creditnota en kies de factuur |

### Een factuur toont `Overpaid`

Er is meer met de factuur verrekend dan het totaal ervan, dus het bedrag bij `Balance due` is negatief. Klik op het bedrag bij `Balance due` om alles te zien wat ermee is verrekend, en bewerk daarna de transactie die niet klopt.

| Oorzaak | Oplossing |
|---|---|
| De klant heeft meer betaald dan de factuur | Bewerk de ontvangst en splits die in twee regels: het factuurbedrag met de factuur gekozen, en de rest met `Invoice` op `Automatic`. De rest gaat naar de andere onbetaalde facturen van de klant of blijft als tegoed staan |
| Een ontvangst noemt de verkeerde factuur | Bewerk de ontvangst en kies de juiste |
| Een creditnota noemt een factuur die al betaald was | Er is niets mis met het saldo van de klant. Wil je dat het tegoed naar andere facturen kan gaan, bewerk dan de creditnota en maak `Sales Invoice` leeg |
| Je hebt op een ontvangst een factuur genoemd en de klant bedoelde een andere | Zie het voorbeeld |

::: example De verkeerde factuur noemen
Een klant heeft twee onbetaalde facturen: een oudere van 5,000 en een nieuwere van 150.

1. De klant betaalt 150 zonder te zeggen waarvoor. Je legt het vast op de oudere factuur, waarop nu 4,850 openstaat.
2. De klant betaalt 5,000 en zegt dat het voor de oudere factuur is. Je legt het zo vast.

De oudere factuur is nu `Overpaid` met 150 en op de nieuwere staat nog 150 open, terwijl de klant niets meer schuldig is. De eerste ontvangst was de fout. Bewerk die en maak het veld `Invoice` leeg. Manager verplaatst de 150 naar de factuur die het nog nodig heeft, en beide tonen `Paid in full`.
:::

Een factuur met `Overpaid` betekent niet dat het totaal van de klant niet klopt. Het bedrag bij `Accounts receivable` van de klant is in beide gevallen hetzelfde. Het betekent dat het geld bij het verkeerde document staat. Ruim dit op voordat je rekeningoverzichten verstuurt.

## Betaling met iets anders dan geld

| Situatie | Hoe je het vastlegt |
|---|---|
| De klant heeft goederen teruggestuurd of je hebt een verlaging afgesproken | Een [creditnota](/sales/credit-notes/) |
| De klant heeft belasting op de betaling ingehouden | [Bronbelasting](/tax/withholding-tax/) |
| Je bent dezelfde partij als leverancier geld schuldig en jullie spreken af te verrekenen | Een memoriaalboeking: debet `Accounts payable` → leverancier, credit `Accounts receivable` → klant |
| De schuld wordt nooit betaald | Boek de vordering af: zie [Memoriaalboekingen](/accountants/journal-entries/) |
| De bank heeft kosten van de betaling afgehouden | Twee regels op de ontvangst: `Accounts receivable` voor het volledige factuurbedrag, en een negatieve regel op een kostenrekening voor bankkosten voor het ingehouden bedrag |

## Betalingen die via een bankimport binnenkomen

Als je een bankafschrift importeert, komt de betaling van een klant binnen als niet-gecategoriseerde ontvangst. Categoriseer die op `Accounts receivable` → de klant. Een [bankregel](/banking/bank-rules/) kan dit doen voor klanten die regelmatig betalen.

## Controleren wie er heeft betaald

- Tabblad `Sales Invoices`: sorteer op `Status` of `Days overdue`.
- Tabblad `Customers`: de kolom `Accounts receivable`.
- `Reports` → `Aged Receivables`.
