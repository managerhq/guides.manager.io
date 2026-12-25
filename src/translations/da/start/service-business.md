---
title: "Sæt en enkeltmandsvirksomhed med tjenesteydelser op"
navTitle: "En enkeltmandsvirksomhed, der sælger tjenesteydelser"
description: "En opsætning til freelancere, konsulenter, håndværkere og andre selvstændige, der sælger deres tid. Hvilke faner du skal slå til, hvilke konti du skal oprette, og hvad du kan udelade."
sourceHash: "dbb04d141310"
---
Denne opsætning passer til dig, hvis du arbejder for dig selv og sælger tjenesteydelser: revisor, advokat, konsulent, blikkenslager, tømrer, reparatør, designer, udvikler. Du har intet varelager og ingen medarbejdere, du betaler som regel for tingene, når du køber dem, og du har ingen medejere.

Du vil give tilbud, fakturere, registrere tid og omkostninger for hver opgave, opkræve moms, hvis du skal, og se, hvad du har tjent. Alt det nedenstående tager cirka en halv time.

## 1. Opret virksomheden

Opret den, og indtast dine oplysninger og dit logo: se [Installér og opret en virksomhed](/start/install/).

## 2. Slå fanerne til

Klik på `Customize`, og sæt flueben ved disse.

| Fane | Hvorfor |
|---|---|
| `Bank and Cash Accounts` | Enhver virksomhed har brug for mindst ét sted, hvor pengene er, også selv om det er din egen lomme |
| `Receipts`, `Payments` | Penge ind og penge ud |
| `Customers`, `Sales Invoices` | Til at fakturere kunder og se, hvem der stadig skylder dig penge |
| `Capital Accounts` | Til at registrere penge, du skyder ind i virksomheden og tager ud af den |

Tilføj kun disse, hvis de er relevante for dig.

| Fane eller indstilling | Tilføj den i dette tilfælde |
|---|---|
| `Sales Quotes` | Kunderne forventer et tilbud, et overslag eller et oplæg, før du går i gang |
| `Billable Time` | Du tager betaling pr. time. Se [Fakturerbar tid og fakturerbare udgifter](/sales/billable-time/) |
| `Settings` → `Billable Expenses` | Du betaler for materialer eller andre omkostninger på en kundes vegne og viderefakturerer dem |
| `Expense Claims` | Du betaler ofte virksomhedens udgifter med private penge. Se [Udgiftsbilag](/purchases/expense-claims/) |
| `Inter Account Transfers` | Du har mere end én bank- eller kontantkonto og flytter penge mellem dem |
| `Fixed Assets` | Du ejer udstyr, værktøj eller et køretøj, som du afskriver. Se [Anlægsaktiver](/assets/fixed-assets/) |
| `Suppliers`, `Purchase Invoices` | Du køber på kredit og betaler leverandørernes fakturaer senere |

Er du i tvivl om en fane, så lad den være slået fra. Du kan tilføje den den dag, du får brug for den.

## 3. Tilføj din bankkonto

Tilføj hver konto, virksomheden bruger: se [Bank- og kontantkonti](/banking/bank-accounts/). Et firmakreditkort og en kontantkasse tilføjes på samme måde.

## 4. Opret dine konti

Gå til `Settings` → `Chart of Accounts`, og opret de indtægts- og udgiftskonti, du har brug for. Hold listen kort.

| Type | Eksempler |
|---|---|
| Indtægter | »Honorarer« eller »Timearbejde« og »Fastprisarbejde«, hvis du vil se dem hver for sig. »Andre indtægter« til det, der falder udenfor |
| Udgifter | »Husleje«, »Telefon og internet«, »Rejser«, »Værktøj og udstyr«, »Forsikring«, »Rådgiverhonorarer«, »Bankgebyrer« |

::: tip Følg din selvangivelse
Se på udgiftskategorierne i den selvangivelse, du indsender som selvstændig, og giv dine udgiftskonti navn efter dem. Når året er omme, kan tallene sættes direkte ind.
:::

De konti, som fanerne har brug for, tilføjer Manager, første gang du bruger fanen: `Accounts receivable` med din første faktura, `Billable time` med din første tidsregistrering. Du kan omdøbe dem, men ikke slette dem, mens de er i brug. For en eneejer betyder `Retained earnings` ganske enkelt det overskud, du har ladet blive i virksomheden. Du kan omdøbe kontoen til for eksempel »Ejerens egenkapital«. Se [Kontoplan](/accountants/chart-of-accounts/).

## 5. Tilføj dig selv som ejer

Åbn `Capital Accounts`, og tilføj én kapitalkonto i dit eget navn. Penge, du skyder ind, er en indbetaling (i Manager: »Kvittering«) på den konto. Penge, du tager ud til dig selv, er en betaling på den. Ingen af delene er indtægter eller udgifter. Se [Kapitalkonti](/assets/capital-accounts/).

## 6. Moms, hvis du opkræver den

Skal du opkræve moms eller en anden omsætningsafgift (sales tax, GST) af dine ydelser, skal du oprette momskoderne under `Settings` → `Tax Codes` før din første faktura: se [Momskoder](/tax/tax-codes/). Kig først under `Extensions` i den øverste bjælke, hvis der skulle findes en opsætning til dit land. Er dine ydelser ikke momspligtige, kan du springe dette over, og så er momsfelterne ikke i vejen for dig.

## 7. Få fakturaerne til at se rigtige ud

- Slå automatiske fakturanumre til, og angiv dine sædvanlige betalingsbetingelser med `Form Defaults` på fanen `Sales Invoices`.
- Skriv dine bankoplysninger og din betalingsvejledning i en sidefod: se [Temaer og sidefødder](/customize/themes-and-footers/).
- Sæt [e-mail](/customize/email/) op, så du kan sende fakturaer fra Manager.

## I det daglige

| Hvad der sker | Hvad du registrerer |
|---|---|
| En kunde beder om en pris | Et salgstilbud. Når kunden accepterer, bruger du `Copy to` til at lave fakturaen |
| Du arbejder på timebasis | Fakturerbar tid, efterhånden som du arbejder. Fakturér den, når du sender regningen til kunden |
| Du afslutter en opgave | En salgsfaktura |
| Kunden betaler | En indbetaling mod fakturaen. Se [Sådan får du dine penge](/sales/getting-paid/) |
| Du køber noget til virksomheden fra virksomhedens konto | En betaling på udgiftskontoen |
| Du køber noget til virksomheden for dine egne penge | Et udgiftsbilag med dig selv i `Paid by` |
| Du køber materialer til én kundes opgave | En betaling på `Billable expenses`, hvor du vælger kunden |
| Du tager penge ud til dig selv | En betaling på din kapitalkonto |

## Hold det enkelt

- Betaler alle kunder med det samme, og har ingen brug for en faktura, kan du udelade `Customers` og `Sales Invoices` og registrere hvert salg som en indbetaling.
- Begynder du midt i et år, eller skifter du fra et andet program, skal du indtaste din åbningsstilling: se [Sæt dit rigtige regnskab op](/start/setup-checklist/).
- Er du i tvivl om, hvordan noget vil opføre sig? Prøv det først i en [testvirksomhed](/start/practice-business/).
