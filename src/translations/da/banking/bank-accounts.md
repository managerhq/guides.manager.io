---
title: "Bank- og kontantkonti"
description: "Tilføj dine bankkonti, kontantkasser og kreditkort, og forstå de saldi, Manager viser for hver af dem."
sourceHash: "cf1b30d7cb99"
---
En bank- eller kontantkonto i Manager er ethvert sted, hvor virksomheden opbevarer penge: en driftskonto, en opsparingskonto, en kasse, en håndkasse, en betalingstjeneste som PayPal eller et kreditkort. Manager behandler dem alle på samme måde.

Slå fanen `Bank and Cash Accounts` til med `Customize`, hvis du ikke allerede har gjort det.

## Tilføj en konto

1. Åbn `Bank and Cash Accounts`, og klik på `New Bank or Cash Account`.
2. Udfyld formularen, og klik på `Create`.

| Felt | Hvad du skal angive |
|---|---|
| `Name` | Det, du kalder kontoen, for eksempel »ANZ erhvervskonto« eller »Butikskasse« |
| `Code` | Valgfri kort kode |
| `Currency` | Vises kun, hvis du har fremmedvalutaer. Lad feltet stå tomt for din basisvaluta |
| `Division` | Vises kun, hvis du bruger afdelinger |
| `Control account` | Vises kun, hvis du har oprettet egne samlekonti til bankkonti. Brug feltet til at vise et kreditkort som gæld: se [Samlekonti](/accountants/control-accounts/) |
| `International Bank Account Number (IBAN)` | Sæt flueben for at registrere IBAN-nummeret |
| `Can have pending transactions` | Sæt flueben for konti, hvor en betaling kan registreres, før banken har behandlet den. Forklares nedenfor |
| `Credit limit` | Sæt flueben for at registrere en kassekredit eller et kortmaksimum |
| `Inactive` | Skjuler en lukket konto i listerne |

En ny konto har en saldo på nul. De penge, der allerede står på den, angiver du under `Settings` → `Starting Balances` → `Bank and Cash Accounts`. Se [Udgangsbalancer](/accountants/starting-balances/).

::: note Tilføj kun konti, der tilhører virksomheden
Tilføj ikke en privat bankkonto eller et privat kort, som kun en gang imellem bruges til virksomheden. Registrér i stedet det, der blev købt med det, som et [udgiftsbilag](/purchases/expense-claims/).
:::

Når du tilføjer din første konto, oprettes der to konti i din kontoplan: `Cash & cash equivalents`, som samler alle dine bank- og kontantkonti i ét beløb på balancen, og `Inter Account Transfers`, som er forklaret i [Overførsler mellem konti](/banking/transfers/).

## Penge ind, penge ud

Tre faner registrerer bevægelser på en bank- eller kontantkonto:

| Fane | Registrerer |
|---|---|
| `Receipts` | Modtagne penge |
| `Payments` | Betalte penge |
| `Inter Account Transfers` | Penge flyttet fra en af dine konti til en anden |

Se [Indbetalinger og betalinger](/banking/receipts-and-payments/).

## Kolonnerne

| Kolonne | Betydning |
|---|---|
| `Uncategorized Receipts`, `Uncategorized Payments` | Importerede transaktioner, der stadig mangler en konto. Klik på tallet for at behandle dem |
| `Cleared balance` | Summen af de transaktioner, banken har behandlet. Den skal stemme med dit kontoudtog |
| `Pending deposits` | Penge, du har registreret som modtaget, men som banken endnu ikke har behandlet |
| `Pending withdrawals` | Betalinger, du har registreret, men som banken endnu ikke har behandlet |
| `Actual balance` | `Cleared balance` + `Pending deposits` − `Pending withdrawals`. Det, der står på kontoen, når alt er gået igennem. Det er saldoen i dit bogholderi |
| `Last Bank Reconciliation` | Datoen for den seneste afstemning af kontoen |

Brug `Edit columns` til at vælge, hvilke der skal vises.

