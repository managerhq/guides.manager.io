---
title: "Velg fanene dine"
description: "En ny bedrift har fire faner. Slå på de andre etter hvert som du trenger dem. Hvilke du bør velge for vanlige typer bedrifter."
sourceHash: "6e2cf40a48ff"
---
Manager kan gjøre mye, og de fleste bedrifter trenger bare en del av det. Derfor viser en ny bedrift fire faner som alltid er der:

- `Summary`: den økonomiske stillingen og resultatet ditt på et øyeblikk.
- `Journal Entries`: for regnskapsmessige justeringer.
- `Reports`: alle rapporter.
- `Settings`: hvordan bedriften er satt opp.

Alt annet slås på med `Customize`.

## Slå faner av og på

1. Klikk på `Customize` under fanene til venstre.
2. Kryss av for fanene du vil ha.
3. Klikk på `Update`.

Noen faner vises først i listen når du har krysset av for den de er avhengige av. `Receipts` og `Payments` krever `Bank and Cash Accounts`. `Sales Invoices` krever `Customers`. `Credit Notes` krever `Sales Invoices`.

Å slå av en fane sletter aldri noe. En fane som inneholder poster, forblir synlig selv om du fjerner krysset.

## Forslag etter type bedrift

| Du er | Start med disse fanene |
|---|---|
| Frilanser eller konsulent | `Bank and Cash Accounts`, `Receipts`, `Payments`, `Customers`, `Sales Invoices`. Se [En tjenestebedrift med én person](/start/service-business/) |
| En butikk som selger mot kontant betaling | `Bank and Cash Accounts`, `Receipts`, `Payments`, `Inventory Items`, `Suppliers`, `Purchase Invoices` |
| En handels- eller engrosbedrift | Fanene ovenfor pluss `Customers`, `Sales Invoices`, `Sales Orders`, `Purchase Orders`, `Delivery Notes`, `Goods Receipts` |
| En bedrift med ansatte | Legg til `Employees` og `Payslips` |
| En bedrift med utstyr eller kjøretøy | Legg til `Fixed Assets` og `Depreciation Entries` |
| Et selskap med flere deltakere, eller en eneeier som setter inn og tar ut penger | Legg til `Capital Accounts` |

Start i det små. Du kan legge til en fane når som helst, og tidligere poster påvirkes ikke.

Færre faner gir også et enklere program alle andre steder. Kontoene, rapportene, innstillingene og skjemafeltene som hører til en fane, vises først når fanen er slått på.

## Faner du kanskje ikke trenger

| Fane | Du klarer deg uten den hvis |
|---|---|
| `Customers`, `Sales Invoices` | Alle betaler deg på stedet. Registrer en innbetaling (i Manager kalt «Kvittering») og skriv inn navnet på kjøperen |
| `Suppliers`, `Purchase Invoices` | Du betaler for alt når du kjøper det, selv om selgeren gir deg en faktura. Registrer en betaling |
| `Sales Quotes`, `Sales Orders`, `Purchase Quotes`, `Purchase Orders` | Du trenger ikke papirarbeidet. Ingen av dem endrer regnskapet ditt |
| `Inter Account Transfers` | Du har bare én bank- eller kontantkonto |
| `Inventory Transfers` | Alt varelageret er på ett sted |
| `Production Orders` | Du kjøper alt du selger, ferdig produsert |
| `Employees`, `Payslips` | Noen andre kjører lønn for deg, og du registrerer bare totalene |
| `Capital Accounts` | Bedriften er et selskap med aksjonærer. Se [Kapitalkontoer](/assets/capital-accounts/) |

## Alle faner

| Fane | Hva den brukes til | Krever |
|---|---|---|
| `Summary` | Balanse og resultatregnskap på ett skjermbilde | Alltid på |
| `Bank and Cash Accounts` | Bankkontoene, kassene og kredittkortene dine | |
| `Receipts` | Penger mottatt | `Bank and Cash Accounts` |
| `Payments` | Penger betalt | `Bank and Cash Accounts` |
| `Inter Account Transfers` | Penger flyttet mellom dine egne kontoer | `Bank and Cash Accounts` |
| `Bank Reconciliations` | Kontroll av registreringene dine mot kontoutskrifter fra banken | `Bank and Cash Accounts` |
| `Expense Claims` | Kostnader for bedriften som noen har betalt av egen lomme | |
| `Customers` | Personer og bedrifter du selger til på kreditt | |
| `Sales Quotes` | Tilbud du sender til kunder | `Customers` |
| `Sales Orders` | Ordrer kundene har lagt inn | `Customers` |
| `Sales Invoices` | Regninger du sender til kunder | `Customers` |
| `Credit Notes` | Reduksjoner av det en kunde skylder | `Sales Invoices` |
| `Late Payment Fees` | Gebyrer på forfalte fakturaer | `Sales Invoices` |
| `Delivery Notes` | Varer overlevert til kunder | `Customers` |
| `Billable Time` | Timer arbeidet for kunder, som skal faktureres senere | `Sales Invoices` |
| `Withholding Tax Receipts` | Bekreftelser på skatt som kunder har holdt tilbake fra betalinger | `Sales Invoices` |
| `Suppliers` | Personer og bedrifter du kjøper fra på kreditt | |
| `Purchase Quotes` | Tilbud du mottar eller ber om fra leverandører | `Suppliers` |
| `Purchase Orders` | Bestillinger du sender til leverandører | `Suppliers` |
| `Purchase Invoices` | Regninger du mottar fra leverandører | `Suppliers` |
| `Debit Notes` | Reduksjoner av det du skylder en leverandør | `Purchase Invoices` |
| `Goods Receipts` | Varer som er kommet fra leverandører | `Suppliers` |
| `Inventory Items` | Varer du kjøper, lager og selger | |
| `Inventory Transfers` | Varer flyttet mellom lagersteder | `Inventory Items` |
| `Inventory Write-offs` | Varer som er tapt, skadet eller brukt | `Inventory Items` |
| `Production Orders` | Omgjøring av materialer til ferdigvarer | `Inventory Items` |
| `Projects` | Inntekter og kostnader for enkeltoppdrag | |
| `Employees` | Personene du betaler lønn til | |
| `Payslips` | Hva hver ansatt har tjent i en lønnsperiode | `Employees` |
| `Investments` | Aksjer og andre verdipapirer bedriften eier | |
| `Fixed Assets` | Utstyr, kjøretøy, bygninger | |
| `Depreciation Entries` | Den årlige slitasjen på anleggsmidler | `Fixed Assets` |
| `Intangible Assets` | Programvare, lisenser, patenter | |
| `Amortization Entries` | Det årlige forbruket av immaterielle eiendeler | `Intangible Assets` |
| `Capital Accounts` | Hver eiers andel i bedriften | |
| `Special Accounts` | Lån, depositum og andre kontoer du trenger mange av | |
| `Journal Entries` | Manuelle debet- og kreditposteringer | Alltid på |
| `Folders` | Gruppering av poster som hører sammen | |
| `Reports` | Alle rapporter | Alltid på |
| `Settings` | Oppsett | Alltid på |

Hver fane er forklart i sin egen veiledning. Se [Alle faner](/reference/tabs/) for lenker.
