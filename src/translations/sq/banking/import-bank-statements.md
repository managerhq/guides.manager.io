---
title: "Importimi i pasqyrave bankare"
description: "Shkarkoni nga banka juaj një skedar me pasqyrën, importojeni dhe kthejini rreshtat në arkëtime dhe pagesa të kategorizuara."
sourceHash: "620e975c6a2b"
---
Në vend që të shkruani çdo arkëtim dhe pagesë, mund të shkarkoni një skedar nga banka juaj dhe ta lini Manager-in t'i krijojë. Pastaj i tregoni Manager-it se për çfarë ishte secili.

## 1. Shkarkoni një skedar nga banka juaj

Në shërbimin tuaj bankar online, kërkoni „eksporto“ ose „shkarko transaksionet“. Zgjidhni njërin nga këto formate, nëse ofrohet:

| Formati | Prapashtesa e skedarit | Shënime |
|---|---|---|
| OFX, QFX, QBO | `.ofx`, `.qfx`, `.qbo` | I besueshëm |
| QIF | `.qif` | I besueshëm |
| MT940 | `.sta`, `.swi`, `.940` | I besueshëm |
| CAMT.052, CAMT.053 | `.camt052`, `.camt053`, `.xml` | I besueshëm |
| IIF | `.iif` | I besueshëm |
| CSV | `.csv` | Funksionon nëse skedari ka një rresht titujsh. Shihni më poshtë |

Pasqyrat në PDF nuk mund të importohen.

### Nëse përdorni CSV

Një skedar CSV është një tabelë e thjeshtë dhe bankat i rregullojnë të tyret në mënyra të ndryshme. Manager-it i duhen:

- Një rresht i parë me titujt e kolonave.
- Një kolonë date, me titull për shembull ``Date`` ose ``Transaction Date``.
- Një kolonë vlere, me titull për shembull ``Amount``. Ose dy kolona, ``Debit`` dhe ``Credit``.
- Sipas dëshirës, ``Description``, ``Payee`` dhe ``Reference``.

Nëse skedari i bankës suaj ka tituj të tjerë, hapeni në një program tabelash, ndryshojini titujt dhe ruajeni përsëri si CSV.

Një skedar CSV nuk thotë nëse 03/04 është 3 prill apo 4 mars. Manager e nxjerr këtë nga të gjitha datat në skedar. Një skedar që mbulon vetëm dymbëdhjetë ditët e para të një muaji nuk i jep asgjë ku të mbështetet, prandaj kontrollojini datat pasi ta keni importuar një të tillë. Përdoreni CSV-në vetëm nëse banka juaj nuk ofron asnjë nga formatet e tjera.

## 2. Importoni

1. Hapni `Bank and Cash Accounts`.
2. Klikoni `Import bank statement`.
3. Zgjidhni llogarinë bankare dhe skedarin. Klikoni `Next`.
4. Manager tregon një përmbledhje: gjendjen para dhe pas, sa transaksione do të importohen dhe sa prej tyre i ka njohur si të importuara tashmë.
5. Klikoni `Import`.

Mund të filloni edhe nga brenda një llogarie: klikoni `Cleared balance` të saj, pastaj `Import bank statement`. Llogaria atëherë është tashmë e zgjedhur.

Paratë që hyjnë bëhen arkëtim. Paratë që dalin bëhen pagesë. Secili krijohet pa llogari kontabël, pra është **i pakategorizuar**.

Secili mban datën, përshkrimin dhe referencën nga pasqyra dhe shlyhet në datën e vet. Kush pagoi, ose kush u pagua, mbetet bosh, sepse një pasqyrë nuk thotë nëse një emër është klient, furnitor apo asnjëri prej tyre. Vendosni `Paid by` ose `Payee` me një rregull bankar, ose duke e ndryshuar transaksionin.

### Pasqyrat që mbivendosen nuk janë problem

Nëse një rresht në skedar ka të njëjtën datë dhe vlerë si një transaksion i shlyer që ndodhet tashmë në atë llogari bankare, Manager e trajton si të importuar tashmë dhe e kapërcen. Kështu, mund të shkarkoni „30 ditët e fundit“ çdo javë pa krijuar dublikata.

