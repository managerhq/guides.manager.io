---
title: "Raportet tatimore dhe pagesa e tatimit"
description: "Nxirrni shifrat për deklaratën tuaj tatimore, kontrollojini dhe regjistroni pagesën ndaj administratës tatimore."
navTitle: "Raportet tatimore"
sourceHash: "b35b156167b0"
---
Në fund të çdo periudhe tatimore ju duhen dy gjëra: shifrat që do të vendosni në deklaratë dhe një regjistrim i pagesës ose i rimbursimit.

## Raportet

Ato gjenden në skedën `Reports`, nën titullin `Tax Codes`, pasi të keni një kod tatimor.

| Raporti | Tregon | Përdoreni për |
|---|---|---|
| `Tax Summary` | Për çdo kod tatimor: tatimin e mbledhur mbi shitjet, tatimin e paguar mbi blerjet dhe shumën neto | Shifrat kryesore të deklaratës |
| `Tax Audit` | Për çdo kod tatimor: shitjet dhe blerjet neto dhe tatimin, me mundësi zbërthimi deri te çdo transaksion | Kontrollin e shifrave dhe përgjigjet për pyetjet rreth tyre |
| `Tax Totals` | Për çdo kod tatimor dhe përbërës: totalin para tatimit, tatimin, totalin me tatim të përfshirë | Deklaratat që kërkojnë qarkullimin e tatueshëm |
| `Tax Transactions` | Çdo rresht të tatuar në periudhë | Një listë të plotë, për rishikim ose eksport |
| `Tax Reconciliation` | Llogaritë e tatimit: gjendjen fillestare, tatimin që rrjedh nga kodet tatimore, pagesat dhe rimbursimet, gjendjen përfundimtare | Të vërtetuar se bilanci përputhet me deklaratat tuaja |
| `Taxable Sales per Customer` | Shitjet e tatueshme të grupuara sipas klientit | Deklaratat që listojnë klientët |
| `Taxable Purchases per Supplier` | Blerjet e tatueshme të grupuara sipas furnitorit | Deklaratat që listojnë furnitorët |

## Krijimi i një raporti

1. Klikoni emrin e raportit, pastaj `New Report`.
2. Shkruani periudhën te `From` dhe `To`.
3. Zgjidhni `Accounting method`:
   - `Accrual basis`: tatimi llogaritet në datën e faturës.
   - `Cash basis`: tatimi llogaritet kur fatura paguhet, në përpjesëtim me shumën e paguar.
4. Klikoni `Create`.

Raportet ruhen. Periudhën tjetër, hapni raportin e periudhës së kaluar, klikoni `Clone` dhe ndryshoni datat.

## Kontrolloni para se të deklaroni

1. **Zbrazni llogarinë `Suspense`** dhe kategorizoni të gjitha transaksionet bankare të importuara. Çdo gjë e pakategorizuar nuk ka kod tatimor.
2. **Hapni `Tax Audit`** dhe hidhuni një sy transaksioneve të secilit kod. Kërkoni blerje me një kod të tipit të shitjeve, si dhe shuma të mëdha ose të panjohura.
3. **Kërkoni kodet që mungojnë.** Klikoni gjendjen e një llogarie të ardhurash te `Summary` dhe kontrolloni që çdo rresht që duhet të ketë tatim ta ketë.
4. **Barazoni.** Te `Tax Reconciliation`, gjendja përfundimtare e `Tax payable` duhet të jetë shuma që do të paguani, plus çdo gjë e papaguar nga periudhat e mëparshme.

## Regjistrimi i pagesës

Kur i paguani administratës tatimore:

1. `Payments` → `New Payment`.
2. `Paid from`: llogaria juaj bankare. `Payee`: `Other`, administrata tatimore.
3. Rreshti: `Account` `Tax payable`. Shuma: sa keni paguar. **Pa kod tatimor.**

| Llogaria kontabël | Debitim | Kreditim |
|---|--:|--:|
| Detyrime tatimore të pagueshme | 1,850.00 | |
| Mjetet monetare dhe ekuivalentët e tyre | | 1,850.00 |

Një rimbursim nga administrata tatimore është, në të njëjtën mënyrë, një arkëtim te `Tax payable`.

Pas pagesës, `Tax payable` duhet të tregojë vetëm tatimin e lindur pas mbarimit të periudhës për të cilën keni paguar.

## Rrumbullakimi dhe rregullimet

Deklaratat shpesh rrumbullakohen në njësi të plota. Nëse paguani 1,850 dhe librat tregojnë 1,850.37, shuma prej 0.37 mbetet te `Tax payable`. Mbylleni me një regjistrim të vogël kontabël në një llogari shpenzimesh ose të ardhurash.

Gjobat dhe interesat që ngarkon administrata tatimore nuk janë tatim: regjistrojini në një llogari shpenzimesh, jo te `Tax payable`.

## Mbyllja e periudhës

Pas deklarimit, vendoseni [datën e mbylljes](/accountants/lock-date/) në ditën e fundit të periudhës, që shifrat që keni raportuar të mos ndryshojnë dot.

## Deklaratat sipas vendit

Deklaratat e disa vendeve kanë kuti që nuk përputhen një për një me kodet tatimore. Shikoni te `Extensions` në shiritin e sipërm për vendin tuaj: disa shtesa ofrojnë një fletë pune ose një deklaratë në formatin zyrtar. Shihni [Shtesat](/customize/extensions/).
