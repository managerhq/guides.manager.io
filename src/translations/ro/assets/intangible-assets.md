---
title: "Active intangibile și amortizare"
navTitle: "Active intangibile"
description: "Programe informatice, licențe, brevete și fond comercial. Aceeași idee ca la mijloacele fixe, pentru lucruri pe care nu le puteți atinge."
sourceHash: "d767ff305c8a"
---
Un activ intangibil este ceva valoros care nu are formă fizică și durează mai mult de un an: un program informatic cumpărat, o licență, un brevet, o marcă, o taxă de franciză, fondul comercial rezultat din cumpărarea unei afaceri.

La fel ca la un mijloc fix, costul lui se repartizează pe durata de viață utilă. Pentru activele intangibile această repartizare se numește peste tot **amortizare**, în timp ce la mijloacele fixe unele etichete din Manager spun „depreciere”. Tot restul funcționează la fel.

| Mijloace fixe | Active intangibile |
|---|---|
| Tabul `Fixed Assets` | Tabul `Intangible Assets` |
| Tabul `Depreciation Entries` | Tabul `Amortization Entries` |
| `Fixed assets, at cost` | `Intangible assets, at cost` |
| `Fixed assets, accumulated depreciation` | `Intangible assets, accumulated amortization` |
| `Fixed assets - depreciation` | `Intangible assets - amortization` |
| `Fixed assets - loss on disposal` | `Intangible assets - loss on disposal` |
| `Depreciation rate` | `Amortization rate` |
| `Depreciation Calculation Worksheet` | `Amortization Calculation Worksheet` |
| `Fixed Asset Summary` | `Intangible Asset Summary` |

## Pașii

1. Activați `Intangible Assets` și `Amortization Entries` cu `Customize`.
2. Creați activul: `New Intangible Asset`, completând `Item name` și `Amortization rate`.
3. Înregistrați achiziția cu o plată sau cu o factură de achiziții. Pe linie alegeți `Intangible assets, at cost` și apoi activul.
4. La sfârșitul fiecărei perioade, înregistrați amortizarea cu `New Amortization Entry`, sau lăsați `Reports` → `Amortization Calculation Worksheet` să o calculeze și faceți clic pe `New Amortization Entry` în raport.
5. Când activul este vândut sau nu mai are nicio valoare, editați-l, bifați `Disposed intangible asset` și introduceți data. Dacă l-ați vândut, înregistrați mai întâi chitanța în `Intangible assets, at cost` → activul, exact ca la un mijloc fix.

Pentru detaliile fiecărui pas, citiți [Mijloace fixe și amortizare](/assets/fixed-assets/) și înlocuiți denumirile cu ajutorul tabelului de mai sus.

Dacă dețineați deja activul înainte să începeți lucrul cu Manager, introduceți costul lui și amortizarea de până atunci în `Settings` → `Starting Balances` → `Intangible Assets`.

::: note Un activ care nu provine dintr-o achiziție
Nu orice activ intangibil este cumpărat printr-o singură tranzacție. O parte din prețul unei afaceri pe care o cumpărați poate fi fond comercial sau o listă de clienți. Costurile de dezvoltare pe care le-ați înregistrat întâi drept cheltuieli pot trebui mai târziu recunoscute ca activ, de exemplu un brevet. În aceste cazuri, o [înregistrare în jurnal](/accountants/journal-entries/) mută suma: debitați `Intangible assets, at cost` → activul și creditați contul în care se află acum costul. Standardele dumneavoastră contabile hotărăsc când este permis acest lucru.
:::

## Ce se încadrează

| De obicei activ intangibil | De obicei cheltuială |
|---|---|
| Un program informatic cumpărat definitiv, cu licență pe mai mulți ani | Abonamente lunare la programe informatice |
| Un brevet sau o marcă pentru a căror dobândire ați plătit | Taxe de reînnoire |
| O taxă de franciză sau de licență care acoperă mai mulți ani | Taxe anuale de licență |
| Fondul comercial plătit la cumpărarea unei afaceri | Publicitate, instruire |

Regulile contabile și fiscale pentru activele intangibile diferă. Întrebați-vă contabilul care dintre costurile dumneavoastră se încadrează.
