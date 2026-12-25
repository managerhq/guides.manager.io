---
title: "Kontoplan"
description: "Sådan bygger du din liste over konti. Grupper, subtotaler, de konti, Manager selv tilføjer, og hvordan opstillingen styrer dine rapporter."
sourceHash: "ec0c81c82ef0"
---
Kontoplanen er listen over de konti, dine transaktioner sorteres på. I Manager er den også opstillingen af din fane `Summary`, din balance og din resultatopgørelse: den rækkefølge, du vælger her, er den rækkefølge, de vises i.

Åbn den under `Settings` → `Chart of Accounts`.

## To sider

Skærmbilledet har to paneler.

| Panel | Indeholder | Knapper |
|---|---|---|
| `Balance Sheet` | Tre faste overskrifter: `Assets`, `Liabilities`, `Equity` | `New Group`, `New Account` |
| `Profit and Loss Statement` | Dine indtægts- og udgiftsgrupper og -konti | `New Group`, `New Account`, `New Total` |

Hver række har en knap `Edit` og pile til at flytte den op eller ned.

Der er ingen »kontotype« at vælge. En konto er et aktiv, fordi du har lagt den under `Assets`. Den er en udgift, fordi du har lagt den i en udgiftsgruppe.

`Assets` og `Liabilities` kan ikke omdøbes. Det kan `Equity`: klik på `Edit` ud for den for at kalde den for eksempel »Foreningens formue« i en forening eller »Opsparede midler« i en velgørende organisation.

## Planlæg, før du bygger

Kontoplanen afgør, hvad dine rapporter kan fortælle dig, så brug et par minutter på den, inden du indtaster transaktioner.

- **Tag udgangspunkt i de skemaer, du skal indberette.** Hvis din selvangivelse beder om biludgifter og rejseudgifter hver for sig, så opret dem som separate konti. Det er langt lettere at bogføre på konti, der svarer til skemaet, end at dele én konto op, når fristen nærmer sig.
- **Tænk over, hvad du vil sammenligne.** Opret én konto for hvert tal, du vil se måned mod måned eller år mod år. Saml ikke detaljer, du aldrig kommer til at bruge.
- **Opret konti, der holder.** En konto med transaktioner kan ikke slettes. »Arrangementer« er en god konto. »Velgørenhedsmiddag 2026« er ikke: den står stadig i dine opgørelser flere år senere. Brug et [projekt](/accountants/divisions-and-projects/) til enkeltstående opgaver, og opret aldrig en konto pr. kunde.
- **Skriv ned, hvad der hører til hvor.** Én linje pr. konto om, hvilke transaktioner der hører hjemme på den, hjælper den, der fører bøgerne efter dig.

::: tip Prøv det i en testvirksomhed
Opret en ekstra virksomhed, byg kontoplanen dér, og indtast en håndfuld typiske transaktioner. Se på `Summary` og rapporterne. Det er lettere at kassere en testvirksomhed end at omorganisere et rigtigt regnskab.
:::

## Tilføj en indtægts- eller udgiftskonto

1. Klik på `New Account` i panelet `Profit and Loss Statement`.
2. Udfyld formularen, og klik på `Create`.

| Felt | Hvad det gør |
|---|---|
| `Name` | Det, kontoen hedder på skærmen og i rapporter |
| `Code` | Valgfrit. Bruger du koder, vises kontoen som »Kode - Navn« i lister |
| `Group` | Den gruppe, kontoen ligger i. En konto uden gruppe vises under `Uncategorized` |
| `Cash Flow Statement` | Om bevægelser tæller som driftsaktiviteter, investeringsaktiviteter eller finansieringsaktiviteter |
| `Autofill` → `Line description` | Tekst, der sættes på en linje, når denne konto vælges |
| `Autofill` → `Tax Code` | Momskode, der sættes på en linje, når denne konto vælges. Vises, når du har en momskode |
| `Inactive` | Skjuler kontoen i lister uden at røre dens historik |

::: tip Start med få konti
Opret en konto, når du gerne vil se dens total i en rapport. »Udgifter til køretøjer« er nyttig. En separat konto for hvert køretøj er det sjældent: brug [projekter eller afdelinger](/accountants/divisions-and-projects/) eller et brugerdefineret felt til det.
:::

## Grupper og sammentællinger på resultatsiden

Grupper samler konti under en overskrift med en subtotal. Når du opretter en gruppe, angiver du, om den er en `Income group`, en `Expense group` eller en `Subgroup of` en anden gruppe.

`New Total` tilføjer en linje med en løbende sammentælling mellem grupperne. Sådan får du en resultatopgørelse i flere trin:

| Linje | Art |
|---|---|
| Salg | Indtægtsgruppe |
| Vareforbrug | Udgiftsgruppe |
| **Bruttofortjeneste** | Sammentælling |
| Driftsomkostninger | Udgiftsgruppe |
| **Driftsresultat** | Sammentælling |
| Andre indtægter | Indtægtsgruppe |
| Finansielle omkostninger | Udgiftsgruppe |
| **Netto overskud (el. underskud)** | Den sidste sammentælling, som altid er der. Du kan omdøbe den |

