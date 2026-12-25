---
title: "Vælg dine faner"
description: "En ny virksomhed har fire faner. Slå de andre til, efterhånden som du får brug for dem. Hvilke du skal vælge til almindelige typer af virksomheder."
sourceHash: "6e2cf40a48ff"
---
Manager kan meget, og de fleste virksomheder har kun brug for en del af det. Derfor viser en ny virksomhed fire faner, som altid er der:

- `Summary`: din økonomiske stilling og dit resultat med ét blik.
- `Journal Entries`: til regnskabsmæssige reguleringer.
- `Reports`: alle rapporter.
- `Settings`: hvordan virksomheden er sat op.

Alt andet slås til med `Customize`.

## Slå faner til og fra

1. Klik på `Customize` under fanerne til venstre.
2. Sæt flueben ved de faner, du vil have.
3. Klik på `Update`.

Nogle faner dukker først op i listen, når du har sat flueben ved den fane, de afhænger af. `Receipts` og `Payments` kræver `Bank and Cash Accounts`. `Sales Invoices` kræver `Customers`. `Credit Notes` kræver `Sales Invoices`.

Der bliver aldrig slettet noget, når du slår en fane fra. En fane, der indeholder poster, bliver ved med at være synlig, selv om du fjerner fluebenet.

## Forslag efter virksomhedstype

| Du er | Begynd med disse faner |
|---|---|
| Freelancer eller konsulent | `Bank and Cash Accounts`, `Receipts`, `Payments`, `Customers`, `Sales Invoices`. Se [En enkeltmandsvirksomhed, der sælger tjenesteydelser](/start/service-business/) |
| En butik, der sælger kontant | `Bank and Cash Accounts`, `Receipts`, `Payments`, `Inventory Items`, `Suppliers`, `Purchase Invoices` |
| En handels- eller engrosvirksomhed | Ovenstående plus `Customers`, `Sales Invoices`, `Sales Orders`, `Purchase Orders`, `Delivery Notes`, `Goods Receipts` |
| En virksomhed med medarbejdere | Tilføj `Employees` og `Payslips` |
| En virksomhed med udstyr eller køretøjer | Tilføj `Fixed Assets` og `Depreciation Entries` |
| Et interessentskab eller en eneejer, der sætter penge ind og tager penge ud | Tilføj `Capital Accounts` |

Begynd i det små. Du kan tilføje en fane når som helst, og tidligere poster bliver ikke påvirket.

Færre faner giver også et enklere program alle andre steder. De konti, rapporter, indstillinger og formularfelter, der hører til en fane, vises først, når fanen er slået til.

## Faner, du måske ikke har brug for

| Fane | Du kan undvære den i dette tilfælde |
|---|---|
| `Customers`, `Sales Invoices` | Alle betaler dig med det samme. Registrér en indbetaling (i Manager: »Kvittering«), og skriv køberens navn |
| `Suppliers`, `Purchase Invoices` | Du betaler alt, når du køber det, også selv om sælgeren giver dig en faktura. Registrér en betaling |
| `Sales Quotes`, `Sales Orders`, `Purchase Quotes`, `Purchase Orders` | Du har ikke brug for papirarbejdet. Ingen af dem ændrer dine konti |
| `Inter Account Transfers` | Du har kun én bank- eller kontantkonto |
| `Inventory Transfers` | Hele lageret ligger ét sted |
| `Production Orders` | Du køber alt det, du sælger, som færdigvarer |
| `Employees`, `Payslips` | En anden står for din lønkørsel, og du registrerer kun totalerne |
| `Capital Accounts` | Virksomheden er et selskab med aktionærer. Se [Kapitalkonti](/assets/capital-accounts/) |

## Alle faner

| Fane | Hvad den bruges til | Kræver |
|---|---|---|
| `Summary` | Balance og resultatopgørelse på ét skærmbillede | Altid slået til |
| `Bank and Cash Accounts` | Dine bankkonti, kontantkasser, kreditkort | |
| `Receipts` | Modtagne penge | `Bank and Cash Accounts` |
| `Payments` | Udbetalte penge | `Bank and Cash Accounts` |
| `Inter Account Transfers` | Penge flyttet mellem dine egne konti | `Bank and Cash Accounts` |
| `Bank Reconciliations` | Kontrol af dine registreringer mod kontoudtog fra banken | `Bank and Cash Accounts` |
| `Expense Claims` | Virksomhedsudgifter, som nogen har betalt af egen lomme | |
| `Customers` | Personer og virksomheder, du sælger til på kredit | |
| `Sales Quotes` | Tilbud, du sender til kunder | `Customers` |
| `Sales Orders` | Ordrer, som kunder har afgivet | `Customers` |
| `Sales Invoices` | Regninger, du sender til kunder | `Customers` |
| `Credit Notes` | Nedsættelser af det, en kunde skylder | `Sales Invoices` |
| `Late Payment Fees` | Gebyrer på forfaldne fakturaer | `Sales Invoices` |
| `Delivery Notes` | Varer udleveret til kunder | `Customers` |
| `Billable Time` | Timer, du har arbejdet for kunder, og som skal faktureres senere | `Sales Invoices` |
| `Withholding Tax Receipts` | Dokumentation for skat, som kunder har tilbageholdt i deres betalinger | `Sales Invoices` |
| `Suppliers` | Personer og virksomheder, du køber hos på kredit | |
| `Purchase Quotes` | Tilbud, du modtager eller indhenter fra leverandører | `Suppliers` |
| `Purchase Orders` | Ordrer, du afgiver hos leverandører | `Suppliers` |
| `Purchase Invoices` | Regninger, du modtager fra leverandører | `Suppliers` |
| `Debit Notes` | Nedsættelser af det, du skylder en leverandør | `Purchase Invoices` |
| `Goods Receipts` | Varer, der er ankommet fra leverandører | `Suppliers` |
| `Inventory Items` | Varer, du køber, fremstiller og sælger | |
| `Inventory Transfers` | Varer flyttet mellem lagerlokationer | `Inventory Items` |
| `Inventory Write-offs` | Varer, der er gået tabt, beskadiget eller brugt | `Inventory Items` |
| `Production Orders` | Forarbejdning af materialer til færdigvarer | `Inventory Items` |
| `Projects` | Indtægter og omkostninger for de enkelte opgaver | |
| `Employees` | De personer, du udbetaler løn til | |
| `Payslips` | Hvad hver medarbejder har tjent i en lønperiode | `Employees` |
| `Investments` | Aktier og andre værdipapirer, som virksomheden ejer | |
| `Fixed Assets` | Udstyr, køretøjer, bygninger | |
| `Depreciation Entries` | Den årlige nedslidning af anlægsaktiver | `Fixed Assets` |
| `Intangible Assets` | Software, licenser, patenter | |
| `Amortization Entries` | Det årlige forbrug af immaterielle aktiver | `Intangible Assets` |
| `Capital Accounts` | Hver ejers andel i virksomheden | |
| `Special Accounts` | Lån, deposita og andre konti, du har brug for mange af | |
| `Journal Entries` | Manuelle debet- og kreditposteringer | Altid slået til |
| `Folders` | Gruppering af poster, der hører sammen | |
| `Reports` | Alle rapporter | Altid slået til |
| `Settings` | Opsætning | Altid slået til |

Hver fane er forklaret i sin egen vejledning. I [Alle faner](/reference/tabs/) finder du links til dem.