## Afventende og gennemført

Nogle transaktioner tager tid. Du udsteder en check den 28., og leverandøren indløser den den 4. Du modtager kortbetalinger om fredagen, og pengene står på din konto om mandagen.

Hvis der er sat flueben ved `Can have pending transactions` på kontoen, har hver indbetaling (i Manager: »Kvittering«), betaling og overførsel på den et felt, der hedder `Cleared`:

| Valg | Betydning |
|---|---|
| `On the same date` | Banken behandlede den på transaktionsdatoen |
| `On a later date` | Angiv den dato, hvor den stod på kontoudtoget. Lad datoen stå tom, så længe du stadig venter: transaktionen er da `Pending` |

I dit bogholderi tæller transaktionen fra sin egen dato. Ved sammenholdelse med kontoudtoget tæller den fra den dato, hvor den blev gennemført. Det er den forskel, der får [bankafstemningen](/banking/reconciliation/) til at fungere.

For en kontantkasse skal du lade `Can have pending transactions` være uden flueben. Kontanter er aldrig afventende. Du kan også lade være med at sætte flueben for en bankkonto, som du udelukkende fylder ved at importere kontoudtog: importerede transaktioner er altid gennemført på deres egen dato.

### Når en afventende transaktion bliver gennemført

På fanen `Bank and Cash Accounts` skal du klikke på tallet under `Pending deposits` eller `Pending withdrawals` for kontoen. Manager viser de transaktioner, der stadig venter. Klik på `Edit` ved den, der er nået frem til banken, og angiv datoen fra kontoudtoget.

## Kontantkonti

Opret en kontantkonto for hvert sted, hvor du har fysiske kontanter: »Butikskasse«, »Håndkasse«. Registrér kontantsalg som indbetalinger i kassen, og registrér det, når du sætter dagens omsætning i banken, som en intern kontooverførsel fra kassen til bankkontoen.

Tæl kontanterne op jævnligt, og sammenlign med saldoen i Manager. Hvis de afviger, skal du registrere en betaling (kassemanko) eller en indbetaling (kasseoverskud) på en konto som for eksempel »Kassedifferencer«.

## Kreditkort

Et kreditkort, der tilhører virksomheden, er en bankkonto med negativ saldo. Køb er betalinger fra kortet, så saldoen falder. Refusioner og betaling af kortregningen bringer den op igen.

1. Tilføj kortet som en bankkonto. Sæt flueben ved `Credit limit` for at registrere kortets maksimum.
2. Registrér hvert køb som en betaling fra kortet.
3. Registrér betalingen af kortregningen som en intern kontooverførsel fra din bankkonto til kortet.

Hvis du allerede skyldte penge på kortet, da du begyndte at bruge Manager, skal du angive dets udgangsbalance som et negativt beløb.

Du kan vise kortet på balancen på to måder. Begge er korrekte.

| Hvor kortet vises | Hvordan | Godt til |
|---|---|---|
| Inde i `Cash & cash equivalents`, som det reducerer | Gør ingenting. Det er standarden | At se med et enkelt blik, hvor mange penge du har tilbage, når kortet er betalt |
| Som gæld | Opret en egen samlekonto til bankkonti under passiver, kaldet for eksempel »Kreditkort«, og vælg den i `Control account` på kortet. Se [Samlekonti](/accountants/control-accounts/) | At se det, du har, og det, du skylder, hver for sig. Bedre, hvis du ikke betaler hele kortgælden hver måned |

På fanen `Bank and Cash Accounts` er kortets saldo negativ i begge tilfælde. Under passiver på fanen `Summary` vises den samme saldo som et positivt skyldigt beløb.

## Importér kontoudtog i stedet for at taste

Hvis din bank giver dig mulighed for at downloade kontoudtog, kan du importere dem og kategorisere linjerne i stedet for at indtaste hver indbetaling og betaling manuelt. Se [Importér kontoudtog](/banking/import-bank-statements/).
