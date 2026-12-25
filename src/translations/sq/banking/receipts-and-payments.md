---
title: "Arkëtimet dhe pagesat"
description: "Regjistroni paratë që hyjnë dhe që dalin. Çdo fushë e formularëve, me rastet më të zakonshme të shtjelluara hap pas hapi."
sourceHash: "1afc8d0c0824"
---
Një **arkëtim** regjistron para që hyjnë në një llogari bankare ose arkë. Një **pagesë** regjistron para që dalin prej saj. Të dy së bashku mbulojnë pjesën më të madhe të asaj që regjistron një biznes i vogël.

Të dy formularët janë pasqyrim i njëri-tjetrit, prandaj ky udhëzues përshkruan arkëtimin dhe tregon ku ndryshon pagesa.

## Regjistroni një arkëtim

Hapni `Receipts` dhe klikoni `New Receipt`.

| Fusha | Çfarë të shkruani |
|---|---|
| `Date` | Dita kur u morën paratë |
| `Reference` | Jo e detyrueshme: një numër arkëtimi, ose referenca nga pasqyra bankare |
| `Paid by` | Kush pagoi: `Customer`, `Supplier` ose `Other`. Me `Other` mund të shkruani çfarëdo emri |
| `Received in` | Llogaria bankare ose arka ku hynë paratë |
| `Cleared` | Vetëm për llogaritë që mund të kenë transaksione në pritje. Shihni [Llogaritë bankare dhe arkat](/banking/bank-accounts/) |
| `Description` | Përmbledhje e të gjithë arkëtimit, jo e detyrueshme |

Pastaj vijnë rreshtat. Çdo rresht tregon se për çfarë ishte një pjesë e parave.

| Kolona | Çfarë të shkruani |
|---|---|
| `Item` | Jo e detyrueshme. Një artikull stoku ose jo-stoku. Plotëson pjesën tjetër të rreshtit |
| `Account` | Për çfarë ishin paratë |
| `Description` | Hollësi, jo të detyrueshme |
| `Qty`, `Unit price` | Shfaqen nëse i aktivizoni këto kolona. Përndryshe ka vetëm një `Amount` |
| `Tax Code` | Shfaqet sapo të keni kode tatimi |
| `Project`, `Division` | Shfaqen nëse i përdorni dhe nëse llogaria i lejon |

Klikoni `Add line` për ta ndarë një arkëtim në disa llogari. Kur të mbaroni, klikoni `Create`.

Në një **pagesë**, fusha e paguesit `Paid by` bëhet `Payee`, ndërsa `Received in` bëhet `Paid from` (llogaria nga e cila paguani; Manager i shfaq këto dy fusha me të njëjtin emër). Gjithçka tjetër është njësoj.

## Zgjedhja e llogarisë

Llogaria i përgjigjet pyetjes „për çfarë ishin këto para?“.

| Situata | Llogaria që duhet zgjedhur |
|---|---|
| Një shitje me para në dorë | Llogaria juaj e të ardhurave nga shitjet, ose zgjidhni artikullin e stokut |
| Një klient që paguan një faturë | `Accounts receivable`, pastaj klienti, pastaj fatura |
| Pagesa e faturës së një furnitori | `Accounts payable`, pastaj furnitori, pastaj fatura |
| Pagesa e një fature që nuk e keni futur kurrë si faturë blerjeje | Llogaria e shpenzimit: qira, energji elektrike, karburant |
| Pronari që fut para ose tërheq para | `Capital Accounts`, pastaj pronari |
| Pagesa e pagës së një punonjësi | `Employee clearing account`, pastaj punonjësi |
| Blerja e pajisjeve | `Fixed assets, at cost`, pastaj aseti |
| Pagesa e tatimit ndaj shtetit | `Tax payable` |
| Një hua e marrë ose e kthyer | Llogaria e huas |
| Interes bankar i marrë, komisione bankare të paguara | Një llogari të ardhurash, një llogari shpenzimesh |

Nëse nuk jeni të sigurt nëse diçka është fare e ardhur apo shpenzim, lexoni [Gjëra që nuk janë as të ardhura, as shpenzime](/concepts/not-income-not-expense/).

Nëse e lini fushën `Account` bosh, vlera shkon te llogaria `Suspense` derisa të ktheheni dhe të zgjidhni një llogari.

## Tatimi në arkëtime dhe pagesa

Vlerat në arkëtime dhe pagesa trajtohen si vlera që e **përfshijnë** tatimin, përveç nëse thoni ndryshe. Nëse keni marrë 110 dhe kodi i tatimit është 10%, shkruani 110 dhe Manager llogarit se 100 janë të ardhura dhe 10 janë tatim.

Shënoni `Amounts are tax exclusive` nëse vlerat që po shkruani janë para tatimit.

Kjo është e kundërta e faturave, ku vlerat nuk e përfshijnë tatimin, përveç nëse shënoni `Amounts are tax inclusive`. Shihni [Tatimi në transaksione](/tax/tax-on-transactions/).

## Opsionet poshtë rreshtave

| Opsioni | Çfarë bën |
|---|---|
| `Column` → `Line number`, `Description`, `Qty`, `Unit price`, `Discount` | Ua shton rreshtave këto kolona |
| `Amounts are tax exclusive` | Tatimi u shtohet vlerave |
| `Fixed total` | Shkruani totalin që lëvizi realisht në bankë. Nëse shuma e rreshtave del ndryshe, diferenca shkon te llogaria `Suspense`. I dobishëm kur e dini totalin, por nuk e keni përcaktuar ende ndarjen |
| `Custom title` | Ndryshon titullin në dokumentin e printuar |
| `Footers` | Shton tekst në fund të dokumentit të printuar |

## Shembuj të shtjelluar

