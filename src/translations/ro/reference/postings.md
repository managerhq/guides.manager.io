---
title: "Ce înregistrează fiecare tranzacție"
description: "Referință: debitele și creditele pe care Manager le deduce din fiecare tip de document, inclusiv efectele asupra taxelor, stocurilor și valutelor."
sourceHash: "68c539744401"
---
Manager păstrează documente și deduce din ele cartea mare. Această pagină arată ce înregistrează fiecare document. Folosiți-o ca să anticipați efectul unui document, ca să explicați o cifră sau când scrieți un program care creează documente prin [API](/admin/api/).

Convenții:

- **Dr** înseamnă debit, **Cr** înseamnă credit.
- Înregistrările poartă data documentului, dacă nu se precizează altfel.
- „Contul rândului” înseamnă contul ales pe rând sau contul care decurge din articolul de pe rând.
- Conturile de control sunt înregistrate întotdeauna împreună cu contul lor analitic: clientul, furnizorul, angajatul, activul și așa mai departe.
- Sumele sunt convertite în valuta de referință la cursul de schimb al documentului.

## Documente care nu înregistrează nimic

Acestea consemnează intenții sau mișcări fizice. Nu modifică niciodată soldul unui cont.

| Document | Efect |
|---|---|
| Ofertă de preț, ofertă de achiziție | Niciunul |
| Comandă de vânzare | `Qty reserved` |
| Comandă de achiziție | `Qty on order` |
| Notă de livrare | `Qty on hand` scade. `Qty to deliver` scade sau, dacă bunurile nu sunt încă facturate, crește `Qty to invoice` (cantitatea de facturat) |
| Recipisă de bunuri | `Qty on hand` crește. `Qty to receive` scade sau, dacă bunurile nu sunt încă facturate, crește `Qty awaiting invoice` |
| Transfer de inventar | `Qty on hand` se mută între locații |

Vedeți [Cantitățile pe care le urmărește Manager](/inventory/quantities/).

## Bancă și numerar

### Chitanță

| | Cont |
|---|---|
| Dr | Contul bancar sau de numerar (în cadrul `Cash & cash equivalents`), cu totalul |
| Cr | Contul rândului, cu suma netă a fiecărui rând |
| Cr | Contul codului de taxă (de obicei `Tax payable`), cu taxa de pe fiecare rând |

Efecte suplimentare:

- Un rând cu un articol de stoc este o vânzare pe loc: înregistrează în plus perechea pentru costul vânzărilor arătată la Factură de vânzare și reduce `Qty on hand` și `Qty owned`.
- Un rând fără cont se înregistrează în `Suspense`.
- Cu `Fixed total`, orice diferență între total și rânduri se înregistrează în `Suspense`.

### Plată

| | Cont |
|---|---|
| Dr | Contul rândului, cu suma netă a fiecărui rând |
| Dr | Contul codului de taxă, cu taxa de pe fiecare rând |
| Cr | Contul bancar sau de numerar, cu totalul |

Un rând cu un articol de stoc debitează `Inventory on hand` și mărește `Qty on hand` și `Qty owned`.

### Transfer între conturi

| | Cont |
|---|---|
| Dr | Contul bancar în care intră banii |
| Cr | Contul bancar din care se plătește |

Cele două conturi bancare sunt înregistrate direct. Contul `Inter Account Transfers` este folosit numai când un transfer este înregistrat ca o plată și o chitanță separate, fiecare încadrată pe acest cont: vedeți [Transferuri între conturi](/banking/transfers/).

### Reconciliere bancară

Nu înregistrează nimic. Compară soldul unui extras cu tranzacțiile decontate.

## Vânzări

### Factură de vânzare

| | Cont |
|---|---|
| Dr | `Accounts receivable` (clientul, această factură), cu totalul |
| Cr | Contul rândului, cu suma netă a fiecărui rând. Pentru un articol de stoc: `Inventory - sales` sau contul de venituri personalizat al articolului |
| Cr | Contul codului de taxă, cu taxa |

Pentru fiecare rând cu un articol de stoc, în plus:

| | Cont | Sumă |
|---|---|---|
| Dr | `Inventory - cost` sau contul de cheltuieli personalizat al articolului | Cantitatea × costul unitar al articolului la data facturii |
| Cr | `Inventory on hand` | Aceeași |

Opțiuni:

