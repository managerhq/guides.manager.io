---
title: "Manager for revisorer"
description: "Hvad der er anderledes i Manager, hvis du allerede kender det dobbelte bogholderi, og hvorfor det er bygget sådan. Hovedbogen, samlekonti, årsafslutning og mere."
sourceHash: "aa8c8382c328"
---
Hvis du har brugt andre regnskabsprogrammer, vil det meste af Manager virke velkendt. Nogle få ting fungerer anderledes, hver af dem af en grund. Denne side forklarer, hvad de er, og hvad du får ud af dem, siger ligeud, hvor designet overlader arbejde til dig, og linker til detaljerne.

## Hovedbogen udledes, den gemmes ikke

Manager gemmer bilag: indbetalinger (i Manager: »Kvitteringer«), betalinger, fakturaer, lønsedler, posteringer. Det gemmer ingen finansposter. Hovedbogen dannes ud fra bilagene, hver gang der er brug for et tal, så hovedbogen og bilagene kan aldrig være uenige.

Det får du ud af det:

- **Et gemt bilag er med i hovedbogen.** Der er intet bogføringstrin, ingen kladder og ingen ubogført tilstand at holde øje med.
- **Du retter en fejl der, hvor den blev begået.** Ret en gammel faktura, kontoen bag en lagervare, en kundes samlekonto eller satsen på en momskode, og alle berørte transaktioner er rigtige på deres oprindelige dato. Der er ingen tilbageførsler og genindtastninger, der skal forklares senere.
- **Revisionssporet er fuldstændigt uden tilbageførsler.** Skærmbilledet `History` registrerer hver oprettelse, ændring og sletning med værdierne før og efter.
- **Du bestemmer, hvornår en periode er endelig.** Sæt [låsedatoen](/accountants/lock-date/), når en periode er rapporteret, og intet på eller før den dato kan ændres.

## Årsafslutningen kræver ingen lukkepostering

Resultatkonti lukkes aldrig over på egenkapitalen, fordi det ikke er nødvendigt. Enhver bogføring på en resultatkonto tælles i samme øjeblik med i `Retained earnings` i balancen. En balance pr. en hvilken som helst dato viser derfor det overførte resultat inklusive resultatet frem til den dato, og den stemmer altid.

En resultatopgørelse lægger indtægts- og udgiftskonti sammen mellem to vilkårlige datoer, så et nyt år begynder fra nul, fordi du vælger nye datoer. Der er ingen lukkerutine, der skal køres, og intet, der skal genåbnes, hvis et tal fra et tidligere år skal rettes. Enhver periode kan rapporteres på samme måde: et regnskabsår, et kalenderår eller de seneste tolv måneder. Se [Årsafslutning](/accountants/year-end/).

## Reskontroer er samlekonti, helt automatisk

Kunder, leverandører, bankkonti, medarbejdere, lagervarer, anlægsaktiver, investeringer, kapitalkonti og særlige konti er reskontroer. Hver af dem samles i en samlekonto, som Manager opretter, når den første post tilføjes: `Accounts receivable`, `Accounts payable`, `Cash & cash equivalents`, `Employee clearing account`, `Inventory on hand` og så videre.

- Du kan ikke bogføre på en samlekonto uden at angive underkontoen. En linje på `Accounts receivable` beder om kunden. Mangler underkontoen, går beløbet til `Suspense`.
- Reskontroen stemmer altid med sin samlekonto, fordi de er de samme data.
- Du kan oprette flere samlekonti og knytte enkelte kunder, bankkonti eller aktiver til dem, for eksempel for at vise et kreditkort som en forpligtelse. Se [Samlekonti](/accountants/control-accounts/).

## Kontoplanen designer du selv

Kontoplanen har næsten ingen fast struktur. Du bygger selv resultatopgørelsens opstilling med grupper, indlejrede grupper og subtotaler, så en resultatopgørelse i flere trin med bruttoresultat, driftsresultat og enhver anden subtotal, du rapporterer, er et spørgsmål om opstilling. Der er intet felt til »kontotype«: en kontos art afgøres af, hvor du placerer den, på balancesiden under `Assets`, `Liabilities` eller `Equity`, eller på resultatsiden i en indtægts- eller udgiftsgruppe. En kontos type og dens plads i opgørelserne kan derfor ikke være i modstrid med hinanden.

Af samme grund er der ingen skabelonkontoplan. En ny virksomhed begynder med kun nogle få konti, og samlekonti kommer til, efterhånden som funktionerne tages i brug, så kontoplanen indeholder det, virksomheden har brug for, i stedet for en standardliste, der skal luges ud i. Prisen er, at den første opsætning er arbejde, du gør i hånden. Se [Kontoplan](/accountants/chart-of-accounts/).

Kontokoder er valgfrie.

## Ufuldstændige indtastninger gemmes og markeres, de afvises ikke

Manager gemmer et ufuldstændigt bilag og markerer det i stedet for at nægte at gemme det. En linje uden konto, en postering, der ikke balancerer, eller en bankimport uden kategori bogfører det uforklarede beløb på `Suspense`. Arbejde går aldrig tabt, fordi en enkelt oplysning mangler, bøgerne stemmer stadig, og alt, der kræver opmærksomhed, står ét sted. `Suspense` vises kun på fanen `Summary`, når den har en saldo, så et rent sæt bøger viser den ikke. Se [Kontoen »Til kontrolkonto«](/accountants/suspense/).

## Periodiseret bogføring, kontantprincip efter behov

