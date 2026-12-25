---
title: "Udgangsbalancer"
description: "Sådan får du en eksisterende virksomhed ind i Manager. Vælg en startdato, og indtast, hvad du ejede og skyldte den dag."
sourceHash: "54928ee58f72"
---
En helt ny virksomhed har intet at tage med: spring denne vejledning over. En virksomhed, der allerede findes, har banksaldi, ubetalte fakturaer, varelager, udstyr og gæld den dag, den begynder at bruge Manager. Det er dens udgangsbalancer.

## Vælg en startdato

Vælg den dag, fra hvilken alle transaktioner skal indtastes i Manager. Den første dag i et regnskabsår er det letteste, fordi du kan tage tallene fra sidste års slutbalance. Den første dag i en hvilken som helst måned kan også bruges.

Dine udgangsbalancer er saldiene **ved udgangen af dagen før**.

Manager har intet felt til startdatoen. Udgangsbalancer placeres ganske enkelt før enhver dateret transaktion. Du holder dig til din startdato ved ikke at indtaste almindelige transaktioner, der er dateret før den.

## Hvor udgangsbalancer indtastes

Gå til `Settings` → `Starting Balances`. Skærmbilledet viser et afsnit for hver slags konto, der kan have en. Åbn et afsnit, og klik på `New Starting Balance`.

| Afsnit | Hvad du indtaster |
|---|---|
| `Bank and Cash Accounts` | Kontoen og dens `Cleared balance`: saldoen på kontoudtoget ved starten |
| `Sales Invoices` | For en faktura, der var delvist betalt før starten: fakturaen og `Partial payment` |
| `Purchase Invoices` | Det samme, for leverandørfakturaer |
| `Inventory Items` | Antal og `Average cost` for hver vare |
| `Fixed Assets` | `Acquisition cost` og `Accumulated depreciation` for hvert aktiv |
| `Intangible Assets` | Anskaffelsessum og akkumulerede afskrivninger |
| `Investments` | Antal og `Market price` |
| `Employees` | Om saldoen er `Debit` eller `Credit`, og beløbet |
| `Capital Accounts` | `Debit` eller `Credit`, og beløbet |
| `Special Accounts` | `Debit` eller `Credit`, og beløbet |
| `Balance Sheet Accounts` | For konti, du selv har oprettet: `Debit` eller `Credit`, og beløbet |
| `Exchange Rates` | Kursen for hver fremmedvaluta ved starten |

Indtægts- og udgiftskonti har ingen udgangsbalancer. De begynder fra nul.

::: tip Debet eller kredit?
Aktiver er debet. Forpligtelser og egenkapital er kredit. Et lån, du skylder, er altså kredit. Løn, du skylder en medarbejder, er kredit. Penge, en medarbejder skylder dig, er debet.
:::

## Bankkonti

Indtast saldoen på kontoudtoget ved udgangen af dagen før din startdato i `Cleared balance`.

Hvis checks, du havde udstedt, eller indbetalinger, du havde foretaget, endnu ikke stod på kontoudtoget, indtaster du hver af dem som en almindelig betaling eller indbetaling (i Manager: »Kvittering«), dateret den dag, den blev udstedt eller foretaget, og lader den stå som afventende. Se [Bankafstemning](/banking/reconciliation/).

Kontrollér på fanen `Bank and Cash Accounts`. `Cleared balance` skal svare til kontoudtoget, og `Actual balance` skal svare til saldoen i dit gamle bogholderi, mens `Pending deposits` og `Pending withdrawals` udgør forskellen.

## Kunder og leverandører

Der findes ikke én samlet »åbningssaldo« for en kunde. Manager skal vide, hvilke fakturaer der er ubetalte, så betalinger kan matches, og kontoudtog og aldersfordelte saldolister bliver rigtige.

1. Opret hver faktura, der var ubetalt ved starten, på fanen `Sales Invoices` med dens **oprindelige** fakturadato, forfaldsdato og bilagsnummer.
2. Var en faktura delvist betalt, så gå til `Settings` → `Starting Balances` → `Sales Invoices`, klik på `New Starting Balance`, vælg fakturaen, og indtast det allerede modtagne beløb i `Partial payment`.

Gør det samme for leverandører med `Purchase Invoices`.

En kunde, der havde betalt dig forud, eller som du skyldte en tilbagebetaling, indtastes som en kreditnota.