| Opțiune | Înregistrare |
|---|---|
| `Rounding` | Diferența din rotunjire, în `Rounding expense` |
| `Withholding tax` | Dr `Withholding tax receivable` (clientul), Cr `Accounts receivable`, cu suma reținută |

Cantități: `Qty owned` scade. `Qty to deliver` crește sau, dacă este bifat `Also acts as delivery note`, scade `Qty on hand`. Dacă bunurile au fost livrate înaintea facturii, `Qty to invoice` scade, iar `Qty to deliver` nu se schimbă.

### Notă de credit

Inversul unei facturi de vânzare.

| | Cont |
|---|---|
| Dr | Contul rândului, suma netă |
| Dr | Contul codului de taxă, taxa |
| Cr | `Accounts receivable` (clientul; factura aleasă sau cea potrivită automat) |

Pentru articolele de stoc: Dr `Inventory on hand`, Cr `Inventory - cost`, la costul unitar de la data notei de credit.

### Penalitate de întârziere la plată

| | Cont |
|---|---|
| Dr | `Accounts receivable` (clientul, factura) |
| Cr | `Late payment fees` |

### Timp facturabil

| Când | Dr | Cr |
|---|---|---|
| La introducere | `Billable time` (clientul) | `Billable time - movement` |
| La facturare, la data facturii | `Billable time - movement` | `Billable time` (clientul) |
| | (iar rândul facturii creditează `Billable time - invoiced`) | |
| La anulare, la data anulării | `Billable time - movement` | `Billable time` (clientul) |

### Chitanță de reținere la sursă

| | Cont |
|---|---|
| Dr | `Withholding tax` |
| Cr | `Withholding tax receivable` (clientul) |

## Achiziții

### Factură de achiziții

| | Cont |
|---|---|
| Dr | Contul rândului, suma netă. Pentru un articol de stoc: `Inventory on hand` |
| Dr | Contul codului de taxă, taxa |
| Cr | `Accounts payable` (furnizorul, această factură), cu totalul |

Opțiuni:

| Opțiune | Înregistrare |
|---|---|
| `Freight-in` | Costul transportului se adaugă la rândurile de stoc, proporțional cu valoarea lor |
| `Withholding tax` | Dr `Accounts payable`, Cr `Withholding tax payable` (furnizorul) |

Cantități: `Qty owned` crește. `Qty to receive` crește sau, dacă este bifat `Also acts as goods receipt`, crește `Qty on hand`. Dacă bunurile au fost recepționate înaintea facturii, `Qty awaiting invoice` scade, iar `Qty to receive` nu se schimbă.

### Notă de debit

Inversul unei facturi de achiziții: Dr `Accounts payable`; Cr contul rândului sau `Inventory on hand`; Cr taxa.

### Solicitare de cheltuieli

| | Cont |
|---|---|
| Dr | Contul rândului, suma netă |
| Dr | Contul codului de taxă, taxa |
| Cr | Depinde de `Paid by`: un angajat → `Employee clearing account`; un cont de capital → `Capital Accounts`; un plătitor de cheltuieli → `Expense claims` |

## Salarii

### Fluturaș de salariu

| | Cont | Sumă |
|---|---|---|
| Dr | Contul de cheltuieli al fiecărui element de câștig | Câștigurile |
| Cr | Contul fiecărui element de deducere | Deducerile |
| Cr | `Employee clearing account` (angajatul) | Plata netă = câștiguri − deduceri |
| Dr | Contul de cheltuieli al fiecărui element de contribuție | Contribuțiile |
| Cr | Contul de datorii al fiecărui element de contribuție | Contribuțiile |

## Active

### Înregistrare de amortizare a mijloacelor fixe

| | Cont |
|---|---|
| Dr | `Fixed assets - depreciation` sau contul de cheltuieli personalizat al activului |
| Cr | `Fixed assets, accumulated depreciation` (activul) |

### Înregistrare de amortizare a activelor intangibile

| | Cont |
|---|---|
| Dr | `Intangible assets - amortization` |
| Cr | `Intangible assets, accumulated amortization` (activul) |

### Scoaterea din evidență a unui mijloc fix sau a unui activ intangibil

Nu este un document: rezultă din bifarea casetei de scoatere din evidență de pe activ. La data scoaterii din evidență:

