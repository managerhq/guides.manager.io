---
title: "Kostprisberegning for lager"
description: "Hvordan Manager beregner, hvad de varer, du har solgt, har kostet dig. Gennemsnitlig kostpris, enhedsomkostninger og den korrigering af lageromkostninger, du skal køre."
sourceHash: "88594c6d35e8"
---
Når du sælger en vare, skal Manager vide, hvad varen har kostet dig, så fortjenesten kan vises. Hvis du har købt den samme vare til forskellige priser over tid, hvilken pris gælder så?

## Gennemsnitlig kostpris

Manager bruger et **glidende vejet gennemsnit**. Alle enheder af en vare behandles som én pulje. Hvert køb lægger sit antal og sin kostpris til puljen. Kostprisen for én enhed er puljens samlede kostpris divideret med dens antal. Hvert salg tager enheder ud til dette gennemsnit.

::: example
Du køber 10 til 5.00 og derefter 10 til 7.00. Du har 20 enheder, der har kostet 120.00, så gennemsnittet er 6.00. Du sælger 8: deres kostpris er 48.00. Du har stadig 12 enheder til 6.00 med en værdi af 72.00.
:::

Prøv det. Køb til forskellige priser, sælg, og hold øje med gennemsnittet.

<div data-widget="average-cost"></div>

Læg mærke til:

- Et køb til en ny pris flytter gennemsnittet for alt, der er på lager.
- Et salg flytter ikke gennemsnittet.
- Salgsprisen har intet med kostprisen at gøre.

## Hvor Manager gemmer kostprisen: enhedsomkostninger

Manager gemmer kostprisen pr. enhed for hver vare som en dateret liste under `Settings` → `Inventory Unit Costs`. Hver post har en `Date`, en `Inventory Item` og en `Unit cost` i din basisvaluta.

Når du sælger en vare, afskriver den eller bruger den i produktion, slår Manager varens enhedsomkostning op **på eller før transaktionens dato** og bruger den seneste. En post gælder, indtil en post med en senere dato afløser den.

| Hvis | Så |
|---|---|
| Varen har en enhedsomkostning på eller før salgsdatoen | Salgets kostpris = antal × denne enhedsomkostning |
| Varen slet ikke har nogen enhedsomkostning | Salgets kostpris = nul. Antallene ændres stadig. Din fortjeneste er for høj, indtil du retter det |

## Korrigering af lageromkostninger

Enhedsomkostninger opdateres **ikke** automatisk, hver gang du køber. Du opdaterer dem ved at køre `Inventory Cost Correction`.

Den gennemgår alle køb, salg, afskrivninger og produktionsordrer for hver vare i datoorden, beregner det glidende gennemsnit på hvert tidspunkt og sammenligner resultatet med de enhedsomkostninger, du har. Derefter viser den dig, hvad den foreslår at ændre.

### Kør den

1. Gå til `Settings` → `Inventory Unit Costs`, og klik på `Inventory Cost Correction`. Eller klik på `Recalculate` over kolonnen `Total cost` på fanen `Inventory Items`.
2. Manager viser vare for vare de enhedsomkostninger, den vil oprette, opdatere eller slette.
3. Lad fluebenet stå ved dem, du godkender, og klik på `Apply Changes`.

Dine rapporter ændres med det samme: vareforbrug, fortjeneste og lagerværdi bruger alle de nye enhedsomkostninger.

### Hvornår du skal køre den

- Før du ser på resultatet for en periode: mindst en gang om måneden.
- Efter at du har indtastet eller rettet køb med en dato i fortiden.
- Efter at du har indtastet produktionsordrer.
- Ved årets udgang, før du låser perioden.

### Hvorfor den ikke er automatisk

En ændring i ét køb kan ændre kostprisen for alle senere salg af varen og for alt, der er fremstillet af den. Hvis det skete i det stille, hver gang du gemmer et dokument, ville tidligere tal flytte sig uden varsel. Når du selv kører den, bestemmer du, hvornår tallene ændres.

Den respekterer [låsedatoen](/accountants/lock-date/): enhedsomkostninger i en låst periode røres ikke.

### Du kan også angive enhedsomkostninger manuelt

`Settings` → `Inventory Unit Costs` → `New Inventory Unit Cost`. Nyttigt til standardkostpriser eller til at give en vare dens første kostpris den dag, du begynder.

## Det samme eksempel med datoer

| Dato | Dokument | Antal | Værdi | Antal i besiddelse | Samlet kostpris | Gennemsnit |
|---|---|--:|--:|--:|--:|--:|
| 1. mar. | Købsfaktura, 10 til 5.00 | +10 | +50.00 | 10 | 50.00 | 5.00 |
| 8. mar. | Købsfaktura, 10 til 7.00 | +10 | +70.00 | 20 | 120.00 | 6.00 |
| 15. mar. | Salgsfaktura, 8 til 12.00 | −8 | −48.00 | 12 | 72.00 | 6.00 |

`Inventory Cost Correction` opretter én enhedsomkostning for varen: 15. marts, 6.00. Salget den 15. marts bogføres så således:

| Konto | Debet | Kredit |
|---|--:|--:|
| Tilgodehavender | 96.00 | |
| Lager - salgsværdi | | 96.00 |
| Lager - kostværdi | 48.00 | |
| Nuværende beholdning | | 48.00 |

Indtil du kører den, har varen ingen enhedsomkostning, og de to sidste linjer er nul.