## Tilføj en balancekonto

Klik på `New Account` i panelet `Balance Sheet`. Felterne er de samme. Brug dine egne balancekonti til det, Manager ikke har en særlig funktion til, såsom et lån, forudbetalte omkostninger, skyldige omkostninger eller et betalt depositum.

Brug `New Group` til at lave overskrifter som »Omsætningsaktiver« og »Anlægsaktiver«. Grupper kan ligge inde i grupper.

Inden du opretter en balancekonto, så tjek, at Manager ikke allerede har en funktion til formålet:

| Til | Brug dette i stedet for en almindelig konto |
|---|---|
| Bankkonti, kontanter, kreditkort | Fanen `Bank and Cash Accounts` |
| Penge, kunder skylder | `Customers` og `Sales Invoices` |
| Penge, du skylder leverandører | `Suppliers` og `Purchase Invoices` |
| Udstyr og køretøjer | `Fixed Assets` |
| Varelager | `Inventory Items` |
| Ejernes indskud og hævninger | `Capital Accounts` |
| Mange lån eller deposita af samme slags | `Special Accounts` |
| Skyldig løn til medarbejdere | `Employees` og `Payslips` |

Hver af dem holder en saldo pr. bankkonto, kunde, aktiv eller person, hvilket en almindelig konto ikke kan.

::: warning Lav ikke din egen »Tilgodehavender«
Opretter du en almindelig konto med det navn, kan Manager ikke knytte salgsfakturaer til kunder, aldersfordele det skyldige eller modregne et depositum eller en overbetaling i en faktura. Det samme gælder en hjemmelavet »Skyldige poster (kreditorer)«. Tilføj en kunde eller en leverandør, så dukker den rigtige konto op.
:::

## Konti, Manager tilføjer for dig

Når du begynder at bruge en funktion, dukker de konti, den har brug for, op i kontoplanen. Du kan omdøbe dem, give dem en kode og flytte dem til en anden gruppe. Du kan ikke slette dem, mens funktionen er i brug. En omdøbt indbygget konto viser stadig sit oprindelige navn, gennemstreget, ved siden af det nye på dette skærmbillede, så du altid kan se, hvad den er. Eksempler:

| Konto | Dukker op, når |
|---|---|
| `Retained earnings` | Altid |
| `Cash & cash equivalents` | Du tilføjer en bank- eller kontantkonto |
| `Accounts receivable` | Du tilføjer en kunde |
| `Accounts payable` | Du tilføjer en leverandør |
| `Inventory on hand`, `Inventory - sales`, `Inventory - cost` | Du tilføjer en lagervare |
| `Tax payable` | Du tilføjer en momskode med en sats |
| `Employee clearing account` | Du tilføjer en medarbejder |
| `Fixed assets, at cost`, `Fixed assets, accumulated depreciation`, `Fixed assets - depreciation` | Du tilføjer et anlægsaktiv |
| `Capital Accounts` | Du tilføjer en kapitalkonto |
| `Foreign exchange gains (losses)` | Du tilføjer en fremmedvaluta |

Den komplette liste står i [Indbyggede konti](/reference/built-in-accounts/).

::: tip Placér indbyggede konti på forhånd
En indbygget konto dukker først op, når dens funktion har en post. Vil du placere, omdøbe og kode den, inden du går i gang, så tilføj én post nu: en bankkonto, en kunde, et anlægsaktiv. Kontoen dukker op, og du kan placere den.
:::

## Sæt tingene i rækkefølge

Brug pilene på hver række til at flytte konti og grupper. Rækkefølgen her er rækkefølgen på `Summary` og i regnskabsopgørelserne. Almindelig praksis er aktiver fra mest til mindst likvide (bank, tilgodehavender, varelager, anlægsaktiver) og forpligtelser fra tidligst til senest forfald.

## Ændring af kontoplanen senere

- **Omdøbning eller flytning** af en konto er ufarlig når som helst. Rapporter for tidligere perioder bruger det nye navn og den nye placering, fordi hovedbogen beregnes på ny hver gang.
- **Sammenlægning** af to konti: der er ingen knap til sammenlægning. Brug `Batch Recode` på de faner, der indeholder transaktioner, eller en søgning med omkodning, til at flytte transaktioner fra den ene konto til den anden, og slet derefter den tomme. Se [Lister og masseværktøjer](/customize/lists-and-bulk-tools/).
- **Sletning** af en konto virker kun, når intet bruger den. Ellers markér den som `Inactive`.

## Færdige kontoplaner

Vil du helst ikke starte på bar bund, så se under `Extensions` i den øverste bjælke. Der er et værktøj til at bygge en kontoplan, og nogle landepakker indeholder en kontoplan. Se [Udvidelser](/customize/extensions/).
