---
title: "Vaste activa en afschrijving"
description: "Leg apparatuur, voertuigen en gebouwen vast, spreid de kosten over de jaren waarin je ze gebruikt, en verwerk de verkoop of het afdanken ervan."
sourceHash: "60f9b8881bfa"
---
Een vast activum is iets wat het bedrijf koopt om meerdere jaren te gebruiken: een voertuig, een machine, een computer, meubilair, een gebouw. De aanschafprijs is geen kostenpost van het jaar waarin je het koopt. Hij wordt gespreid over de gebruiksduur. Het deel dat elk jaar ten laste van het resultaat komt, heet **afschrijving**.

::: owner
Je koopt een bestelbus voor 20,000 en verwacht hem vijf jaar te gebruiken. Als de volle 20,000 op de winst van dit jaar zou drukken, zou dit jaar er belabberd uitzien en de volgende vier jaren te mooi, terwijl de bus elk jaar even hard heeft gewerkt. Met afschrijving krijgt elk jaar zijn deel.
:::

## De drie rekeningen

| Rekening | Soort | Bevat |
|---|---|---|
| `Fixed assets, at cost` | Activa | Wat je voor de activa hebt betaald |
| `Fixed assets, accumulated depreciation` | Activa (negatief) | Alle afschrijving die tot nu toe is geboekt |
| `Fixed assets - depreciation` | Kosten | De afschrijving die in de periode is geboekt |

**Boekwaarde** = aanschafprijs − cumulatieve afschrijving. Voor dat bedrag staat het activum op de balans.

## 1. Het activum aanmaken

Schakel `Fixed Assets` in via `Customize`. Klik op `New Fixed Asset`.

| Veld | Wat je invult |
|---|---|
| `Item code` | Optioneel: een activanummer |
| `Item name` | Bijvoorbeeld “Bestelbus, ABC-123” |
| `Description` | Optioneel: serienummer, locatie |
| `Depreciation rate` | Procent per jaar. Wordt gebruikt door het werkblad voor afschrijvingen |
| `Division` | Als je divisies gebruikt |
| Controlerekeningen | Als je eigen controlerekeningen hebt aangemaakt, voor de aanschafprijs en voor de cumulatieve afschrijving |
| `Custom depreciation expense account` | Om de afschrijving van dit activum op een andere kostenrekening te boeken |

Er is geen veld voor de aanschafprijs. Die komt uit de transactie waarmee je het activum hebt gekocht.

## 2. De aankoop boeken

Op de betaling of inkoopfactuur voor het activum:

1. Kies op de regel de rekening `Fixed assets, at cost`.
2. Kies het activum in het veld `Fixed asset` dat verschijnt.
3. Vul het bedrag in.

| Rekening | Debet | Credit |
|---|--:|--:|
| Vaste Activa - Aanschafprijs (Bestelbus) | 20,000.00 | |
| Liquide Middelen | | 20,000.00 |

De `Acquisition cost` van het activum staat nu op het tabblad `Fixed Assets`.

Het aanmaken van het activum boekt niets in je rekeningen. Totdat je de aankoop invoert, staat het zonder aanschafprijs op het tabblad `Fixed Assets`. Welk document je gebruikt, hangt af van hoe je hebt betaald:

| Hoe je het hebt gekocht | Boek |
|---|---|
| Meteen betaald vanaf een bank- of kasrekening | Betaling |
| Op rekening bij een leverancier | [Inkoopfactuur](/purchases/purchase-invoices/) |
| Iemand heeft het uit eigen zak betaald | [Onkostendeclaratie](/purchases/expense-claims/) |
| Met een lening die rechtstreeks aan de verkoper is uitbetaald | [Memoriaalboeking](/accountants/journal-entries/): debiteer `Fixed assets, at cost` → het activum, crediteer de leningrekening |

::: note Aflossingen horen niet bij het activum
Als een lening een activum betaalt, maak dan eerst een schuldenrekening voor de lening aan. Aflossingen gaan naar die leningrekening, en de rente naar een kostenrekening. Ze veranderen niets aan de aanschafprijs, de afschrijving of de boekwaarde van het activum.
:::

Latere uitgaven die het activum verbeteren, zoals een nieuwe motor, voeg je op dezelfde manier toe. Reparaties en onderhoud zijn gewone kosten.

