---
title: "Transaksionet tuaja të para"
description: "Një ushtrim gjysmë ore hap pas hapi. Shtoni një llogari bankare, regjistroni një pagesë dhe një arkëtim, faturoni një klient, arkëtoni pagesën dhe lexoni rezultatin në skedën Përmbledhje."
sourceHash: "a1d2e2c4a81c"
---
Ky ushtrim e çon një biznes të ri e bosh nëpër veprimet që shumica e bizneseve i bëjnë çdo javë. Po të doni, përdorni një biznes prove: krijoni një me emrin „Provë“ nga ekrani `Businesses` dhe hiqeni më pas. Shihni [Ushtrohuni në një biznes prove](/start/practice-business/).

## 1. Aktivizoni skedat

Klikoni `Customize` dhe shënoni `Bank and Cash Accounts`, `Receipts`, `Payments`, `Customers` dhe `Sales Invoices`. Klikoni `Update`.

## 2. Shtoni një llogari bankare

1. Hapni `Bank and Cash Accounts` dhe klikoni `New Bank or Cash Account`.
2. Në fushën `Name` shkruani si e quani llogarinë, për shembull „Llogaria rrjedhëse e biznesit“.
3. Klikoni `Create`.

Llogaria fillon nga zeroja. Nëse llogaria juaj e vërtetë ka tashmë para, këtë ia tregoni Manager-it te `Settings` → `Starting Balances`. Shihni [Gjendjet fillestare](/accountants/starting-balances/). Për këtë ushtrim, lëreni në zero.

Shikoni tani skedën `Summary`. Nën `Assets` është shfaqur një rresht i ri: `Cash & cash equivalents`. Këtë llogari e shtoi Manager për ju.

## 3. Regjistroni paratë që ka futur pronari

Nga një llogari bosh nuk mund të shpenzoni, prandaj regjistroni së pari paratë e pronarit.

1. Aktivizoni skedën `Capital Accounts` me `Customize`, hapeni, klikoni `New Capital Account`, vendosni emrin e pronarit dhe klikoni `Create`.
2. Hapni `Receipts` dhe klikoni `New Receipt`.
3. Caktoni datën në fushën `Date`. Në fushën `Received in` zgjidhni llogarinë tuaj bankare.
4. Në rreshtin e parë, zgjidhni `Capital Accounts` në fushën `Account`, pastaj zgjidhni pronarin.
5. Vendosni 5,000 si shumë. Klikoni `Create`.

Te `Summary`, `Cash & cash equivalents` është 5,000.00, po aq sa edhe `Capital Accounts` nën `Equity`. Fitimi është ende zero: paratë e pronarit nuk janë të ardhura.

## 4. Krijoni një llogari shpenzimesh dhe paguani një faturë

Manager nuk vjen me një listë të gatshme llogarish të ardhurash dhe shpenzimesh. Ju krijoni ato që i duhen biznesit tuaj.

1. Shkoni te `Settings` → `Chart of Accounts`.
2. Në anën `Profit and Loss Statement` klikoni `New Account`.
3. Emërtojeni „Shpenzimet e qirasë“ dhe klikoni `Create`. Bëni të njëjtën gjë për „Shitjet“ dhe „Materiale zyre“.

Tani paguani qiranë:

1. Hapni `Payments` dhe klikoni `New Payment`.
2. Caktoni datën në fushën `Date` dhe zgjidhni llogarinë bankare në fushën `Paid from`.
3. Në fushën `Payee` zgjidhni `Other` dhe shkruani emrin e qiradhënësit.
4. Në rresht, zgjidhni `Rent` në fushën `Account` dhe vendosni 800.
5. Klikoni `Create`.

`Summary` tani shfaq `Rent` 800.00 te shpenzimet, një humbje neto prej 800.00 dhe 4,200.00 në bankë.

## 5. Faturoni një klient

1. Hapni `Customers`, klikoni `New Customer`, vendosni një emër dhe klikoni `Create`.
2. Hapni `Sales Invoices` dhe klikoni `New Sales Invoice`.
3. Caktoni datën në fushën `Issue date` dhe zgjidhni klientin në fushën `Customer`.
4. Në rresht, shkruani një përshkrim në fushën `Description`, zgjidhni `Sales` në fushën `Account`, vendosni 1 në fushën `Qty` dhe 1,500 në fushën `Unit price`.
5. Klikoni `Create`.

Tani po e shihni faturën ashtu siç do ta shohë klienti. Për ta dërguar, përdorni `Print`, `PDF` ose `Email`.

Kontrolloni `Summary`: `Accounts receivable` është 1,500.00 dhe `Sales` është 1,500.00. Keni një fitim prej 700.00, ndërsa gjendja e bankës nuk ka ndryshuar. Shitja llogaritet nga data e faturës, pavarësisht nëse jeni paguar apo jo.

Në listën `Sales Invoices`, fatura shfaq 1,500.00 në kolonën `Balance due`.

## 6. Arkëtoni pagesën

1. Hapni faturën me `View`.
2. Klikoni `Copy to`, pastaj `New Receipt`.
3. Manager plotëson klientin, llogarinë `Accounts receivable`, faturën dhe shumën e mbetur për t'u paguar. Zgjidhni llogarinë bankare në fushën `Received in` dhe caktoni datën në fushën `Date`.
4. Klikoni `Create`.

Statusi i faturës tani është `Paid in full`. Te `Summary`, `Accounts receivable` është kthyer në zero dhe në bankë ka 5,700.00. Fitimi është ende 700.00, sepse pagesa vetëm sa e shndërroi një aset (një borxh që jua kishin) në një aset tjetër (para).

## 7. Lexoni rezultatin

Skeda juaj `Summary` duhet të shfaqë:

| Bilanci i gjendjes | | Pasqyra e të ardhurave | |
|---|--:|---|--:|
| Mjetet monetare dhe ekuivalentët e tyre | 5,700.00 | Shitjet | 1,500.00 |
| Llogaritë Kapitale | 5,000.00 | Shpenzimet e qirasë | 800.00 |
| Fitimi i Mbajtur | 700.00 | Fitimi (humbja) neto | 700.00 |

`Retained earnings` është emri që Manager i jep fitimit që biznesi e ka mbajtur. Ai është gjithmonë i barabartë me të gjithë fitimin deri më tani, prandaj bilanci barazohet: 5,700 asete, 5,000 nga pronari plus 700 të fituara.

Klikoni cilëndo shifër. Secila hap transaksionet që qëndrojnë pas saj.

## Çfarë keni mësuar

- Paratë që hyjnë janë një **arkëtim**. Paratë që dalin janë një **pagesë**. Secili kërkon një llogari bankare ose arkë dhe një llogari që tregon për çfarë ishin paratë.
- Një **faturë shitjeje** regjistron të ardhurat në ditën që faturoni, si dhe një borxh që ju ka klienti. Një **arkëtim** kundrejt llogarisë `Accounts receivable` e mbyll borxhin.
- Disa llogari i krijon Manager. Llogaritë e të ardhurave dhe të shpenzimeve i krijoni ju.
- `Summary` shfaq gjithmonë gjendjen aktuale. Asgjë nuk ka nevojë të kontabilizohet apo të mbyllet.

## Ku të vazhdoni

- [Konfigurimi për punë të vërtetë](/start/setup-checklist/)
- [Llogaritë bankare dhe arkat](/banking/bank-accounts/)
- [Faturat e shitjeve](/sales/sales-invoices/)
- [Kontabiliteti në dhjetë minuta](/concepts/the-big-picture/), nëse fjalët e mësipërme ishin të reja për ju
