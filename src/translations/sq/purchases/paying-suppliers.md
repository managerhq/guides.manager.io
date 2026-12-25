---
title: "Pagesa e furnitorëve"
description: "Regjistroni pagesën e faturave të furnitorëve, pagesat e pjesshme, pagesat paraprake dhe kompensimin."
sourceHash: "f6985db32757"
---
Kur paguani faturën e një furnitori, regjistroni një pagesë te `Accounts payable`. Shpenzimi është llogaritur kur keni regjistruar faturën e blerjes, prandaj pagesa nuk duhet të shkojë sërish në një llogari shpenzimi.

## Rruga e shkurtër

1. Hapni faturën e blerjes me `View`.
2. Klikoni `Copy to` → `New Payment`.
3. Manager plotëson furnitorin, llogarinë, faturën dhe detyrimin e mbetur. Vendosni fushën `Date` dhe zgjidhni llogarinë te `Paid from`.
4. Klikoni `Create`.

## Rruga e gjatë

Në një pagesë të re:

1. `Payee`: `Supplier`, dhe zgjidhni furnitorin.
2. Në rresht, `Account`: `Accounts payable`. Pastaj zgjidhni furnitorin te `Supplier` dhe faturën te `Invoice`, ose lëreni në `Automatic`.
3. Shkruani shumën.

## Çfarë bën

| Llogaria kontabël | Debitim | Kreditim |
|---|--:|--:|
| Llogaritë e pagueshme (furnitori) | 550.00 | |
| Mjetet monetare dhe ekuivalentët e tyre (llogaria bankare) | | 550.00 |

## Disa fatura në një pagesë

Shtoni një rresht për çdo faturë, ose përdorni një rresht të vetëm me `Invoice` në `Automatic`. Përputhja automatike funksionon si për klientët: paratë shkojnë te faturat e papaguara të furnitorit sipas radhës së afatit të pagesës. Shihni [Arkëtimi i pagesave](/sales/getting-paid/) për rregullin dhe për një shembull që mund ta provoni.

Për të paguar gjithçka që i detyroheni një furnitori, me secilën faturë të emërtuar: hapni `Reports` → `Supplier Statements (Unpaid Invoices)`, shikoni kartelën e furnitorit dhe klikoni `Copy to` → `New Payment`. Pagesa ka një rresht për çdo faturë të papaguar. Hiqni rreshtat që nuk po i paguani, zgjidhni llogarinë te `Paid from` dhe klikoni `Create`.

## Pagesat e pjesshme

Shkruani sa keni paguar. Për pjesën tjetër, fatura mban një shumë te `Balance due`.

## Pagesa paraprake

Disa furnitorë kërkojnë një paradhënie para se të dorëzojnë.

1. Regjistroni një pagesë te `Accounts payable` → furnitori, pa faturë.
2. Statusi i furnitorit bëhet `Overpaid`: ai ju detyrohet mallrat ose paratë.
3. Kur mbërrin fatura e tij dhe e regjistroni, paradhënia zbatohet mbi të automatikisht.

Në paradhënie:

- Mos zgjidhni asgjë te `Item`, edhe nëse paradhënia është për stok. Ende nuk është blerë asgjë. Mallrat i regjistron fatura e blerjes.
- Lëreni `Tax Code` bosh, përveç rastit kur rregullat tuaja tatimore e trajtojnë vetë paradhënien si të tatueshme. Pyesni kontabilistin tuaj nëse nuk jeni të sigurt.

I njëjti trajtim vlen për një paradhënie hoteli, një parapagim për një shërbim komunal ose garancinë që qiramarrësi i paguan qiradhënësit, për sa kohë furnitori do t'ju faturojë më vonë. Paradhënia shfrytëzohet vetëm nga një faturë blerjeje. Një pagesë e thjeshtë në një llogari shpenzimi e lë aty ku është.

## Zbritjet për pagesë të hershme

Një furnitor ofron 5% zbritje nëse paguani brenda 10 ditëve. Ju e pranoni. Zbritja është ulje çmimi dhe Manager-it duhet t'i tregohet për të, përndryshe fatura mbetet 5% e papaguar.

Një faturë për 300.00 plus 10% tatim bën 330.00. Ju paguani 313.50. Zbritja është 16.50.

**Me notë debitimi.** Regjistroni një [notë debitimi](/purchases/debit-notes/) për furnitorin, me faturën të zgjedhur te `Purchase Invoice`:

- Rreshti: e njëjta llogari shpenzimi si në faturë, ose një llogari më vete si „Zbritje të përfituara“, nëse doni të shihni sa kurseni. `Unit price` 16.50, i njëjti `Tax Code`, dhe `Amounts are tax inclusive` e shënuar.

Gjendja e faturës bie në 313.50. Paguani atë shumë.

| Llogaria kontabël | Debitim | Kreditim |
|---|--:|--:|
| Llogaritë e pagueshme (furnitori) | 16.50 | |
| Llogaria e shpenzimit | | 15.00 |
| Detyrime tatimore të pagueshme | | 1.50 |

**Pa notë debitimi.** Vendoseni zbritjen në vetë pagesën, si rresht të dytë me shumë negative:

| Rreshti | Llogaria | Kodi i Tatimit | Shuma |
|---|---|---|--:|
| 1 | `Accounts payable` → furnitori → fatura | | 330.00 |
| 2 | Llogaria e shpenzimit | 10% | −16.50 |

Totali i pagesës është 313.50, fatura është paguar tërësisht dhe regjistrimet janë të njëjtat.

Nëse fatura kishte rreshta me norma të ndryshme tatimi, përdorni një rresht zbritjeje për çdo normë.

::: warning A e pakëson zbritja tatimin?
Në shumicën e vendeve zbritja për pagesë të hershme e ul çmimin, pra ul edhe tatimin që mund të zbritni, si më sipër. Në disa vende jo. Atëherë mos vendosni kod tatimi në rreshtin e zbritjes. Kontrolloni rregullin e vendit tuaj.
:::

## Furnitori ju jep një kredit

Nëse furnitori e pakëson atë që i detyroheni, regjistroni një [notë debitimi](/purchases/debit-notes/). Nëse ju kthen para, regjistroni një arkëtim nga furnitori te `Accounts payable`.

## Kompensimi me gjendjen e një klienti

Kur e njëjta palë është edhe klient, edhe furnitor, dhe bini dakord t'i kompensoni të dyja gjendjet me njëra-tjetrën, përdorni një regjistrim kontabël:

| Llogaria kontabël | Debitim | Kreditim |
|---|--:|--:|
| Llogaritë e pagueshme → furnitori | 300.00 | |
| Llogaritë e arkëtueshme → klienti | | 300.00 |

## Planifikimi i pagesave

`Reports` → `Aged Payables` (raporti i vjetërsisë; në ekran ka të njëjtin emër si llogaria) tregon faturat e papaguara sipas vjetërsisë. Në skedën `Purchase Invoices`, renditni sipas `Due date` ose `Days overdue`.

## Pagesat që vijnë me një import bankar

Nëse paguani nga banka online dhe importoni pasqyrën bankare, pagesa vjen e pakategorizuar. Kategorizojeni te `Accounts payable` → furnitori. Për furnitorët që i paguani rregullisht, këtë mund ta bëjë një [rregull bankar](/banking/bank-rules/).