I njëjti kontroll, në raste të rralla, mund të kapërcejë një rresht që nuk është dublikatë. Nëse dy transaksione të ndryshme me të njëjtën vlerë janë shlyer në të njëjtën ditë dhe njërin prej tyre e kishit futur tashmë me dorë, Manager nuk mund ta dallojë se cilit nga të dy i përkasin rreshtat e skedarit. Kontrolloni numrin e transaksioneve të njohura si të importuara tashmë para se të klikoni `Import`, dhe pas kësaj krahasoni `Cleared balance` me pasqyrën.

### Data e mbylljes

Rreshtat me datë në [datën e mbylljes](/accountants/lock-date/) ose para saj kapërcehen.

## 3. Kategorizoni

Pas një importi, skeda `Bank and Cash Accounts` tregon numra nën `Uncategorized Receipts` dhe `Uncategorized Payments`. Derisa të merreni me to, vlerat e tyre qëndrojnë në llogarinë `Suspense`.

Klikoni një numër. Manager liston transaksionet e pakategorizuara për atë llogari.

Për çdo rresht ka tri mundësi:

| Situata | Çfarë të bëni |
|---|---|
| Përputhet një rregull bankar | Manager tregon llogarinë që sugjeron rregulli. Shënoni rreshtin |
| Nuk përputhet asnjë rregull dhe ky lloj transaksioni do të përsëritet | Krijoni një rregull nga rreshti. Ai plotësohet për ju me përshkrimin e rreshtit. Shihni [Rregullat bankare](/banking/bank-rules/) |
| Rast i vetëm | Hapni transaksionin me `Edit` dhe zgjidhni llogarinë |

Kur t'i keni shënuar rreshtat me sugjerime të sakta, klikoni `Batch Update`. Manager i zbaton llogaritë e sugjeruara për të gjithë njëherësh.

Përsëriteni për pagesat.

## 4. Merruni me rreshtat e veçantë

Disa rreshta nuk janë thjesht të ardhura ose shpenzime.

| Rreshti në pasqyrë | Si ta kategorizoni |
|---|---|
| Një klient që paguan një faturë | `Accounts receivable` → klienti. Lëreni faturën në automatike, ose zgjidheni |
| Ju që paguani faturën e një furnitori | `Accounts payable` → furnitori |
| Një transfertë në ose nga një llogari tjetër e juaja | `Inter Account Transfers`. Shihni [Transfertat ndërmjet llogarive](/banking/transfers/) |
| Paga të paguara | `Employee clearing account` → punonjësi |
| Tërheqjet ose kontributet e pronarit | `Capital Accounts` → pronari |
| Një depozitim që mbulon disa fatura | Ndryshoni arkëtimin dhe shtoni një rresht për çdo faturë |

::: warning Mos e regjistroni dy herë
Nëse për pagesën e një klienti e keni futur tashmë me dorë një arkëtim dhe e njëjta pagesë vjen pastaj në një import me datë tjetër, do ta keni dy herë. Për një llogari të caktuar, ose futini pagesat me dorë, ose mbështetuni te importet. Nëse i bëni të dyja, sigurohuni që data e shlyerjes dhe vlera e atij të futur me dorë të përputhen me pasqyrën, në mënyrë që Manager ta njohë rreshtin si të importuar tashmë.
:::

::: tip Importimi kursen shkrimin, jo kontrollin
Lexoni me kujdes çfarë u importua dhe si u kategorizua. Një rregull mund të përputhet me një transaksion që nuk e kishit ndër mend kur e shkruat.
:::

## 5. Kontrolloni gjendjen

Pas kategorizimit, krahasoni `Cleared balance` të llogarisë me gjendjen përmbyllëse në pasqyrën tuaj bankare. Ato duhet të jenë të barabarta. Pastaj regjistrojeni këtë formalisht me një [barazim bankar](/banking/reconciliation/).

## Zhbëni një import

Nëse keni importuar skedarin e gabuar ose në llogarinë e gabuar, hapni `History` lart djathtas te biznesi dhe zhbëjeni importin prej andej. Ose përdorni `Batch Delete` në skedat `Receipts` dhe `Payments` për të hequr transaksionet që ai krijoi.
