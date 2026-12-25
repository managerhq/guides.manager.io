---
title: "Configurarea pentru lucrul real"
navTitle: "Lista de configurare"
description: "O listă de verificare pentru configurarea unei companii reale în Manager, în ordinea care vă scutește cel mai mult de refăcut lucruri."
sourceHash: "f716d3b98d47"
---
Parcurgeți această listă o singură dată. Majoritatea pașilor durează un minut. Fiecare trimite la ghidul care îl explică.

## Înainte de a introduce ceva

| Pas | Unde | Ghid |
|---|---|---|
| Introduceți numele, adresa și sigla companiei | `Settings` → `Business Details` | [Instalarea și crearea unei companii](/start/install/) |
| Stabiliți valuta de referință | `Settings` → `Currencies` → `Base Currency` | [Configurarea valutelor](/currencies/setup/) |
| Stabiliți formatele pentru date și numere | `Settings` → `Date & Number Format` | |
| Activați taburile de care aveți nevoie | `Customize` | [Alegeți taburile](/start/tabs/) |
| Instalați configurarea fiscală a țării dumneavoastră, dacă există | `Extensions` din bara de sus | [Extensii](/customize/extensions/) |

## Construiți structura

| Pas | Unde | Ghid |
|---|---|---|
| Creați conturile de venituri și cheltuieli | `Settings` → `Chart of Accounts` | [Planul de conturi](/accountants/chart-of-accounts/) |
| Creați codurile de taxă, dacă aplicați sau deduceți taxe | `Settings` → `Tax Codes` | [Coduri de taxă](/tax/tax-codes/) |
| Adăugați conturile bancare și de numerar | `Bank and Cash Accounts` | [Conturi bancare și de numerar](/banking/bank-accounts/) |
| Adăugați proprietarii | `Capital Accounts` | [Conturi de capital](/assets/capital-accounts/) |
| Adăugați clienții și furnizorii | `Customers`, `Suppliers` | [Clienți](/sales/customers/), [Furnizori](/purchases/suppliers/) |
| Adăugați articolele de stoc, dacă țineți stocuri | `Inventory Items` | [Noțiuni de bază despre stocuri](/inventory/basics/) |
| Adăugați angajații și elementele de pe fluturașul de salariu, dacă aveți personal | `Employees`, `Settings` → `Payslip Items` | [Angajați](/payroll/employees/) |
| Adăugați mijloacele fixe | `Fixed Assets` | [Mijloace fixe](/assets/fixed-assets/) |

## Aduceți situația de deschidere

Săriți peste această parte dacă firma este nou-nouță.

Alegeți o dată de început, de obicei prima zi a unui exercițiu financiar sau a unei luni. Apoi introduceți ce avea și ce datora firma în ziua dinainte.

| Pas | Unde |
|---|---|
| Soldurile bancare | `Settings` → `Starting Balances` → `Bank and Cash Accounts` |
| Facturile neîncasate de la clienți | Introduceți-o pe fiecare în `Sales Invoices`, cu data ei inițială |
| Facturile neplătite către furnizori | Introduceți-o pe fiecare în `Purchase Invoices`, cu data ei inițială |
| Cantitățile și costul stocurilor | `Settings` → `Starting Balances` → `Inventory Items` |
| Mijloacele fixe: costul și amortizarea de până acum | `Settings` → `Starting Balances` → `Fixed Assets` |
| Împrumuturile, soldurile proprietarilor și alte conturi de bilanț | `Settings` → `Starting Balances` |

Instrucțiunile complete sunt în [Solduri inițiale](/accountants/starting-balances/).

## Faceți ca documentele să arate bine

| Pas | Unde | Ghid |
|---|---|---|
| Activați numerotarea automată a facturilor și termenele de plată implicite | `Form Defaults` din tabul `Sales Invoices` | [Liste și instrumente pentru operațiuni în lot](/customize/lists-and-bulk-tools/) |
| Adăugați instrucțiuni de plată pe facturi | `Settings` → `Footers` | [Teme și subsoluri](/customize/themes-and-footers/) |
| Configurați e-mailul | `Settings` → `Email Settings` | [E-mail](/customize/email/) |

## Protejați-vă munca

| Pas | Ghid |
|---|---|
| Faceți o copie de siguranță și hotărâți cât de des veți face una | [Copii de siguranță și restaurare](/admin/backup/) |
| În ediția server sau cloud, adăugați utilizatori și stabiliți ce are voie să facă fiecare | [Utilizatori și permisiuni](/admin/users-and-permissions/) |

## Verificați

Deschideți tabul `Summary`.

- Este `Cash & cash equivalents` egal cu totalul soldurilor bancare reale de la data de început, plus sau minus ce ați introdus de atunci?
- Corespund `Accounts receivable` și `Accounts payable` cu ce vă datorează clienții și cu ce datorați dumneavoastră furnizorilor?
- Există o linie `Suspense`? Dacă da, faceți clic pe ea și corectați ce se află acolo. Vedeți [Contul pentru sume tranzitorii](/accountants/suspense/).