::: warning Gamle fakturaer og årets overskud
En faktura, der er dateret før din startdato, bærer sin indtægt på den tidligere dato. Hvis din fane `Summary` viser al tid, er den indtægt med i overskuddet. Sæt perioden for Sum til dit aktuelle regnskabsår for at holde den ude: klik på `Edit` på fanen `Summary`, sæt flueben i `Show balances for specified period`, og angiv datoerne. Se [Fanen Sum](/reports/summary/).
:::

## Varelager

For hver vare, under `Settings` → `Starting Balances` → `Inventory Items`:

1. Vælg varen i `Inventory Item`.
2. Sæt flueben i `Qty on hand`, og indtast antallet på hver placering.
3. Havde du købt varer, der ikke var ankommet, så sæt flueben i `Qty to receive`, og indtast dem pr. leverandør. Havde du solgt varer, du ikke havde udleveret, så sæt flueben i `Qty to deliver`, og indtast dem pr. kunde.
4. Indtast `Average cost` pr. enhed. Manager viser `Qty owned` og `Total cost`.

Tilføj derefter en enhedsomkostning for varen, så dine første salg får en kostpris med: se [Kostprisberegning for lager](/inventory/costing/).

::: warning Gamle fakturaer flytter også lager
En ubetalt faktura, som du indtaster med dens oprindelige dato, tæller stadig sine lagervarer med. En gammel salgsfaktura tager sine enheder ud af lageret, og en gammel købsfaktura lægger sine enheder på lager, oven i udgangsbalancen. Startantallet for en vare er derfor antallet **før** disse fakturaer:

- læg enhederne på gamle ubetalte salgsfakturaer til det, du talte op, og
- udelad enhederne på gamle ubetalte købsfakturaer.

Var varerne allerede udleveret eller modtaget, så sæt flueben i `Also acts as delivery note` eller `Also acts as goods receipt` på den gamle faktura. Kontrollér derefter, at `Qty on hand` på fanen `Inventory Items` svarer til det, der faktisk lå på hylden på din startdato.
:::

## Anlægsaktiver

Opret først hvert aktiv på fanen `Fixed Assets`. Indtast derefter under `Starting Balances` → `Fixed Assets` dets oprindelige `Acquisition cost` og dets `Accumulated depreciation` frem til startdatoen. Forskellen er dets bogførte værdi.

## Alt det øvrige i balancen

Lån, skyldig moms, skyldige omkostninger, forudbetalinger: opret kontoen i kontoplanen, og indtast derefter dens saldo under `Balance Sheet Accounts`.

For `Tax payable` er det enkleste at indtaste det, du skyldte skattemyndighederne ved starten, som en kreditsaldo på den konto.

## Hvordan det går op

Hver udgangsbalance bogfører automatisk sin modpost på `Retained earnings`. Du indtaster aldrig et udligningsbeløb, og intet er »ude af balance«, mens du er midt i arbejdet.

Når du har indtastet det hele, svarer `Retained earnings` til aktiver minus forpligtelser minus ejernes kapital ved starten, og sådan skal det være.

## Kontrollér dit arbejde

1. Åbn `Reports` → `Balance Sheet`, og opret en rapport dateret dagen før din startdato.
2. Sammenlign den linje for linje med slutbalancen fra dit gamle system.
3. Sammenlign totalen for `Accounts receivable` med din gamle liste over ubetalte kundefakturaer, og `Accounts payable` med ubetalte leverandørfakturaer.

Afviger `Retained earnings` fra det gamle system, mangler der noget, eller noget er indtastet på den forkerte side, eller også stemte den gamle balance ikke. Find årsagen, og ret den pågældende udgangsbalance. Bogfør ikke en regulering på `Retained earnings` for at tvinge tallene til at stemme: det skjuler fejlen og efterlader en anden konto forkert.

## Hvis dit gamle system kan eksportere en saldobalance

Brug den som din tjekliste. Hver balancelinje på den skal ende i Manager via et af afsnittene ovenfor. Resultatlinjer på en saldobalance ved årets udgang er allerede indeholdt i det overførte resultat og indtastes ikke.

Starter du midt i et år og vil have årets indtægter og udgifter til dato med i Manager, kan du enten indtaste transaktionerne siden årets begyndelse eller bogføre én postering dateret dagen før din startdato med hver indtægts- og udgiftskontos total for året til dato, modposteret på `Retained earnings`.