## Hvad der indgår i kostprisen

| Dokument | Virkning på kostprisen |
|---|---|
| Købsfaktura, betaling eller udgiftsbilag med varen | Lægger linjebeløbet, omregnet til basisvaluta med dokumentets valutakurs, til `Inventory on hand` |
| `Freight-in` på en købsfaktura | Lægger fragt, told og lignende omkostninger til lagervarerne på fakturaen, fordelt i forhold til hver linjes værdi |
| En købslinje med varen og et tomt `Qty` | Lægger beløbet til varens værdi uden at ændre antallet. Se [Fragt, som en anden fakturerer](#freight-billed-by-someone-else) |
| Debetnota | Trækker det returnerede beløb ud |
| Produktionsordre | Den færdige vares kostpris er de brugte materialer plus eventuelle andre omkostninger, du lægger til. Se [Sæt og produktionsordrer](/inventory/kits-and-production/) |
| Udgangsbalance | Antal i besiddelse × den gennemsnitlige kostpris, du indtaster |

Moms, du kan få refunderet, indgår ikke i kostprisen.

### Eksempel på fragt på købsfakturaen

En købsfaktura har to linjer: vare A til 600 og vare B til 400. Fragten er 100. Sæt flueben ved `Freight-in`, og tilføj en linje på 100.

- Kostprisen for vare A bliver 600 + 60 = 660.
- Kostprisen for vare B bliver 400 + 40 = 440.

### Fragt, som en anden fakturerer

`Freight-in` virker kun, når fragten står på samme købsfaktura som varerne. Ofte gør den ikke det: et fragtfirma, en speditør eller toldmyndighederne fakturerer dig særskilt, eller du betaler dem med det samme.

Læg selv disse omkostninger til varerne. På købsfakturaen eller betalingen for fragten:

1. Tilføj en linje, og vælg den lagervare, omkostningen hører til.
2. Ryd feltet `Qty`, så det er tomt.
3. Indtast omkostningen som beløb, og skriv i beskrivelsen, hvad den dækker.

Beløbet lægges til varens værdi i `Inventory on hand`. Antallet ændres ikke, så varens gennemsnitlige kostpris stiger. Tilføj én linje for hver vare, der skal bære en del af omkostningen.

::: example
Du køber 100 enheder til 4.00 hos en leverandør. Et kurerfirma fakturerer dig 20.00 for at levere dem. På kurerfirmaets faktura tilføjer du en linje med varen, uden antal og med 20.00. Varen står nu med 100 enheder, der har kostet 420.00: et gennemsnit på 4.20.
:::

Samme slags linje kan bruges på leverandørens egen faktura i stedet for `Freight-in`, når omkostningen ikke skal fordeles i forhold til værdien. En tung, billig vare bør måske bære mere af fragten end en let, dyr vare. Du bestemmer fordelingen.

De to dokumenter kan have forskellige datoer. Den ekstra omkostning tæller fra fragtdokumentets dato. Kør `Inventory Cost Correction` bagefter.

## Hvornår kostprisen indregnes

Vareforbruget bogføres på **fakturadatoen** (eller indbetalingens dato ved et kontantsalg), ikke på leveringsdatoen. Indtægten og dens kostpris havner i samme periode.

## En udgangsbalance kræver også en enhedsomkostning

En udgangsbalance fastsætter det antal og den værdi, du begynder med. Den opretter ikke en enhedsomkostning. Når du har indtastet udgangsbalancer, skal du enten køre `Inventory Cost Correction`, når du har nogle transaktioner, eller tilføje en enhedsomkostning for hver vare med din startdato som dato og med et beløb, der svarer til varens gennemsnitlige kostpris ved start.

## Feltet Vurderingsmetode

Hver vare har en `Valuation method` med valgmulighederne `First in, first out`, `Weighted average cost` og `Manual`. Feltet angiver, hvilken metode du bruger for varen, og det kan vises som en kolonne. `Inventory Cost Correction` beregner et glidende vejet gennemsnit.

Rapporten `Inventory Costing Calculation Worksheet` kan værdiansætte din ultimobeholdning på en given dato efter enten FIFO-metoden (først ind, først ud) eller vejet gennemsnit. Den er et beregningsværktøj og ændrer ikke dine konti.

## For revisorer og bogholdere

::: accountant
- Systemet er et løbende lagerregnskab. Køb aktiveres på samlekontoen for lager; vareforbruget udgiftsføres på salgsdatoen til den daterede enhedsomkostning.
- Enhedsomkostningen er en tidsserie i stamdata, ikke et lag på transaktionsniveau. Hvis en enhedsomkostningspost ændres eller slettes, beregnes kostprisen på ny for al afgang i dens periode.
- Korrigeringen gennemgår hver vare kronologisk, holder løbende antal og værdi, sætter enhedsomkostningen på hver dag med afgang til værdi ÷ antal og slår ens omkostninger, der følger efter hinanden, sammen. Den itererer, så kæder af produktionsordrer konvergerer.
- Afgang, der ville bringe antallet under nul, får beregnet kostpris, når senere tilgang igen har bragt antallet op på nul eller derover.
- På rapporttidspunktet får enhver vare, der har et antal i besiddelse på nul eller derunder og en restværdi, denne værdi flyttet til `Negative inventory clearing`. Se [Lagerproblemer](/inventory/troubleshooting/).
- `Inventory Value Summary` skal stemme med samlekontiene for lager i balancen.
:::
