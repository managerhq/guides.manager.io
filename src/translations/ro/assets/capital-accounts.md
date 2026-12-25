---
title: "Conturi de capital"
description: "Țineți evidența sumelor pe care fiecare proprietar le-a adus în afacere, le-a retras și le-a câștigat."
sourceHash: "7187821dab87"
---
Un cont de capital înregistrează participația unui proprietar în afacere. Folosiți-l pentru întreprinzători individuali, asociați și membri ai altor afaceri similare conduse de proprietari.

::: owner
Afacerea și proprietarul ei sunt separați în evidența contabilă, chiar dacă legea îi tratează ca pe unul singur. Când mutați banii dumneavoastră în contul bancar al afacerii, afacerea nu i-a câștigat: vi-i datorează. Când scoateți bani pentru dumneavoastră, afacerea nu i-a cheltuit: v-a dat înapoi o parte din participație. Contul de capital este locul în care se înregistrează ambele.
:::

## Configurare

1. Activați `Capital Accounts` cu `Customize`.
2. Faceți clic pe `New Capital Account` și introduceți numele proprietarului. Adăugați câte unul pentru fiecare proprietar.

Toate conturile de capital se însumează în linia `Capital Accounts`, la capitaluri proprii, în bilanț. Soldul fiecăruia se află în tabul `Capital Accounts`.

De câte aveți nevoie depinde de afacere: unul pentru un întreprinzător individual, câte unul pentru fiecare asociat dintr-o societate de persoane, câte unul pentru fiecare beneficiar al unei fiducii, câte unul pentru fiecare membru al unui fond.

Puteți redenumi linia din bilanț, de exemplu „Capitalul proprietarului” pentru un întreprinzător individual. Editați contul în `Settings` → `Chart of Accounts`.

Când un proprietar pleacă, contul lui de capital nu poate fi șters, pentru că există tranzacții care se referă la el. Editați-l și bifați `Inactive`.

## Înregistrarea tranzacțiilor cu proprietarii

| Ce s-a întâmplat | Înregistrați | Linie |
|---|---|---|
| Proprietarul aduce bani în afacere | Chitanță | `Capital Accounts` → proprietarul |
| Proprietarul scoate bani | Plată | `Capital Accounts` → proprietarul |
| Afacerea plătește o factură personală a proprietarului | Plată | `Capital Accounts` → proprietarul |
| Proprietarul plătește un cost al afacerii din buzunarul propriu | [Decont de cheltuieli](/purchases/expense-claims/) cu proprietarul în `Paid by` | Contul de cheltuieli |
| Proprietarul ia stoc pentru el însuși | [Scoatere din gestiune](/inventory/locations-and-write-offs/) | Cont: `Capital Accounts` → proprietarul |
| O plată este parțial personală, de exemplu o factură de telefon | Plată cu două linii | Contul de cheltuieli pentru partea afacerii, `Capital Accounts` → proprietarul pentru rest |

Niciuna dintre acestea nu este venit sau cheltuială, deci niciuna nu modifică profitul.

## Subconturi: din ce este alcătuit soldul

Soldul unui cont de capital este o singură cifră. Ca să vedeți din ce este alcătuit, folosiți subconturi. Mergeți la `Settings` → `Capital subaccounts` și creați, de exemplu:

- Aporturi
- Retrageri
- Cotă din profit

Aceleași subconturi se aplică tuturor conturilor de capital. Când înregistrați în `Capital Accounts`, alegeți apoi proprietarul și subcontul.

`Reports` → `Capital Accounts Summary` arată, pentru fiecare proprietar, soldul inițial, mișcările pe subconturi și soldul final.

## Profitul

Profitul nu se adaugă automat în conturile de capital. El se acumulează în `Retained earnings`.

- **Întreprinzător individual:** îl puteți lăsa acolo. Capitalurile proprii sunt `Capital Accounts` plus `Retained earnings`, și ambele vă aparțin.
- **Societate de persoane:** la sfârșitul anului, repartizați profitul între asociați cu o înregistrare în jurnal. Astfel profitul nu se mai adună an de an în `Retained earnings` și se vede cât din el aparține acum fiecărui asociat.

| Cont | Debit | Credit |
|---|--:|--:|
| Rezultat reportat | 60,000.00 | |
| Conturi de capital → Asociatul A → Cotă din profit | | 36,000.00 |
| Conturi de capital → Asociatul B → Cotă din profit | | 24,000.00 |

Vedeți [Închiderea anului](/accountants/year-end/).

## Salariul proprietarului

În multe țări, un întreprinzător individual sau un asociat nu poate fi angajat al propriei afaceri, iar banii pe care îi ia sunt retrageri, nu salariu. Înregistrați-i în contul lui de capital. Un administrator de societate care este pe statul de plată este un [angajat](/payroll/employees/). Întrebați-vă contabilul care dintre situații este valabilă.

## Societăți comerciale

Capitalurile proprii ale unei societăți sunt de obicei capitalul social și rezultatul reportat, nu conturi de capital. Creați un cont „Capital social” sub `Equity` în planul de conturi. Pentru contul de împrumut al unui administrator sau al unui acționar, folosiți un [cont special](/assets/special-accounts/) sau un cont de datorii.
