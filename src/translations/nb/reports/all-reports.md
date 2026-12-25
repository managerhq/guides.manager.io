---
title: "Alle rapporter"
description: "Alle innebygde rapporter, gruppert som på fanen Rapporter, med hva hver av dem viser og når du bruker den."
sourceHash: "c36742b912e4"
---
Fanen `Reports` grupperer rapportene under overskrifter. En rapport vises bare når funksjonen den hører til, er i bruk: lagerrapporter vises når du har fanen `Inventory Items`, avgiftsrapporter når du har en skattekode. I rapportnavnene bruker Manager også ordet «skatt» om avgift.

Hvordan du oppretter, kloner og deler en rapport, kan du lese om i [Regnskapsoppstillinger](/reports/financial-statements/).

## Årsregnskap

| Rapport | Viser |
|---|---|
| `Profit and Loss Statement` | Inntekter, kostnader og nettoresultat for en periode |
| `Profit and Loss Statement by Group` | Detaljene i én gruppe i resultatregnskapet |
| `Balance Sheet` | Eiendeler, gjeld og egenkapital på en dato |
| `Balance Sheet by Group` | Detaljene i én gruppe i balansen |
| `Cash Flow Statement` | Kontantbevegelser fordelt på drifts-, investerings- og finansieringsaktiviteter |
| `Statement of Changes in Equity` | Inngående saldo, resultat, andre bevegelser og utgående saldo for hver egenkapitalkonto |

## Prognoser

| Rapport | Viser |
|---|---|
| `Profit and Loss Statement (Actual vs Budget)` | Faktiske tall mot budsjettbeløp som du legger inn i rapporten |
| `Forecast Profit & Loss Statement` | Det forventede resultatet ut fra prognosene dine. Vises når det finnes en prognose under `Settings` → `Forecasts` |

