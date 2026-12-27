---
title: "Hvad hver transaktion bogfører"
description: "Opslag: de debet- og kreditposter, Manager udleder af hver type dokument, inklusive virkningerne på moms, lager og fremmedvaluta."
sourceHash: "68c539744401"
---
Manager gemmer dokumenter og udleder hovedbogen af dem. Denne side viser, hvad hvert dokument bogfører. Brug den til at forudsige virkningen af et dokument, til at forklare et tal, eller når du skriver software, der opretter dokumenter gennem [API'et](/admin/api/).

Konventioner:

- **D** står for debet, **K** for kredit.
- Bogføringerne dateres på dokumentets dato, medmindre andet er angivet.
- »Linjens konto« betyder den konto, der er valgt på linjen, eller den konto, der følger af varen på linjen.
- Samlekonti bogføres altid sammen med deres underkonto: kunden, leverandøren, medarbejderen, aktivet og så videre.
- Beløb omregnes til basisvaluta med dokumentets valutakurs.

## Dokumenter, der ikke bogfører noget

De registrerer hensigter eller fysiske bevægelser. De påvirker aldrig en kontosaldo.

| Dokument | Virkning |
|---|---|
| Salgstilbud, indkøbstilbud | Ingen |
| Salgsordre | `Qty reserved` |
| Indkøbsordre | `Qty on order` |
| Følgeseddel | `Qty on hand` ned. `Qty to deliver` ned, eller `Qty to invoice` op, hvis varerne endnu ikke er faktureret |
| Varemodtagelse | `Qty on hand` op. `Qty to receive` ned, eller `Qty awaiting invoice` op, hvis varerne endnu ikke er faktureret |
| Lageroverførsel | `Qty on hand` flyttes mellem lagerlokationer |

Se [De antal, Manager holder styr på](/inventory/quantities/).

## Bank og kontanter

### Indbetaling

| | Konto |
|---|---|
| D | Bank- eller kontantkontoen (under `Cash & cash equivalents`), med totalen |
| K | Linjens konto, med hver linjes nettobeløb |
| K | Momskodens konto (normalt `Tax payable`), med momsen på hver linje |

Yderligere virkninger:

- En linje med en lagervare er et kontantsalg: den bogfører også det postpar for vareforbrug, der er vist under Salgsfaktura, og nedsætter `Qty on hand` og `Qty owned`.
- En linje uden konto bogføres på `Suspense`.
- Med `Fixed total` bogføres enhver forskel mellem totalen og linjerne på `Suspense`.

### Betaling

| | Konto |
|---|---|
| D | Linjens konto, med hver linjes nettobeløb |
| D | Momskodens konto, med momsen på hver linje |
| K | Bank- eller kontantkontoen, med totalen |

En linje med en lagervare debiterer `Inventory on hand` og øger `Qty on hand` og `Qty owned`.

### Intern konto overførsel

| | Konto |
|---|---|
| D | Den bankkonto, pengene går ind på |
| K | Den bankkonto, der betales fra |

De to bankkonti bogføres direkte. Kontoen `Inter Account Transfers` bruges kun, når en overførsel registreres som en betaling og en indbetaling (i Manager: »Kvittering«) hver for sig, begge konteret på den: se [Overførsler mellem konti](/banking/transfers/).

### Bankafstemning

Bogfører intet. Den sammenligner saldoen på et kontoudtog med de afstemte transaktioner.

## Salg

### Salgsfaktura

| | Konto |
|---|---|
| D | `Accounts receivable` (kunden, denne faktura), med totalen |
| K | Linjens konto, med hver linjes nettobeløb. For en lagervare: `Inventory - sales` eller varens tilpassede indtægtskonto |
| K | Momskodens konto, med momsen |

For hver linje med en lagervare desuden:

| | Konto | Beløb |
|---|---|---|
| D | `Inventory - cost` eller varens tilpassede udgiftskonto | Antal × varens enhedsomkostning på fakturadatoen |
| K | `Inventory on hand` | Det samme |

Valgmuligheder:

| Valgmulighed | Bogføring |
|---|---|
| `Rounding` | Afrundingsdifferencen på `Rounding expense` |
| `Withholding tax` | D `Withholding tax receivable` (kunden), K `Accounts receivable`, med det tilbageholdte beløb |

Antal: `Qty owned` ned. `Qty to deliver` op, eller `Qty on hand` ned, hvis der er sat flueben i `Also acts as delivery note`. Hvis varerne blev leveret før fakturaen, går `Qty to invoice` ned, og `Qty to deliver` ændres ikke.

### Kreditnota

Det omvendte af en salgsfaktura.

| | Konto |
|---|---|
| D | Linjens konto, netto |
| D | Momskodens konto, moms |
| K | `Accounts receivable` (kunden; den valgte faktura eller automatisk matchet) |

For lagervarer: D `Inventory on hand`, K `Inventory - cost`, til enhedsomkostningen på kreditnotaens dato.

### Rykkergebyr

| | Konto |
|---|---|
| D | `Accounts receivable` (kunden, fakturaen) |
| K | `Late payment fees` |

### Fakturerbar tid

| Hvornår | D | K |
|---|---|---|
| Indtastet | `Billable time` (kunden) | `Billable time - movement` |
| Faktureret, på fakturadatoen | `Billable time - movement` | `Billable time` (kunden) |
| | (og fakturalinjen krediterer `Billable time - invoiced`) | |
| Afskrevet, på afskrivningsdatoen | `Billable time - movement` | `Billable time` (kunden) |

### Kvittering for kildeskat

| | Konto |
|---|---|
| D | `Withholding tax` |
| K | `Withholding tax receivable` (kunden) |

## Køb

### Købsfaktura

| | Konto |
|---|---|
| D | Linjens konto, netto. For en lagervare: `Inventory on hand` |
| D | Momskodens konto, moms |
| K | `Accounts payable` (leverandøren, denne faktura), med totalen |

Valgmuligheder:

| Valgmulighed | Bogføring |
|---|---|
| `Freight-in` | Fragtbeløbet lægges til lagerlinjerne i forhold til deres værdi |
| `Withholding tax` | D `Accounts payable`, K `Withholding tax payable` (leverandøren) |

Antal: `Qty owned` op. `Qty to receive` op, eller `Qty on hand` op, hvis der er sat flueben i `Also acts as goods receipt`. Hvis varerne blev modtaget før fakturaen, går `Qty awaiting invoice` ned, og `Qty to receive` ændres ikke.

### Debetnota

Det omvendte af en købsfaktura: D `Accounts payable`; K linjens konto eller `Inventory on hand`; K moms.

### Udgiftsbilag

| | Konto |
|---|---|
| D | Linjens konto, netto |
| D | Momskodens konto, moms |
| K | Afhænger af `Paid by`: en medarbejder → `Employee clearing account`; en kapitalkonto → `Capital Accounts`; en betaler af udgiftsbilag → `Expense claims` |

## Løn

### Lønseddel

| | Konto | Beløb |
|---|---|---|
| D | Hver lønarts udgiftskonto | Løn |
| K | Hver fradragsarts konto | Fradrag |
| K | `Employee clearing account` (medarbejderen) | Nettoløn = løn − fradrag |
| D | Hver bidragsarts udgiftskonto | Bidrag |
| K | Hver bidragsarts gældskonto | Bidrag |

## Aktiver

### Afskrivningspostering

| | Konto |
|---|---|
| D | `Fixed assets - depreciation` eller aktivets tilpassede udgiftskonto |
| K | `Fixed assets, accumulated depreciation` (aktivet) |

### Afskrivningspost for immaterielle aktiver

| | Konto |
|---|---|
| D | `Intangible assets - amortization` |
| K | `Intangible assets, accumulated amortization` (aktivet) |

### Afhændelse af et anlægsaktiv eller immaterielt aktiv

Ikke et dokument: den følger af, at du sætter flueben i afkrydsningsfeltet for afhændelse på aktivet. På afhændelsesdatoen:

| | Konto | Beløb |
|---|---|---|
| D | Akkumulerede afskrivninger (aktivet) | Akkumulerede afskrivninger |
| D | `Fixed assets - loss on disposal` eller den valgte konto | Bogført værdi |
| K | `Fixed assets, at cost` (aktivet) | Kostpris |

Salgsprovenu, der er registreret på aktivets kostpriskonto og dateret på eller før afhændelsesdatoen, nedsætter det beløb, der går til tab ved afhændelse. Se [Anlægsaktiver](/assets/fixed-assets/).

## Lager

### Lagerafskrivning

| | Konto | Beløb |
|---|---|---|
| D | Den valgte afskrivningskonto (standard: udgiftskontoen for lagerafskrivninger) | Antal × enhedsomkostning på den dato |
| K | `Inventory on hand` | Det samme |

### Produktionsordre

| | Konto | Beløb |
|---|---|---|
| K | `Inventory on hand`, for hvert materiale | Antal × enhedsomkostning |
| K | Hver tilføjet konto for omkostninger uden for lageret | Det indtastede beløb |
| D | `Inventory on hand`, for den færdige vare | Summen af ovenstående |

### Enhedsomkostning

Enhver »enhedsomkostning« ovenfor er varens post under `Settings` → `Inventory Unit Costs` med den seneste dato på eller før transaktionsdatoen. Findes der ingen post, er kostprisen nul. Se [Kostprisberegning for lager](/inventory/costing/).

## Postering

Præcis de debet- og kreditbeløb, der er indtastet, plus momslinjer, hvor der er brugt en momskode. En forskel, der ikke balancerer, bogføres på `Suspense`.

## Udgangsbalancer

Hver udgangsbalance bogføres på sin egen konto og får sin modpost fra `Retained earnings`. Udgangsbalancer ligger før alle daterede transaktioner. Se [Udgangsbalancer](/accountants/starting-balances/).

## Moms

| På linjen | Bogføring |
|---|---|
| Beløb eksklusive moms | Nettobeløbet på linjens konto; momsen lægges til og bogføres på momskodens konto |
| Beløb inklusive moms | Moms = beløb ÷ (100 + sats) × sats, som tages ud af beløbet; resten på linjens konto |
| Kode med `Reverse charged` | Momsen bogføres to gange, i debet og i kredit, og går i nul |
| Kode med `Pass-through (100%)` | Hele linjens beløb på momskodens konto |
| En kode med flere satser | Hver komponent på sin egen konto |

## Poster, Manager tilføjer ved rapportering

De gemmes ikke og er ikke knyttet til et dokument. De beregnes, hver gang en rapport køres.

| Post | Hvad den gør | Se |
|---|---|---|
| Resultat til egenkapital | Enhver bogføring på en indtægts- eller udgiftskonto tælles også med i `Retained earnings` i balancen | [Årsafslutning](/accountants/year-end/) |
| Kursregulering af fremmedvaluta | Omregner hver saldo i fremmedvaluta til den seneste kurs på eller før rapportdatoen; forskellen på `Foreign exchange gains (losses)` | [Kursgevinster og kurstab](/currencies/gains-and-losses/) |
| Værdiregulering af investeringer | Omregner hver investering til antal × seneste markedspris; forskellen på `Investment gains (losses)` | [Investeringer](/assets/investments/) |
| Negativt lager | Flytter værdien af varer, hvor det ejede antal er nul eller negativt, fra `Inventory on hand` til `Negative inventory clearing` | [Lagerproblemer](/inventory/troubleshooting/) |
| Automatisk fakturamatchning | Fordeler indbetalinger, betalinger og kreditnotaer, der ikke nævner en faktura, på fakturaer i rækkefølge efter forfaldsdato | [Sådan får du dine penge](/sales/getting-paid/) |
| Kontantprincippet | Når en rapport bruger `Cash basis`: fjerner den ubetalte andel af hver fakturas indtægt, udgift og moms | [Overskud er ikke penge](/concepts/profit-vs-cash/) |
| Lån mellem afdelinger | Afbalancerer hver afdeling, når en transaktion går på tværs af afdelinger | [Afdelinger og projekter](/accountants/divisions-and-projects/) |