| | Cont | Sumă |
|---|---|---|
| Dr | Amortizarea cumulată (activul) | Amortizarea cumulată |
| Dr | `Fixed assets - loss on disposal` sau contul ales | Valoarea contabilă |
| Cr | `Fixed assets, at cost` (activul) | Costul |

Încasările din vânzare înregistrate pe activ, la cost, cu o dată egală cu data scoaterii din evidență sau anterioară ei, reduc suma care ajunge la pierderea din scoaterea din evidență. Vedeți [Mijloace fixe](/assets/fixed-assets/).

## Stocuri

### Scoatere din gestiune a stocului

| | Cont | Sumă |
|---|---|---|
| Dr | Contul de scoatere din gestiune ales (implicit: contul de cheltuieli pentru stocurile scoase din gestiune) | Cantitatea × costul unitar la acea dată |
| Cr | `Inventory on hand` | Aceeași |

### Comandă de producție

| | Cont | Sumă |
|---|---|---|
| Cr | `Inventory on hand`, pentru fiecare material | Cantitatea × costul unitar |
| Cr | Fiecare cont de costuri din afara stocului adăugat | Suma introdusă |
| Dr | `Inventory on hand`, pentru articolul finit | Totalul celor de mai sus |

### Cost unitar

Fiecare „cost unitar” de mai sus este înregistrarea articolului din `Settings` → `Inventory Unit Costs` cu cea mai recentă dată care nu depășește data tranzacției. Dacă nu există nicio înregistrare, costul este zero. Vedeți [Costul stocurilor](/inventory/costing/).

## Înregistrare în jurnal

Exact debitele și creditele introduse, plus rândurile de taxă acolo unde se folosește un cod de taxă. O diferență neechilibrată se înregistrează în `Suspense`.

## Solduri inițiale

Fiecare sold inițial se înregistrează în propriul cont și își ia contrapartida din `Retained earnings`. Soldurile inițiale vin înaintea tuturor tranzacțiilor datate. Vedeți [Solduri inițiale](/accountants/starting-balances/).

## Taxe

| Pe rând | Înregistrare |
|---|---|
| Sumă fără taxă | Suma netă în contul rândului; taxa este adăugată și înregistrată în contul codului de taxă |
| Sumă cu taxa inclusă | Taxa = suma ÷ (100 + cota) × cota, scoasă din sumă; restul în contul rândului |
| Cod cu `Reverse charged` | Taxa este înregistrată de două ori, ca debit și ca credit, cu rezultat net zero |
| Cod cu `Pass-through (100%)` | Întreaga sumă a rândului în contul codului de taxă |
| Un cod cu mai multe cote | Fiecare componentă în contul ei |

## Înregistrări pe care Manager le adaugă la raportare

Acestea nu sunt stocate și nu sunt legate de un document. Sunt calculate de fiecare dată când se rulează un raport.

| Înregistrare | Ce face | Vedeți |
|---|---|---|
| Profitul în capitalurile proprii | Fiecare înregistrare într-un cont de venituri sau de cheltuieli este socotită și în `Retained earnings` din bilanț | [Închiderea anului](/accountants/year-end/) |
| Reevaluarea valutelor | Recalculează fiecare sold în valută la cel mai recent curs care nu depășește data raportului; diferența merge în `Foreign exchange gains (losses)` | [Câștiguri și pierderi valutare](/currencies/gains-and-losses/) |
| Reevaluarea investițiilor | Recalculează fiecare investiție la cantitate × cel mai recent preț de piață; diferența merge în `Investment gains (losses)` | [Investiții](/assets/investments/) |
| Stoc negativ | Mută valoarea articolelor cu cantitate deținută zero sau negativă din `Inventory on hand` în `Negative inventory clearing` | [Probleme cu stocurile](/inventory/troubleshooting/) |
| Potrivirea automată a facturilor | Aplică chitanțele, plățile și creditele care nu indică nicio factură asupra facturilor, în ordinea scadenței | [Încasarea facturilor](/sales/getting-paid/) |
| Contabilitate de casă | Când un raport folosește `Cash basis`: elimină partea neplătită din veniturile, cheltuielile și taxa fiecărei facturi | [Profitul nu înseamnă bani în cont](/concepts/profit-vs-cash/) |
| Împrumut între divizii | Echilibrează fiecare divizie când o tranzacție implică mai multe divizii | [Divizii și proiecte](/accountants/divisions-and-projects/) |
