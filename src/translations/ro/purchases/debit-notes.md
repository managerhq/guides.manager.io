---
title: "Note de debit"
description: "Înregistrați o reducere a sumei pe care o datorați unui furnizor, pentru retururi, suprafacturări și rabaturi."
sourceHash: "c7f8e7cf32bd"
---
Nota de debit este perechea, pe partea de achiziții, a notei de credit. Ea reduce suma pe care o datorați unui furnizor și reduce cheltuiala sau stocul pe care le-ați înregistrat.

Furnizorii numesc de obicei documentul pe care vi-l trimit „notă de credit”, pentru că din punctul lor de vedere asta este. În Manager îl introduceți ca notă de debit.

Folosiți o notă de debit atunci când:

- returnați bunuri furnizorului,
- furnizorul v-a facturat prea mult și corectează, sau
- furnizorul vă acordă un rabat după facturare.

Activați `Debit Notes` cu `Customize`.

## Crearea unei note de debit

Din factura de achiziții: `Copy to` → `New Debit Note`. Ștergeți liniile care nu sunt afectate și ajustați restul.

Sau faceți clic pe `New Debit Note`.

| Câmp | Ce introduceți |
|---|---|
| `Issue date` | Data de pe documentul de creditare al furnizorului |
| `Reference` | Numărul documentului furnizorului |
| `Supplier` | De la cine este |
| `Purchase Invoice` | Factura la care se referă, sau lăsați pe `Automatic` |
| Linii | Aceleași articole sau conturi ca pe factură, cu cantitățile și prețurile care se stornează |
| `Also acts as goods receipt` | Pentru articolele de stoc returnate: bunurile ies din stocul dumneavoastră odată cu această notă de debit |

Introduceți numere pozitive.

Dacă folosiți recipise de bunuri și bunurile returnate fuseseră primite cu o astfel de recipisă, puteți în schimb să lăsați `Also acts as goods receipt` nebifat și să înregistrați ieșirea bunurilor cu o recipisă de bunuri cu cantitate negativă.

Nota de debit este pentru evidența dumneavoastră. În mod normal nu o trimiteți furnizorului.

## Ce face

O notă de debit de 100 plus taxă de 10%:

| Cont | Debit | Credit |
|---|--:|--:|
| Datorii furnizori (furnizorul) | 110.00 | |
| Contul de cheltuieli sau Inventar pe mana | | 100.00 |
| TVA de plată | | 10.00 |

- Dacă factura este neplătită, soldul ei scade.
- Dacă plătiserăți deja, furnizorul vă datorează dumneavoastră. Starea lui devine `Overpaid`. Creditul este folosit de următoarea lui factură.

Dacă ați ales în `Purchase Invoice` o factură plătită, creditul rămâne pe acea factură, iar factura însăși arată `Overpaid`. Lăsați câmpul pe `Automatic` dacă vreți ca acest credit să meargă la următoarea factură. Vedeți [Facturi de achiziții](/purchases/purchase-invoices/).

::: note Dacă achiziția nu a fost o factură
O notă de debit reduce `Accounts payable`. Dacă ați cumpărat printr-o plată simplă, nimic nu a trecut prin `Accounts payable`, deci nu folosiți o notă de debit. Când banii se întorc, înregistrați o chitanță pe același cont de cheltuieli sau pe același articol ca la achiziție.
:::

## Recuperarea banilor

Dacă furnizorul vă restituie banii în loc să vă lase un credit:

1. `Receipts` → `New Receipt`.
2. `Paid by`: `Supplier`, apoi alegeți furnizorul.
3. Linie: `Accounts payable` → furnizorul. Suma: valoarea restituită.
