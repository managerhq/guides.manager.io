---
title: "Notat e debitimit"
description: "Regjistroni pakësimin e asaj që i detyroheni një furnitori, për kthime mallrash, faturime të tepërta dhe rabate."
sourceHash: "c7f8e7cf32bd"
---
Nota e debitimit është binjakja e notës së kreditimit në anën e blerjeve. Ajo pakëson atë që i detyroheni një furnitori dhe pakëson shpenzimin ose stokun që keni regjistruar.

Furnitorët zakonisht e quajnë dokumentin që ju dërgojnë „notë kreditimi“, sepse nga ana e tyre është e tillë. Në Manager ju e regjistroni si notë debitimi.

Përdoreni kur:

- i ktheni mallra furnitorit,
- furnitori ju ka faturuar më tepër dhe e korrigjon, ose
- furnitori ju jep një rabat pas faturimit.

Aktivizoni `Debit Notes` te `Customize`.

## Krijoni një notë debitimi

Nga fatura e blerjes: `Copy to` → `New Debit Note`. Hiqni rreshtat që nuk preken dhe përshtatni të tjerët.

Ose klikoni `New Debit Note`.

| Fusha | Çfarë të shkruani |
|---|---|
| `Issue date` | Data në dokumentin e kreditimit të furnitorit |
| `Reference` | Numri i dokumentit të furnitorit |
| `Supplier` | Nga kush vjen |
| `Purchase Invoice` | Fatura me të cilën lidhet, ose lëreni në `Automatic` |
| Rreshtat | Të njëjtët artikuj ose llogari si në faturë, me sasitë dhe çmimet që po anulohen |
| `Also acts as goods receipt` | Për artikujt e stokut të kthyer: mallrat dalin nga stoku juaj me këtë notë debitimi |

Shkruani numra pozitivë.

Nëse përdorni fletëhyrje dhe mallrat e kthyera ishin pranuar me një të tillë, mund ta lini `Also acts as goods receipt` pa shenjë dhe daljen e mallrave ta regjistroni me një fletëhyrje me sasi negative.

Nota e debitimit është për evidencën tuaj. Zakonisht nuk i dërgohet furnitorit.

## Çfarë bën

Një notë debitimi për 100 plus 10% tatim:

| Llogaria kontabël | Debitim | Kreditim |
|---|--:|--:|
| Llogaritë e pagueshme (furnitori) | 110.00 | |
| Llogaria e shpenzimit, ose Stoku në dispozicion | | 100.00 |
| Detyrime tatimore të pagueshme | | 10.00 |

- Nëse fatura është e papaguar, gjendja e saj bie.
- Nëse e kishit paguar tashmë, furnitori ju detyrohet juve. Statusi i tij bëhet `Overpaid`. Krediti shfrytëzohet nga fatura e tij e ardhshme.

Nëse te `Purchase Invoice` keni zgjedhur një faturë të paguar, krediti mbetet në atë faturë dhe vetë fatura tregon `Overpaid`. Lëreni fushën në `Automatic` nëse doni që krediti të shkojë te fatura e ardhshme. Shihni [Faturat e blerjeve](/purchases/purchase-invoices/).

::: note Nëse blerja nuk ishte faturë
Nota e debitimit e pakëson `Accounts payable`. Nëse keni blerë me një pagesë të thjeshtë, asgjë nuk ka kaluar përmes `Accounts payable`, prandaj mos e përdorni. Kur paratë kthehen, regjistroni një arkëtim në të njëjtën llogari shpenzimi ose në të njëjtin artikull si blerja.
:::

## Kthimi i parave

Nëse furnitori ju kthen paratë në vend që të lërë një kredit:

1. `Receipts` → `New Receipt`.
2. `Paid by`: `Supplier`, dhe zgjidheni.
3. Rreshti: `Accounts payable` → furnitori. Shuma: paratë e kthyera.
