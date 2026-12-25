---
title: "Profitul nu înseamnă bani în cont"
description: "De ce o firmă profitabilă poate rămâne fără bani, ce înseamnă contabilitatea de angajamente și contabilitatea de casă și cum vă lasă Manager să le vedeți pe amândouă."
sourceHash: "eaab2c916b02"
---
Cei care abia au pornit o afacere se uită adesea la soldul din bancă pentru a judeca cum merge firma. Nu este numărul potrivit pentru asta. O firmă poate fi profitabilă și fără lichidități sau poate pierde bani având un sold sănătos în bancă.

## De ce diferă cele două

Patru lucruri mișcă numerarul fără să atingă profitul sau profitul fără să atingă numerarul:

| Eveniment | Numerar | Profit |
|---|---|---|
| Facturați un client care plătește luna viitoare | Deocamdată nicio schimbare | Crește acum |
| Un furnizor vă facturează și plătiți luna viitoare | Deocamdată nicio schimbare | Scade acum |
| Cumpărați echipamente sau stocuri | Scade acum | Deocamdată nicio schimbare (devine cheltuială mai târziu, ca amortizare sau când stocul este vândut) |
| Luați un împrumut, rambursați un împrumut ori proprietarul aduce sau scoate bani | Se schimbă | Nu se schimbă niciodată |

## Două moduri de a socoti

**Contabilitatea de angajamente** socotește veniturile atunci când le câștigați (data facturii) și cheltuielile atunci când le angajați (data facturii furnizorului). Așa măsoară contabilii performanța și așa vă ține Manager contabilitatea.

**Contabilitatea de casă** socotește veniturile atunci când intră banii și cheltuielile atunci când ies banii. Unele autorități fiscale permit firmelor mici să raporteze în acest fel.

Exemplul de mai jos este aceeași firmă, socotită în ambele moduri. Pornește cu o singură factură: schimbați luna în care este emisă și luna în care este plătită. Apoi folosiți butonul „+ Adaugă” din partea de sus ca să adăugați plăți parțiale, iar după aceea o factură de la furnizor și chiria.

<div data-widget="cash-accrual"></div>

## Același exemplu într-un tabel

Un client este facturat cu 4,000 în ianuarie, plătește jumătate în februarie și restul în martie. O factură de 1,500 de la un furnizor are data în ianuarie și este plătită în februarie. Chiria este de 500 pe lună.

| Luna | Angajamente: venituri | Angajamente: cheltuieli | Angajamente: profit | Casă: venituri | Casă: cheltuieli | Casă: profit |
|---|--:|--:|--:|--:|--:|--:|
| Ianuarie | 4,000 | 2,000 | 2,000 | 0 | 500 | (500) |
| Februarie | 0 | 500 | (500) | 2,000 | 2,000 | 0 |
| Martie | 0 | 500 | (500) | 2,000 | 500 | 1,500 |
| Aprilie | 0 | 500 | (500) | 0 | 500 | (500) |
| **Total** | **4,000** | **3,500** | **500** | **4,000** | **3,500** | **500** |

Totalurile coincid. Diferă doar momentul.

## În Manager alegeți pentru fiecare raport

Nu îi spuneți niciodată programului „această companie ține contabilitate de casă”. Introduceți întotdeauna facturile la data la care au fost emise și chitanțele la data la care au intrat banii. Apoi, la fiecare raport, alegeți în câmpul `Accounting method` una dintre opțiunile `Accrual basis` sau `Cash basis`. Prima este numele dat pe ecran contabilității de angajamente, a doua contabilității de casă.

- `Profit and Loss Statement`, `Balance Sheet`, `Trial Balance` și rapoartele fiscale au toate această opțiune.
- Tabul `Summary` are o casetă de bifat, `Show balances on cash basis`, în formularul deschis cu `Edit`.

În contabilitatea de casă, Manager socotește fiecare factură proporțional cu partea din ea care a fost plătită. O factură plătită pe jumătate arată jumătate din venit și jumătate din taxă. Facturile neplătite dispar din `Accounts receivable` și `Accounts payable`.

::: tip Pe care să o folosesc?
Folosiți contabilitatea de angajamente pentru a conduce afacerea: ea vă spune dacă într-adevăr câștigați bani. Folosiți contabilitatea de casă doar acolo unde o cer regulile fiscale. Dacă nu sunteți sigur care vi se aplică, întrebați contabilul sau autoritatea fiscală.
:::

## Urmărirea banilor

Ca să vedeți unde s-au dus banii, folosiți următoarele:

- Tabul `Bank and Cash Accounts` arată soldul fiecărui cont.
- Raportul `Cash Flow Statement` explică variația numerarului într-o perioadă, împărțită în activități de exploatare, de investiții și de finanțare.
- Raportul `Aged Receivables` arată cine vă datorează bani și de cât timp. Facturile neîncasate sunt profit pe care încă nu îl puteți cheltui.

Mai multe în [Situații financiare](/reports/financial-statements/).