### Një shitje me para në dorë

Një klient blen mallra për 55.00, me 10% tatim të përfshirë, dhe paguan me para në dorë.

- `Received in`: Arka e dyqanit. `Paid by`: `Other`.
- Rreshti: `Account` Shitjet, `Tax Code` 10%, vlera 55.00.

Manager regjistron 50.00 shitje dhe 5.00 tatim për t'u paguar.

Një shitje me para në dorë nuk është e thënë të paguhet me kartëmonedha dhe monedha. Është çdo shitje ku klienti paguan në vend, prandaj nuk nevojitet faturë. Një dyqan me shumë shitje të vogla mund të fusë një arkëtim të vetëm për xhiron e gjithë ditës, në vend të një arkëtimi për çdo shitje.

::: note Çfarë lë jashtë një shitje me para në dorë
Një arkëtim që shkon drejtpërdrejt në një llogari të ardhurash ose në një artikull nuk e prek kurrë llogarinë `Accounts receivable`. Prandaj ai nuk e shpenzon një kredit që klienti ka te ju dhe nuk shfaqet në kartelën e klientit, edhe nëse e zgjidhni klientin te `Paid by`. Nëse ju duhet njëra prej tyre, lëshoni një faturë shitjeje dhe regjistrojeni arkëtimin kundrejt saj. E njëjta gjë vlen kur blini nga një furnitor me një pagesë të thjeshtë.
:::

### Një klient paguan një faturë

Mënyra e shpejtë: hapni faturën, klikoni `Copy to` → `New Receipt`, zgjidhni llogarinë bankare, klikoni `Create`. Shihni [Arkëtimi i pagesave](/sales/getting-paid/).

### Një pagesë që mbulon disa gjëra

Ju paguani 1,340 në një dyqan hekurishtesh: 900 për materiale për një punë, 240 për vegla dhe 200 për materiale pastrimi.

- Tre rreshta, secili me llogarinë dhe vlerën e vet.

Pasqyra bankare tregon një tërheqje të vetme prej 1,340 dhe po kështu Manager, ndërsa shpenzimet tuaja janë ndarë saktë.

### Një kthim parash nga një furnitor

- `Paid by`: `Supplier`, zgjidhni furnitorin.
- Rreshti: e njëjta llogari shpenzimi ku kishte shkuar blerja fillestare. Kthimi e ul atë shpenzim.

Nëse blerja fillestare ishte një faturë blerjeje me notë debitimi, përdorni më mirë `Accounts payable` dhe furnitorin. Shihni [Notat e debitimit](/purchases/debit-notes/).

### Një pagesë që kthehet

Çeku i një klienti kthehet i papaguar, ose banka merr mbrapsht një depozitim. Shihni [Pagesat e kthyera dhe të anuluara](/banking/bounced-payments/).

## Listat

Listat `Receipts` dhe `Payments` tregojnë datën, kur u shlye transaksioni, referencën, kush pagoi ose kush u pagua, llogarinë bankare, përshkrimin, llogaritë e përdorura dhe vlerën. Përdorni `Search` për të gjetur një transaksion sipas vlerës, emrit ose referencës.

Transfertat ndërmjet llogarive nuk janë në këto lista. Ato kanë skedën e tyre. Të tria llojet shfaqen së bashku kur klikoni gjendjen e një llogarie në skedën `Bank and Cash Accounts`.

## Kaloni shumë rreshta në një llogari tjetër

`Find & recode`, në fund të skedave `Receipts` dhe `Payments`, ndryshon llogarinë ose kodin e tatimit në shumë rreshta njëherësh.

1. Klikoni `Find & recode`. Manager liston rreshtat e arkëtimeve (ose të pagesave), nga një rresht liste për çdo rresht transaksioni, kështu që një rresht i një transaksioni të ndarë mund të ndryshohet pa prekur të tjerët.
2. Shkruani në kutinë e kërkimit për ta ngushtuar listën. Ajo kërkon në datë, llogari bankare, përshkrim, llogari dhe kod tatimi.
3. Shënoni rreshtat që doni të ndryshoni.
4. Në fund, zgjidhni vlerën e re për `Account`, kodin e ri të tatimit, ose të dyja. Ajo që lini bosh mbetet siç është.
5. Klikoni `Bulk Update`.

Rreshtat me artikull nuk listohen, sepse llogarinë e tyre e përcakton artikulli.

::: example Ndarja e një llogarie të ardhurash në tri
Një pronare kateringu e ka regjistruar çdo shitje në një llogari të vetme „Shitjet“. Tani ajo dëshiron t'i shohë veçmas dasmat dhe ngjarjet private. Ajo e riemërton „Shitjet“ në „Katering për biznese“, shton dy llogari të ardhurash, i gjen arkëtimet e dasmave te `Find & recode`, i shënon dhe i kalon te „Dasmat“. Pastaj bën të njëjtën gjë për ngjarjet private.
:::

Kjo është edhe zgjidhja e shpejtë kur një [rregull bankar](/banking/bank-rules/) i ka dërguar rreshtat e importuar në llogarinë e gabuar, ose kur kontabilisti juaj vendos në fund të vitit që një grup i tërë pagesash i përket një llogarie tjetër shpenzimesh.

## Arkëtime dhe pagesa që nuk i shkruani vetë

- **Pasqyrat bankare të importuara** i krijojnë arkëtimet dhe pagesat për ju. Shihni [Importimi i pasqyrave bankare](/banking/import-bank-statements/).
- Arkëtimet dhe pagesat **e përsëritura**, si qiraja, mund të konfigurohen një herë. Shihni [Transaksionet e përsëritura](/customize/recurring-transactions/).
- **Kopjo tek** nga një faturë plotëson një arkëtim ose pagesë për të.