Bøgerne føres altid efter periodiseringsprincippet. Kontantprincippet er en rapportindstilling (`Accounting method`) på regnskabsopgørelserne og momsrapporterne, og tallene beregnes på stedet ved at indregne hver faktura i forhold til det betalte beløb. Ét sæt bøger giver begge billeder. Se [Overskud er ikke penge](/concepts/profit-vs-cash/).

## Betalinger fordeles automatisk, medmindre du bestemmer andet

En indbetaling, der bogføres på `Accounts receivable` for en kunde, uden at der er valgt en faktura, fordeles på kundens fakturaer med den tidligste forfaldsdato først. Det samme gælder leverandører. Vælg en faktura på linjen, hvis du vil bestemme det selv. Se [Sådan får du dine penge](/sales/getting-paid/).

## Fremmedvaluta omvurderes i rapporterne, aldrig med en postering

Saldi i fremmedvaluta (bankkonti, kunder, leverandører, medarbejdere, særlige konti) omregnes til den seneste valutakurs på eller før rapportdatoen, hver gang en rapport køres. Forskellen går til `Foreign exchange gains (losses)`. En balance pr. en hvilken som helst dato er derfor allerede omvurderet: der er ingen kursreguleringspostering at bogføre ved månedens udgang og ingen at tilbageføre måneden efter.

Resultatopgørelsen viser ét tal for kursdifferencer, realiserede og urealiserede samlet. Totalen er hurtig at beregne. Det er opdelingen ikke, fordi den kræver, at hver transaktion i fremmedvaluta i perioden gennemgås, så den beregnes kun, når du beder om den, i en særskilt rapport. Det holder regnskabsopgørelserne hurtige, og opdelingen forbliver en analyse af totalen, ikke en postering i dine bøger. Se [Kursgevinster og kurstab](/currencies/gains-and-losses/).

## Lager: løbende lagerføring, og omkostninger ændres kun, når du siger til

Lageret føres løbende. Køb debiteres `Inventory on hand`. Salg bogfører vareforbrug på fakturadatoen ud fra en dateret enhedsomkostning. Enhedsomkostningerne opdateres, når du kører `Inventory Cost Correction`, som beregner et glidende vejet gennemsnit ud fra transaktionshistorikken og viser dig, hvad den foreslår at ændre, inden noget gemmes.

Det er et bevidst trin. Hvis omkostningerne blev genberegnet automatisk, ville et tilbagedateret køb stiltiende ændre vareforbruget i senere måneder, måske i perioder, du allerede har rapporteret. Mange systemer undgår det ved aldrig at genberegne omkostninger efter en tilbagedateret postering, og så har du ingen mulighed for at rette en reel fejl. Manager lader dig rette med tilbagevirkende kraft, men kun når du vælger det, og efter at du har set ændringerne. Fordi enhedsomkostninger er gemte tal, flytter dine bøger sig heller ikke, blot fordi en ny version af Manager beregner omkostninger anderledes.

Det kræver det af dig: kør den jævnligt, og inden du rapporterer. Indtil du gør det, bogfører salg af en vare uden enhedsomkostning et vareforbrug på nul. Se [Kostprisberegning for lager](/inventory/costing/).

Mængder følges i to dimensioner, ejerskab og fysisk placering, så varer, der er faktureret, men ikke leveret, er synlige, og det samme er varer, der er leveret, men ikke faktureret.

Ejerskabet følger fakturaen, ikke varernes bevægelse. En salgsfaktura bogfører salget og vareforbruget. En følgeseddel bogfører ingenting. Varer, du har leveret, men ikke faktureret, bliver derfor stående i `Inventory on hand`, og der er endnu ikke registreret nogen indtægt for dem. På købssiden er varer, du har modtaget, men ikke er blevet faktureret for, ikke med i `Inventory on hand`, og der er ikke registreret nogen gæld.

Det er en bevidst forenkling. Ét dokument afgør alle posteringer, så en følgeseddel eller en varemodtagelse kan indtastes, ændres eller udelades, uden at en kontosaldo flytter sig, og en virksomhed, der aldrig bruger dem, har stadig et korrekt bogholderi.

Det kræver det af dig: hvis et salg skal indregnes, når varerne forlader virksomheden, skal du datere fakturaen til den dag. `Qty to invoice` og `Qty awaiting invoice` viser, hvad der har flyttet sig uden en faktura, så du kan kontrollere det, inden du rapporterer. Se [De antal, Manager holder styr på](/inventory/quantities/).

## Afskrivninger indtastes, de planlægges ikke

Manager har ingen afskrivningsplan for hvert aktiv og bogfører ikke afskrivninger af sig selv. Du indtaster hver periodes afskrivning, så intet kommer ind i bøgerne, som du ikke har set. En beregningsrapport udregner beløb efter saldometoden og kan oprette posteringen for dig; for enhver anden metode beregner du beløbet og indtaster det. Med mange aktiver er det mere arbejde end en planlagt kørsel. Se [Anlægsaktiver og afskrivninger](/assets/fixed-assets/).

## Udgangsbalancer har ingen dato

Åbningssaldi indtastes under `Settings` → `Starting Balances`. De ligger før enhver dateret transaktion, og hver af dem modposteres på `Retained earnings`, så der er ingen åbningspostering, der skal bringes til at stemme, og du kan indtaste dem ét afsnit ad gangen i vilkårlig rækkefølge. Tilgodehavender og leverandørgæld lægges ind som enkelte ubetalte fakturaer. Se [Udgangsbalancer](/accountants/starting-balances/).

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