Se [Budsjetter og prognoser](/reports/financial-statements/#budgets-and-forecasts).

## Kontanter og kontantekvivalenter

| Rapport | Viser |
|---|---|
| `Receipts & Payments Summary` | Penger inn og ut per konto i en periode |
| `Bank Account Summary` | Inngående saldo, innbetalinger (i Manager kalt «Kvitteringer»), betalinger og utgående saldo for hver bankkonto |

## Finans

| Rapport | Viser |
|---|---|
| `Trial Balance` | Debet- eller kreditsaldoen på hver konto |
| `General Ledger Summary` | Inngående saldo, debet, kredit og utgående saldo for hver konto |
| `General Ledger Transactions` | Hver føring, eventuelt for én konto |

## Skattekode

| Rapport | Viser |
|---|---|
| `Tax Audit` | Nettobeløp og avgift for hver skattekode, med drill-down |
| `Tax Summary` | Innkrevd og betalt avgift for hver kode, og nettobeløpet |
| `Tax Totals` | Sum før avgift, avgift og sum etter avgift for hver kode |
| `Tax Reconciliation` | Bevegelser på avgiftskontoene |
| `Tax Transactions` | Hver linje med avgift |
| `Taxable Sales per Customer` | Avgiftspliktig salg per kunde |
| `Taxable Purchases per Supplier` | Avgiftspliktige kjøp per leverandør |

Se [Avgiftsrapporter](/tax/tax-reports/).

## Kunder

| Rapport | Viser | Bruk den til å |
|---|---|---|
| `Aged Receivables` | Ubetalte fakturaer gruppert etter hvor lenge de har vært forfalt | Purre på betaling |
| `Customer Summary` | Inngående saldo, fakturert, mottatt og utgående saldo per kunde | Gjennomgå en periode |
| `Customer Statements (Unpaid Invoices)` | Én kundes utestående fakturaer | Sende en påminnelse |
| `Customer Statements (Transactions)` | Én kundes aktivitet med løpende saldo | Avstemme en saldo med kunden |

## Leverandører

| Rapport | Viser |
|---|---|
| `Aged Payables` | Ubetalte kjøpsfakturaer etter alder |
| `Supplier Summary` | Inngående saldo, fakturert, betalt og utgående saldo per leverandør |
| `Supplier Statements (Unpaid Invoices)` | Én leverandørs utestående fakturaer |
| `Supplier Statements (Transactions)` | Én leverandørs aktivitet |

## Fakturaer

| Rapport | Viser |
|---|---|
| `Sales Invoice Totals by Customer` | Salg per kunde |
| `Sales Invoice Totals by Item` | Salg per vare |
| `Sales Invoice Totals by Custom Field` | Salg gruppert etter et av de egendefinerte feltene dine |

## Lager

| Rapport | Viser |
|---|---|
| `Inventory Value Summary` | Inngående verdi, kjøp, produksjon, justeringer, varekostnad og utgående verdi per vare |
| `Inventory Quantity Summary` | Det samme i enheter |
| `Inventory Profit Margin` | Salg, varekostnad, fortjeneste og margin per vare |
| `Inventory Price List` | Salgspriser |
| `Inventory Costing Calculation Worksheet` | Utgående mengde og verdi etter en valgt verdsettelsesmetode |
| `Inventory Quantity by Location` | Mengde du har hos deg per lagersted |

Se [Grunnleggende om lager](/inventory/basics/).

## Anleggsmidler og Imaterielle eiendeler

| Rapport | Viser |
|---|---|
| `Fixed Asset Summary` | Kostpris, avskrivninger og bokført verdi per anleggsmiddel |
| `Depreciation Calculation Worksheet` | Beregnet avskrivning for en periode, og hva som gjenstår å føre |
| `Intangible Asset Summary` | Kostpris, amortisering og bokført verdi |
| `Amortization Calculation Worksheet` | Beregnet amortisering for en periode |

## Ansatte og Lønnsslipp

| Rapport | Viser |
|---|---|
| `Employee Summary` | Lønnsslippsummer per ansatt |
| `Employee Statements (Transactions)` | Lønnsslipper og betalinger for én ansatt |
| `Payslip Summary` | Summer per lønnsslippelement |
| `Payslip Totals per Item and Employee` | Summer per element, fordelt på ansatte |

## Annet

| Overskrift | Rapport | Viser |
|---|---|---|
| Ansattutlegg | `Expense Claims Summary` | Utlegg betalt av utleggsbetalere, per betaler. Utlegg betalt av ansatte og eiere er ikke med |
| Kapitalregnskap | `Capital Accounts Summary` | Bevegelser på hver eiers konto |
| Fakturerbar tid | `Billable Time Summary` | Tid per kunde og status |
| Avdelinger | `Division Exception Report` | Transaksjoner uten avdeling |
| Investeringer | `Realized investment gains (losses)` | Gevinster ved salg av investeringer |
| Valutaer | `Realized Currency Gains and Losses` | Valutagevinster på oppgjorte saldoer |
| Tilpasset Rapporter | `Custom Reports` | Rapporter du utformer selv |

## Hvilken rapport svarer på spørsmålet mitt?

| Spørsmål | Rapport |
|---|---|
| Tjener jeg penger? | `Profit and Loss Statement` |
| Hva eier jeg, og hva skylder jeg? | `Balance Sheet` |
| Hvor ble det av pengene? | `Cash Flow Statement` |
| Hvem skylder meg penger, og hvor forsinket er de? | `Aged Receivables` |
| Hva må jeg betale snart? | `Aged Payables` |
| Hvor mye avgift skylder jeg? | `Tax Summary` |
| Hvilke produkter gir størst fortjeneste? | `Inventory Profit Margin` |
| Hvem er de største kundene mine? | `Sales Invoice Totals by Customer` |
| Hva kostet lønningene? | `Payslip Summary` |
| Hva trenger regnskapsføreren min? | `Trial Balance`, `General Ledger Transactions` og en [sikkerhetskopi](/admin/backup/) |

Hvis ingen av dem passer, se [Tilpassede rapporter og avanserte spørringer](/reports/custom-reports/).
