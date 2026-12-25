---
title: "Conturi de control"
description: "Liniile din bilanț care totalizează clienții, furnizorii, conturile bancare și celelalte evidențe analitice, și cum le puteți împărți."
sourceHash: "9ddcd3f29660"
---
Un cont de control este o singură linie din bilanț care ține locul multor solduri individuale.

::: owner
`Accounts receivable` din bilanțul dumneavoastră spune că clienții vă datorează în total 12,400. Nu spune cine. Tabul `Customers` o spune: fiecare client are propriul sold, iar soldurile însumate dau 12,400. Linia din bilanț este contul de control. Lista clienților din spatele ei se numește evidență analitică.
:::

## Conturile de control pe care le creează Manager

| Evidență analitică (tab) | Cont de control implicit | Unde se află |
|---|---|---|
| `Bank and Cash Accounts` | `Cash & cash equivalents` | Active |
| `Customers` | `Accounts receivable` | Active |
| `Suppliers` | `Accounts payable` | Datorii |
| `Inventory Items` | `Inventory on hand` | Active |
| `Fixed Assets` | `Fixed assets, at cost` și `Fixed assets, accumulated depreciation` | Active |
| `Intangible Assets` | `Intangible assets, at cost` și `Intangible assets, accumulated amortization` | Active |
| `Investments` | `Investments` | Active |
| `Employees` | `Employee clearing account` | Datorii |
| `Capital Accounts` | `Capital Accounts` | Capitaluri proprii |
| `Special Accounts` | `Special Accounts` | Active |

Fiecare apare când adăugați prima fișă în tabul lui.

## Folosirea unui cont de control într-o tranzacție

Când alegeți un cont de control pe o linie, Manager întreabă la ce cont analitic vă referiți:

- `Accounts receivable` cere câmpul `Customer` și, opțional, `Invoice`.
- `Accounts payable` cere câmpul `Supplier` și, opțional, `Invoice`.
- `Fixed assets, at cost` cere câmpul `Fixed asset`.
- `Capital Accounts` cere contul de capital.
- `Employee clearing account` cere câmpul `Employee`.

Dacă lăsați contul analitic gol, Manager nu poate ști al cui sold să îl modifice și înregistrează suma în `Suspense`.

## De ce ați putea dori mai multe

Varianta implicită vă dă o singură linie pentru fiecare evidență analitică. Uneori nu este de ajuns:

| Situație | Conturi de control proprii de creat |
|---|---|
| Un card de credit este o datorie, nu un activ | Un cont de control de datorii „Carduri de credit” pentru conturi bancare |
| Vreți ca fiecare bancă să apară pe linia ei | Câte un cont de control pentru fiecare bancă |
| Împrumuturi acordate părților afiliate și primite de la ele, ținute drept conturi speciale | „Împrumuturi acordate” la active și „Împrumuturi primite” la datorii |
| Vehiculele și utilajele arătate separat | „Vehicule, la cost”, „Utilaje, la cost” și conturile corespunzătoare de amortizare cumulată |
| Materiile prime și produsele finite arătate separat | Două conturi de control pentru stocuri |
| Creanțe comerciale și necomerciale | Două conturi de control pentru clienți |
| Salarii de plată și împrumuturi acordate personalului | Două conturi de control pentru angajați |

## Creați un cont de control propriu

1. Mergeți la `Settings` → `Control Accounts`.
2. Alegeți felul de evidență analitică pentru care este.
3. Faceți clic pe `New Control Account`.
4. Completați `Name`, opțional `Code`, și alegeți în `Group` grupul din bilanț în care își are locul. Faceți clic pe `Create`.

## Atribuiți-i fișe

De îndată ce există cel puțin un cont de control propriu pentru o evidență analitică, fiecare fișă din acea evidență are în formular un câmp `Control account`.

1. Deschideți fișa cu `Edit`: contul bancar, clientul, mijlocul fix și așa mai departe.
2. Alegeți contul de control în `Control account`.
3. Faceți clic pe `Update`.

Dacă lăsați câmpul gol, fișa rămâne pe contul de control implicit. Mijloacele fixe au două câmpuri, unul pentru cost și unul pentru amortizarea cumulată.

Toate tranzacțiile fișei, trecute și viitoare, se mută imediat pe noul cont de control. Dacă nicio fișă nu mai folosește contul de control implicit, acesta dispare din planul de conturi. El rămâne totuși cel implicit: o fișă nouă cu câmpul `Control account` gol îl aduce înapoi.

::: example Mijloace fixe pe categorii
O afacere vrea terenurile și clădirile, autovehiculele și mobilierul pe linii separate, fiecare cu amortizarea ei cumulată.

1. În `Settings` → `Control Accounts`, creați trei conturi de control pentru mijloace fixe la cost: „Terenuri și clădiri”, „Autovehicule” și „Mobilier”.
2. Creați încă trei pentru amortizarea cumulată: „Terenuri și clădiri, amortizare cumulată” și la fel pentru celelalte două.
3. Puneți-le pe toate șase în același grup din bilanț, astfel încât fiecare linie de cost să stea lângă linia ei de amortizare.
4. Editați fiecare activ din tabul `Fixed Assets` și alegeți-i cele două conturi de control.
:::

::: example Un card de credit
1. `Settings` → `Control Accounts`, felul conturi bancare, `New Control Account`, numele „Carduri de credit”, grupul `Liabilities`.
2. `Bank and Cash Accounts` → `New Bank or Cash Account`, numele „Visa firmă”, `Control account` „Carduri de credit”.
3. Înregistrați cumpărăturile cu cardul ca plăți din „Visa firmă”. Înregistrați achitarea cardului ca transfer între conturi din contul dumneavoastră bancar în „Visa firmă”.

Soldul cardului apare acum la datorii.
:::

## Când nu mai aveți nevoie de unul

Deschideți contul de control cu `Edit` și bifați `Inactive`. El este ascuns din listele de selecție și își păstrează istoricul. Numai conturile de control create de dumneavoastră pot fi făcute inactive, nu și cele predefinite.
