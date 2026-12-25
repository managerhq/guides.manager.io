---
title: "Manager for revisorer"
description: "Hvad der er anderledes i Manager, hvis du allerede kender det dobbelte bogholderi. Hovedbogen, samlekonti, årsafslutning og de ting, der vil overraske dig."
sourceHash: "4dc3ee6ed1d7"
---
Hvis du har brugt andre regnskabsprogrammer, vil det meste af Manager virke velkendt. Nogle få designvalg er dog så anderledes, at det er værd at kende dem, inden du går i gang. Denne side gennemgår dem og linker til detaljerne.

## Hovedbogen udledes, den gemmes ikke

Manager gemmer bilag: indbetalinger (i Manager: »Kvitteringer«), betalinger, fakturaer, lønsedler, posteringer. Det gemmer ingen finansposter. Hovedbogen dannes ud fra bilagene, hver gang der er brug for et tal.

Konsekvenser:

- **Intet bogføringstrin, ingen kladder, ingen ubogført tilstand.** Et gemt bilag er med i hovedbogen.
- **Rettelser bogfører historikken om.** Ændrer du en gammel faktura, kontoen bag en lagervare, en kundes samlekonto eller satsen på en momskode, ændres hovedbogen for alle berørte transaktioner på de oprindelige datoer.
- **Sletning efterlader ingen tilbageførsel.** Revisionssporet er skærmbilledet `History`, som registrerer hver oprettelse, ændring og sletning med værdierne før og efter, ikke en kæde af tilbageførsler.
- **Periodernes integritet er dit ansvar.** Brug [låsedatoen](/accountants/lock-date/), når en periode er rapporteret.

## Der er ingen årsafslutning

Resultatkonti lukkes aldrig over på egenkapitalen. Enhver bogføring på en resultatkonto tælles i samme øjeblik med i `Retained earnings` i balancen. En balance pr. en hvilken som helst dato viser derfor det overførte resultat inklusive resultatet frem til den dato, og den stemmer altid.

En resultatopgørelse lægger blot indtægts- og udgiftskonti sammen mellem to datoer. Et nyt år begynder fra nul, fordi du vælger nye datoer. Se [Årsafslutning](/accountants/year-end/).

## Reskontroer er samlekonti, helt automatisk

Kunder, leverandører, bankkonti, medarbejdere, lagervarer, anlægsaktiver, investeringer, kapitalkonti og særlige konti er reskontroer. Hver af dem samles i en samlekonto, som Manager opretter, når den første post tilføjes: `Accounts receivable`, `Accounts payable`, `Cash & cash equivalents`, `Employee clearing account`, `Inventory on hand` og så videre.

- Du kan ikke bogføre på en samlekonto uden at angive underkontoen. En linje på `Accounts receivable` beder om kunden. Mangler underkontoen, går beløbet til `Suspense`.
- Reskontroen stemmer altid med sin samlekonto, fordi de er de samme data.
- Du kan oprette flere samlekonti og knytte enkelte kunder, bankkonti eller aktiver til dem, for eksempel for at vise et kreditkort som en forpligtelse. Se [Samlekonti](/accountants/control-accounts/).

## Kontoplanen er næsten tom fra start

Der er ingen skabelonkontoplan og intet felt til »kontotype«. En kontos art afgøres af, hvor du placerer den: på balancesiden under `Assets`, `Liabilities` eller `Equity`, eller på resultatsiden i en indtægts- eller udgiftsgruppe. Du bygger selv resultatopgørelsens opstilling med grupper og subtotaler. Se [Kontoplan](/accountants/chart-of-accounts/).

Kontokoder er valgfrie.

## »Til kontrolkonto« i stedet for valideringsfejl

Manager vil hellere gemme et ufuldstændigt bilag og markere det end nægte at gemme det. En linje uden konto, en postering, der ikke balancerer, eller en bankimport uden kategori bogfører det uforklarede beløb på `Suspense`, som kun vises på fanen `Summary`, når den har en saldo. Se [Kontoen »Til kontrolkonto«](/accountants/suspense/).