Als je het activum al bezat voordat je met Manager begon, vul dan de aanschafprijs en de afschrijving tot dat moment in onder `Settings` → `Starting Balances` → `Fixed Assets`.

## 3. Afschrijving boeken

Manager schrijft niet automatisch af. Je voert de afschrijving zelf in, meestal één keer per jaar of één keer per maand.

Schakel `Depreciation Entries` in. Klik op `New Depreciation Entry`.

| Veld | Wat je invult |
|---|---|
| `Date` | De laatste dag van de periode |
| `Reference`, `Description` | Optioneel |
| Regels | `Fixed asset` en `Amount` voor elk activum |

| Rekening | Debet | Credit |
|---|--:|--:|
| Vaste Activa - Afschrijvingen | 4,000.00 | |
| Vaste Activa - Cumulatieve Afschrijving (Bestelbus) | | 4,000.00 |

Manager telt op wat je invoert. Klik op het tabblad `Fixed Assets` op het bedrag bij `Depreciation` van een activum om elke boeking te zien die ervoor is gemaakt.

::: example Lineair, per maand
Een verpakkingsmachine kost 10,500 en moet 10 jaar meegaan, dat is 120 maanden. Elke maand voer je 10,500 ÷ 120 = 87.50 in.
:::

### Laat Manager het berekenen

`Reports` → `Depreciation Calculation Worksheet` rekent de bedragen voor je uit.

1. Klik op `New Report` en vul de periode in.
2. Voor elk activum toont het de afschrijving die het berekent, de afschrijving die je voor de periode al hebt ingevoerd, en het verschil.
3. Klik op het rapport op `New Depreciation Entry`. Manager vult een afschrijvingsboeking in met de verschillen, gedateerd op de laatste dag van de periode. Controleer de bedragen, pas aan wat nodig is en klik op `Create`.

Het werkblad gebruikt de **degressieve** methode, op basis van de boekwaarde: in elke periode past het het `Depreciation rate` van het activum toe op de boekwaarde aan het begin, naar rato van het aantal dagen. Activa die je tijdens de periode hebt gekocht, worden afgeschreven vanaf de dag van aankoop.

Twee dingen om te weten:

- **Werk in volgorde van datum.** Het werkblad gaat uit van de boekwaarde van elk activum op de eerste dag van de periode. Als de afschrijving voor een eerdere periode nog niet is ingevoerd, is die boekwaarde te hoog, en de uitkomst dus ook. Voer eerdere perioden eerst in.
- **Het percentage geldt per 365 dagen.** De afschrijving per dag is het jaarpercentage ÷ 365, dus een schrikkeljaar komt een heel klein beetje hoger uit dan een gewoon jaar.

### Twee methoden vergeleken

| Methode | Afschrijving per jaar | Verloop |
|---|---|---|
| Lineair | Aanschafprijs × percentage | Elk jaar hetzelfde, tot nul |
| Degressief | Boekwaarde × percentage | Eerst hoger, later lager, nooit helemaal nul |

<div data-widget="depreciation"></div>

Als je lineair afschrijft, of een andere methode gebruikt die je belastingregels voorschrijven, reken de bedragen dan zelf uit en typ ze in de afschrijvingsboeking. Het werkblad is een hulpmiddel, geen verplichting.

## Het tabblad Vaste Activa lezen

| Kolom | Betekenis |
|---|---|
| `Acquisition cost` | Het totaal van wat je hebt betaald |
| `Depreciation` | Cumulatieve afschrijving |
| `Book value` | Aanschafprijs min afschrijving |
| `Status` | `Active` of `Disposed` |

`Reports` → `Fixed Asset Summary` toont aanschafprijs, afschrijving en boekwaarde over een periode: een activaregister.

## 4. Een activum verkopen of afdanken

Als een activum is verkocht, afgedankt, verloren of weggegeven, haal je het van de balans. Anders blijven aanschafprijs en cumulatieve afschrijving groeien met activa die je niet meer hebt.

Doe het in deze volgorde:

