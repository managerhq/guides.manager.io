---
title: "Note de credit și rambursări"
description: "Reduceți suma datorată de un client pentru retururi, erori sau reduceri și dați bani înapoi."
sourceHash: "d6652e82c708"
---
O notă de credit este opusul unei facturi. Reduce ceea ce vă datorează clientul și vă reduce veniturile cu aceeași sumă. Folosiți-o atunci când:

- clientul returnează bunuri,
- ați facturat prea mult,
- conveniți asupra unei reduceri după facturare, sau
- o factură nu ar fi trebuit emisă, iar clientul a primit-o deja.

Activați `Credit Notes` din `Customize`.

## Creați o notă de credit

Cel mai rapid este să porniți de la factură: deschideți-o, apoi `Copy to` → `New Credit Note`. Manager copiază clientul și liniile și leagă nota de credit de factură. Eliminați liniile care nu se creditează și ajustați cantitățile sau prețurile.

Sau faceți clic pe `New Credit Note` în tabul `Credit Notes`.

| Câmp | Ce introduceți |
|---|---|
| `Issue date` | Data creditării |
| `Reference` | Numărul notei de credit |
| `Customer` | Cine este creditat |
| `Sales Invoice` | Factura la care se referă. Lăsați afișat `Automatic` pentru ca Manager să aplice creditul asupra celor mai vechi facturi ale clientului |
| Linii | Ce se creditează: același articol sau cont, aceeași cantitate și același preț ca pe factură |
| `Amounts are tax inclusive` | La fel ca pe factură |
| `Also acts as delivery note` | Pentru articolele de stoc returnate: bunurile reintră în stoc odată cu această notă de credit |

Introduceți cantitățile și sumele ca numere pozitive. O notă de credit înseamnă deja „minus”.

::: tip O reducere de preț fără ca ceva să se întoarcă
Dacă acordați o reducere la un articol de stoc, iar clientul păstrează bunurile, lăsați `Qty` necompletat pe linia respectivă și introduceți valoarea reducerii la `Unit price`. Fără cantitate, nota de credit reduce veniturile și nu atinge stocul.
:::

Dacă folosiți note de livrare și nu bifați `Also acts as delivery note`, înregistrați întoarcerea bunurilor cu o [notă de livrare](/sales/delivery-notes/) care are `Qty` negativă.

## Ce efect are

O notă de credit de 200 plus taxă de 10%:

| Cont | Debit | Credit |
|---|--:|--:|
| Vânzări | 200.00 | |
| TVA de plată | 20.00 | |
| Creanțe (clientul) | | 220.00 |

- Dacă factura este neplătită, soldul ei scadent scade cu 220.
- Dacă factura fusese deja plătită, clientul are acum un credit de 220 în contul lui. Starea lui devine `Overpaid`.

Pentru articolele de stoc, bunurile returnate reintră în `Inventory on hand`, iar costul vânzărilor este stornat.

## Dați banii înapoi

Dacă clientul are un credit și vrea să îi fie rambursat în loc să îl păstreze pentru data viitoare, înregistrați o plată:

1. `Payments` → `New Payment`.
2. `Payee`: `Customer`, apoi alegeți clientul.
3. Linia: la `Account` alegeți `Accounts receivable`, apoi clientul. Suma: valoarea rambursării.
4. `Create`.

Soldul clientului revine la zero. Introduceți suma ca număr pozitiv. Dacă rambursarea ține de o anumită factură, alegeți-o la `Invoice`; altfel lăsați `Automatic`.

::: warning Plata doar mută bani
O plată de rambursare către `Accounts receivable` nu vă reduce veniturile sau taxa și nu readuce bunurile în stoc. Asta face nota de credit. Dacă clientului i se cuvine o rambursare din cauza unui retur sau a unei facturări în plus, emiteți mai întâi nota de credit, apoi plătiți creditul pe care îl creează.
:::

## Rambursarea unei vânzări cu plata pe loc

O vânzare înregistrată cu o chitanță, fără factură, nu a trecut niciodată prin `Accounts receivable`, așa că o notă de credit nu are ce să reducă. Stornați vânzarea în același fel în care a fost înregistrată: cu o chitanță, folosind numere negative.

1. Deschideți chitanța inițială și faceți clic pe `Clone` sau începeți cu `New Receipt`.
2. Păstrați câte o linie pentru fiecare lucru rambursat, cu același `Item` sau `Account` și același `Tax Code` ca la vânzare.
3. Faceți `Qty` negativă pentru bunurile care se întorc. Dacă nu există coloana `Qty`, bifați `Column` → `Qty`. Pentru o reducere de preț fără retur, lăsați `Qty` necompletat și introduceți suma ca număr negativ.
4. `Create`. Chitanța are un total negativ: banii ies din contul bancar, iar veniturile și taxa scad.

::: warning Nu rambursați vânzările de articole cu o plată
Pe o plată, un articol de stoc înseamnă că îl cumpărați. O rambursare introdusă astfel este tratată ca o achiziție: nu stornează vânzarea și nici costul ei și modifică costul mediu al articolului. O chitanță cu o cantitate negativă este tratată ca o vânzare în sens invers. Bunurile revin în `Inventory on hand`, iar costul vânzărilor este stornat.
:::

Dacă cel care a cumpărat cu plata pe loc este creat și ca client și preferă un credit în contul lui în locul banilor, puteți emite în schimb o notă de credit.

## Ce să folosiți

| Situație | Ce faceți |
|---|---|
| Factura are o greșeală și nu a fost trimisă | Editați factura |
| Factura a fost trimisă și o parte din ea trebuie stornată | Notă de credit pentru acea parte |
| Factura a fost trimisă și este greșită în întregime | Notă de credit pentru întreaga sumă, apoi o factură nouă, corectă |
| Se rambursează o vânzare cu plata pe loc, fără factură | O chitanță negativă. Vedeți [Rambursarea unei vânzări cu plata pe loc](#refunding-a-cash-sale) |
| Clientul a plătit prea mult din greșeală | Nicio notă de credit. Plata în plus este deja un credit. Rambursați-o cu o plată sau lăsați-o pentru următoarea factură |
| Un client nu va plăti niciodată | Notă de credit, dacă regulile fiscale vă permit să recuperați taxa; altfel o [înregistrare în jurnal](/accountants/journal-entries/) pentru creanța nerecuperabilă |