## Periodiseret bogføring, kontantprincip efter behov

Bøgerne føres altid efter periodiseringsprincippet. Kontantprincippet er en rapportindstilling (`Accounting method`) på regnskabsopgørelserne og momsrapporterne, og tallene beregnes på stedet ved at indregne hver faktura i forhold til det betalte beløb. Ét sæt bøger giver begge billeder. Se [Overskud er ikke penge](/concepts/profit-vs-cash/).

## Betalinger fordeles automatisk, medmindre du bestemmer andet

En indbetaling, der bogføres på `Accounts receivable` for en kunde, uden at der er valgt en faktura, fordeles på kundens fakturaer med den tidligste forfaldsdato først. Det samme gælder leverandører. Vælg en faktura på linjen, hvis du vil bestemme det selv. Se [Sådan får du dine penge](/sales/getting-paid/).

## Fremmedvaluta omvurderes i rapporterne, aldrig med en postering

Saldi i fremmedvaluta (bankkonti, kunder, leverandører, medarbejdere, særlige konti) omregnes til den seneste valutakurs på eller før rapportdatoen, hver gang en rapport køres. Forskellen går til `Foreign exchange gains (losses)`. Du bogfører aldrig en kursregulering med en postering. Realiserede og urealiserede beløb adskilles ikke i resultatopgørelsen; en særskilt rapport viser den realiserede del. Se [Kursgevinster og kurstab](/currencies/gains-and-losses/).

## Lager: løbende lagerføring med en kostberegning, du selv kører

Lageret føres løbende. Køb debiteres `Inventory on hand`. Salg bogfører vareforbrug på fakturadatoen ud fra en dateret enhedsomkostning. Disse enhedsomkostninger vedligeholdes ikke automatisk: du kører `Inventory Cost Correction`, som beregner et glidende vejet gennemsnit ud fra transaktionshistorikken og opdaterer dem. Indtil du gør det, bogfører salg af en vare uden enhedsomkostning et vareforbrug på nul. Se [Kostprisberegning for lager](/inventory/costing/).

Mængder følges i to dimensioner, ejerskab og fysisk placering, så varer, der er faktureret, men ikke leveret, er synlige. Se [De antal, Manager holder styr på](/inventory/quantities/).

## Afskrivninger indtastes, de planlægges ikke

Der er ingen automatisk afskrivningskørsel. En beregningsrapport udregner beløb efter saldometoden og kan oprette posteringen for dig; alt andet indtaster du som beløb. Se [Anlægsaktiver og afskrivninger](/assets/fixed-assets/).

## Udgangsbalancer har ingen dato

Åbningssaldi indtastes under `Settings` → `Starting Balances`. De ligger før enhver dateret transaktion, og hver af dem modposteres på `Retained earnings`, så der er ingen åbningspostering, der skal bringes til at stemme. Tilgodehavender og leverandørgæld lægges ind som enkelte ubetalte fakturaer. Se [Udgangsbalancer](/accountants/starting-balances/).

## Samarbejde med klienter

- En klient på desktopudgaven kan sende dig en backupfil. Du importerer den, arbejder og sender en backup retur. Kun én af jer bør indtaste data ad gangen.
- På server- eller cloududgaven tilføjer klienten dig som bruger. Se [Brugere og rettigheder](/admin/users-and-permissions/).
- Masseændringer foretages ved at kopiere en liste til et regneark, redigere den og indsætte den igen. Se [Lister og masseværktøjer](/customize/lists-and-bulk-tools/).

## Hurtig oversigt

| Du vil | Gå til |
|---|---|
| Se saldobalancen | `Reports` → `Trial Balance` |
| Se finansposterne på én konto | Klik på dens saldo på `Summary`, eller `Reports` → `General Ledger Transactions` |
| Bogføre en regulering | `Journal Entries` |
| Se, hvad et bilag bogfører | [Hvad hver transaktion bogfører](/reference/postings/) |
| Låse en periode | `Settings` → `Lock Date` |
| Se, hvem der har ændret hvad | `History`, øverst til højre inde i virksomheden |