1. **Boek de afschrijving** tot aan de datum van afstoting, als dat je beleid is.
2. **Als je het hebt verkocht, boek dan eerst de verkoop.** Voer een ontvangst in (of een verkoopfactuur, als de koper later betaalt) met een datum op of vóór de datum van afstoting. Kies op de regel de rekening `Fixed assets, at cost` en daarna het activum, en vul de verkoopprijs in. Dit verlaagt het bedrag waarvoor het activum in je boeken staat.
3. **Markeer het als afgestoten.** Bewerk het activum, vink `Disposed fixed asset` aan, vul de `Date of disposal` in en klik op `Update`.

Op de datum van afstoting verwijdert Manager alles wat er voor het activum nog staat op `Fixed assets, at cost` en op `Fixed assets, accumulated depreciation`, en boekt het verschil op de kostenrekening `Fixed assets - loss on disposal`. Wil je een andere rekening gebruiken, kies die dan in het veld `Account` dat naast de datum verschijnt.

Omdat de verkoopprijs al van het activum was afgeboekt, is het bedrag dat op `Fixed assets - loss on disposal` terechtkomt de boekwaarde min de verkoopprijs: je verlies op de verkoop. Heb je voor meer dan de boekwaarde verkocht, dan is het een negatieve kostenpost, en dat is een boekwinst. Heb je het activum afgedankt en er niets voor gekregen, dan is het de hele boekwaarde.

::: example
De bestelbus kostte 20,000 en heeft 12,000 aan cumulatieve afschrijving, dus de boekwaarde is 8,000. Je verkoopt hem voor 9,500.

De ontvangst:

| Rekening | Debet | Credit |
|---|--:|--:|
| Liquide Middelen | 9,500.00 | |
| Vaste Activa - Aanschafprijs (Bestelbus) | | 9,500.00 |

De afstoting, geboekt door Manager:

| Rekening | Debet | Credit |
|---|--:|--:|
| Vaste Activa - Cumulatieve Afschrijving (Bestelbus) | 12,000.00 | |
| Vaste Activa - Aanschafprijs (Bestelbus) | | 10,500.00 |
| Vaste activa - Boekverlies desinvestering | | 1,500.00 |

Een creditbedrag van 1,500 op een kostenrekening: een boekwinst van 1,500 op de verkoop.
:::

::: warning Boek de verkoop voordat je het vakje aanvinkt
Een afgestoten activum kun je niet meer kiezen op nieuwe transacties, en alleen bedragen met een datum op of vóór de datum van afstoting tellen mee in de afstoting. Heb je het activum al afgestoten, haal dan het vinkje weg, voer de verkoop in en zet het vinkje terug, of boek de ontvangst rechtstreeks op `Fixed assets - loss on disposal`. De winst komt in beide gevallen op hetzelfde uit.
:::

`Reports` → `Fixed Asset Summary` toont het hele verhaal over een periode. Per activum staan aankopen onder `Acquisition cost`, een verkoop die je zoals hierboven hebt geboekt onder `Consideration received`, en de bedragen die bij de afstoting zijn verwijderd onder `Profit (loss)`. Een verkoop die rechtstreeks op `Fixed assets - loss on disposal` is geboekt, staat niet in dit rapport, omdat ze niet op het activum is geboekt.

Een afgestoten activum blijft op het tabblad `Fixed Assets` staan met de status `Disposed`, en de historie blijft bewaard.

## De volledige aanschafprijs in het eerste jaar afschrijven

Volgens sommige belastingregels mag je de volledige aanschafprijs van een activum aftrekken in het jaar van aankoop. Maak het activum dan toch aan en boek de aankoop zoals hierboven. Voer daarna een afschrijvingsboeking in voor de hele aanschafprijs. Het activum blijft in je register staan met een boekwaarde van nul, en dat is precies de bedoeling: je bezit het nog steeds, en als je het later verkoopt, is de verkoopprijs boekwinst.

Als zulke regels eisen dat het activum een aantal jaren in gebruik blijft, houd dat dan bij met [eigen velden](/customize/custom-fields/) op vaste activa, bijvoorbeeld de datum van ingebruikname, de gebruikte methode en de datum waarop de termijn afloopt. Als je ze als kolommen toont, wordt het tabblad `Fixed Assets` een register dat je kunt raadplegen voordat je iets afstoot.

## Zaken van geringe waarde

De meeste bedrijven hanteren een drempelbedrag waaronder een aankoop gewoon als kosten wordt geboekt, ook als het ding jaren meegaat: een nietmachine, een stoel. Je belastingregels kunnen dit drempelbedrag voor je vastleggen.
