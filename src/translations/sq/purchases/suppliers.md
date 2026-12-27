---
title: "Furnitorët"
description: "Shtoni bizneset nga të cilat blini me kredi dhe mbani shënim sa i detyroheni secilit."
sourceHash: "d66bb6988759"
---
Furnitor në Manager është dikush që ju dërgon fatura të cilat i paguani më vonë. Për gjërat që i paguani në vend nuk ju duhet kartelë furnitori: regjistroni një [pagesë](/banking/receipts-and-payments/) dhe shkruani emrin.

Aktivizoni skedën `Suppliers` te `Customize`.

## Shtoni një furnitor

Hapni `Suppliers`, klikoni `New Supplier`, plotësoni formularin dhe klikoni `Create`.

| Fusha | Çfarë bën |
|---|---|
| `Name` | Emri i furnitorit |
| `Code` | Opsionale. Mund ta shkruani në vend të emrit |
| `Credit limit` | Shuma më e madhe që furnitori ju lejon t'i detyroheni. Manager tregon sa ka mbetur |
| `Currency` | Shfaqet nëse keni valuta të huaja. Porositë, faturat dhe notat e debitimit për furnitorin janë atëherë në atë valutë |
| `Address` | Shtypet në porositë e furnizimit |
| `Email` | Përdoret kur e dërgoni një porosi furnizimi me email |
| `Division` | Shfaqet nëse përdorni sektorë |
| `Control account` | Shfaqet nëse keni krijuar llogari kontrolli të përshtatura për furnitorët |
| `Inactive` | E fsheh furnitorin nga listat |

Një furnitor që ka transaksione nuk mund të fshihet, sepse transaksionet do të mbeteshin pa furnitor. Në vend të kësaj, shënoni `Inactive`. Furnitorët joaktivë qëndrojnë në fund të listës `Suppliers`, të zbehur, ku mund t'i ndryshoni dhe ta hiqni sërish shenjën.

`Code` nuk shërben vetëm për futje të shpejtë: ai dallon dy furnitorë me të njëjtin emër, ose dy departamente porosish të së njëjtës shoqëri që i keni krijuar si furnitorë të veçantë. Për të regjistruar çdo gjë tjetër për një furnitor, për shembull një person kontakti, shtoni një [fushë të përshtatur](/customize/custom-fields/).

## Lexoni listën

| Kolona | Kuptimi |
|---|---|
| `Accounts payable` | Sa i detyroheni furnitorit tani, në valutën e tij. Klikoni për të parë transaksionet |
| `Status` | `Paid` kur gjendja është zero, `Unpaid` kur i detyroheni ju atij, `Overpaid` kur ju detyrohet ai juve |
| `Available credit` | `Credit limit` minus `Accounts payable` |
| `Qty to receive` | Mallra që furnitori i ka faturuar, por që nuk kanë mbërritur ende |
| `Qty awaiting invoice` | Mallra që kanë mbërritur, por që furnitori nuk i ka faturuar |
| `Withholding tax payable` | Tatimi që keni mbajtur nga pagesat për furnitorin dhe që ia detyroheni ende administratës tatimore |
| `Purchase Invoices`, `Purchase Orders`, `Purchase Quotes`, `Debit Notes`, `Goods Receipts`, `Payments` | Sa ka nga secila. Klikoni për t'i parë |

Totali i kolonës `Accounts payable` është rreshti `Accounts payable` në bilancin tuaj.

## Kartelat dhe vjetërsia e detyrimeve

| Raporti | Tregon |
|---|---|
| `Aged Payables` | Faturat e papaguara të furnitorëve sipas vonesës së tyre. Përdoreni për të planifikuar pagesat |
| `Supplier Summary` | Gjendjen fillestare, shumën e faturuar, shumën e paguar dhe gjendjen përfundimtare për secilin furnitor në një periudhë |
| `Supplier Statements (Unpaid Invoices)` | Faturat e papaguara të një furnitori |
| `Supplier Statements (Transactions)` | Gjithçka me një furnitor në një periudhë, për ta krahasuar me kartelën që ju ka dërguar ai |

Kartelat e furnitorëve janë për përdorimin tuaj. Rrallë i dërgohen furnitorit.

Në `Supplier Statements (Transactions)`, debitë dhe kreditë shihen nga këndvështrimi i asaj që detyroheni: fatura është kredi, sepse e rrit borxhin, kurse pagesa është debi.

Në kartelë del vetëm ajo që ka kaluar përmes `Accounts payable`. Një faturë që e keni paguar me një pagesë të thjeshtë në një llogari shpenzimi nuk del aty, edhe nëse e keni zgjedhur furnitorin te `Payee`.

## Kur nuk ju duhen fare furnitorët

Nëse e paguani çdo faturë sapo mbërrin, mund t'i anashkaloni `Suppliers` dhe `Purchase Invoices` dhe ta regjistroni secilën faturë si pagesë në një llogari shpenzimi. Humbni mundësinë të shihni sa detyroheni, sepse asnjëherë nuk detyroheni gjatë.

Mund t'i ndërthurni të dyja: fatura për furnitorët që ju japin kredi, pagesa të thjeshta për dyqanin, shërbimet komunale dhe gjithçka që blihet me kartë. Mbani parasysh se një pagesë e thjeshtë nuk e shfrytëzon një paradhënie ose kredit që keni te një furnitor dhe nuk bëhet pjesë e historikut të atij furnitori. Për këtë, regjistroni një faturë blerjeje dhe paguajeni.

Përdorni furnitorët dhe faturat e blerjeve kur:

- i paguani faturat ca kohë pasi i keni marrë,
- doni që shpenzimet të llogariten në muajin të cilit i përkasin, jo në muajin kur paguani,
- blini stok me kredi, ose
- ju duhet një listë e asaj që detyroheni.
