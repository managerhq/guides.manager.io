---
title: "Faturat e shitjeve"
description: "Krijoni një faturë, kuptoni çdo opsion të formularit dhe lexoni statuset e faturave."
sourceHash: "dc61139d94e2"
---
Fatura e shitjes i tregon klientit sa ju detyrohet dhe deri kur. Në librat tuaj ajo bën dy gjëra në datën e lëshimit: regjistron të ardhurat dhe regjistron se klienti ju detyrohet.

::: note Paguar në vend? Nuk ju duhet një faturë
Fatura është për një klient që paguan më vonë. Nëse klienti paguan në çastin e shitjes, regjistroni në vend të saj një arkëtim dhe zgjidhni në rreshtin e tij llogarinë tuaj të shitjeve ose artikullin: shihni [Një shitje me para në dorë](/banking/receipts-and-payments/#a-cash-sale). Përjashtim bën një shitje me tatim në burim, e cila duhet të jetë faturë edhe nëse paguhet menjëherë.
:::

Aktivizoni `Customers` dhe `Sales Invoices` me `Customize`.

## Krijoni një faturë

Hapni `Sales Invoices` dhe klikoni `New Sales Invoice`.

### Pjesa e sipërme e formularit

| Fusha | Çfarë të shkruani |
|---|---|
| `Issue date` | Data e faturës. Të ardhurat llogariten nga kjo datë |
| `Due date` | `Immediate`, `Net` një numër ditësh pas datës së lëshimit, ose `By` (këtu në kuptimin „deri më“) një datë të caktuar |
| `Reference` | Numri i faturës. Shënoni `Automatic reference` dhe Manager përdor numrin pasues pas më të madhit të përdorur tashmë. Lexohen vetëm shifrat e referencave ekzistuese, prandaj me numërimin automatik shmangni parashtesat si INV-: shihni [Listat dhe mjetet për veprime në grup](/customize/lists-and-bulk-tools/#reference-numbers) |
| `Customer` | Kë po faturoni. Kushtet e tij të pagesës dhe adresa e faturimit plotësohen vetë |
| `Sales Quote`, `Sales Order` | Lidhje jo të detyrueshme me ofertën ose porosinë nga e cila ka ardhur kjo faturë. Shfaqen pasi zgjidhni një klient |
| `Billing address` | Nga të dhënat e klientit. Mund ta ndryshoni për këtë faturë |
| `Exchange rate` | Vetëm për klientët në valutë të huaj |
| `Description` | Titull jo i detyrueshëm për të gjithë faturën |

### Rreshtat

| Kolona | Çfarë të shkruani |
|---|---|
| `Item` | Një artikull stoku, artikull jo-stok ose pako. Kur zgjidhni një të tillë, plotësohen përshkrimi, çmimi, llogaria dhe kodi i tatimit |
| `Account` | Llogaria e të ardhurave për rreshtin. Plotësohet nëse keni zgjedhur një artikull |
| `Description` | Çfarë po faturoni |
| `Qty` | Sasia |
| `Unit price` | Çmimi për një njësi |
| `Discount` | Shfaqet nëse aktivizoni kolonën e zbritjes. Një përqindje ose një shumë |
| `Tax Code` | Shfaqet sapo të keni kode tatimi |
| `Project`, `Division` | Shfaqen nëse i përdorni |

Totali i rreshtit = `Qty` × `Unit price` − `Discount`. Klikoni `Add line` për më shumë rreshta.

Një zbritje e shkruar në kolonën `Discount` nuk regjistrohet në një llogari më vete. Ajo e zvogëlon rreshtin, kështu që regjistrohen më pak të ardhura, tamam sikur të kishit shkruar një çmim më të ulët. Nëse doni t'i shihni zbritjet e dhëna si shifër më vete në llogaritë tuaja, shtoni në vend të kësaj një rresht të veçantë: zgjidhni një llogari si „Zbritje të dhëna“, përshkruani zbritjen dhe shkruajeni si `Unit price` negativ.

Nuk është e domosdoshme të keni artikuj. Për një biznes të thjeshtë, shkruani një përshkrim, zgjidhni llogarinë tuaj të shitjeve dhe vendosni një çmim. Artikujt ju kursejnë shkrimin kur shisni vazhdimisht të njëjtat gjëra: shihni [Artikujt jo-stok](#non-inventory-items) më poshtë.

### Opsionet

Poshtë rreshtave ka një listë kutish zgjedhjeje. Secila aktivizon një veçori për këtë faturë.

| Opsioni | Çfarë bën |
|---|---|
| `Column` → `Line number`, `Description`, `Discount` | Shfaq ato kolona |
| `Amounts are tax inclusive` | Çmimet që keni shkruar e përfshijnë tashmë tatimin. Pa shenjë, tatimi shtohet sipër tyre |
| `Rounding` | Rrumbullakos totalin e faturës. Diferenca shkon te `Rounding expense` |
| `Withholding tax` | Për klientët që duhet të mbajnë tatim në burim kur ju paguajnë. Shihni [Tatimi në burim](/tax/withholding-tax/) |
| `Early payment discount` | Ofron një zbritje nëse fatura paguhet brenda një numri ditësh |
| `Late payment fees` | Ngarkon një përqindje mujore nëse fatura paguhet me vonesë. Shihni [Kamatëvonesat dhe zbritjet për pagesë të hershme](/sales/late-fees-and-discounts/) |
| `Total amount in base currency` | Për faturat në valutë të huaj, shtyp totalin edhe në valutën tuaj |
| `Custom title` | Zëvendëson fjalën „Faturë“ në krye, për shembull me „Faturë tatimore“ |
| `Custom theme` | Përdor një pamje tjetër. Shihni [Pamjet dhe fundet e faqes](/customize/themes-and-footers/) |
| `Hide` → `Due date`, `Balance due` | I lë ato jashtë faturës së printuar |
| `Show item images`, `Show tax amount column` | I shton ato në faturën e printuar |
| `Also acts as delivery note` | Për faturat me artikuj stoku: mallrat dalin nga stoku juaj me këtë faturë. Shihni [Sasitë që ndjek Manager](/inventory/quantities/) |
| `Footers` | Tekst në fund të faqes, si për shembull të dhënat bankare |
| `Closed invoice` | Në faturat ekzistuese. E fsheh faturën nga listat ku zgjidhni një faturë |

Klikoni `Create`. Shihni faturën e përfunduar.

::: tip Caktojeni një herë
Nëse shënoni të njëjtat opsione në çdo faturë, caktojini si vlera të parazgjedhura. Në listën `Sales Invoices` klikoni `Form Defaults`, plotësojeni formularin ashtu siç duhet të fillojë një faturë e re dhe klikoni `Update`. Më të zakonshmet janë numërimi automatik, kushtet e pagesës dhe fundet e faqes. Shihni [Listat dhe mjetet për veprime në grup](/customize/lists-and-bulk-tools/).
:::

## Nisuni nga një dokument ekzistues

Rrallë ju duhet ta shkruani një faturë nga e para.

| Pika e nisjes | Si |
|---|---|
| Një faturë e mëparshme për të njëjtën gjë | Hapeni dhe klikoni `Clone` |
| Një ofertë, porosi ose fletëdërgesë | Hapeni, `Copy to` → `New Sales Invoice`. Shihni [Ofertat dhe porositë](/sales/quotes-and-orders/) |
| Një faturë blerjeje për mallra që po i rishisni | Hapeni, `Copy to` → `New Sales Invoice`. Rreshtat kalojnë me çmimet tuaja të shitjes. Zgjidhni klientin |
| Orët dhe shpenzimet e faturueshme | Nga kolona `Uninvoiced` në skedën `Customers`. Shihni [Orët dhe shpenzimet e faturueshme](/sales/billable-time/) |

::: tip Përditësoni një çmim të vjetër
Një faturë e klonuar ose e kopjuar mban çmimet e dokumentit nga i cili ka ardhur. Nëse ndërkohë e keni ndryshuar çmimin e një artikulli, pastroni fushën `Item` në rresht dhe zgjidhni sërish të njëjtin artikull. Manager plotëson çmimin aktual të artikullit, bashkë me përshkrimin, sasinë dhe kodin e tatimit të tij të zakonshëm, prandaj kontrollojini ato më pas. Kjo funksionon në çdo formular që ka artikuj.
:::

## Dërgojeni

Nga ekrani i shikimit të faturës:

- `Print` e printon.
- `PDF` e shkarkon.
- `Email` e dërgon si bashkëngjitje PDF, pasi të jetë konfiguruar [emaili](/customize/email/).

## Çfarë bën fatura në llogaritë tuaja

Një faturë prej 1,000 plus 10% tatim:

| Llogaria kontabël | Debitim | Kreditim |
|---|--:|--:|
| Llogaritë e arkëtueshme (klienti) | 1,100.00 | |
| Shitjet | | 1,000.00 |
| Detyrime tatimore të pagueshme | | 100.00 |

Nëse rreshtat përmbajnë artikuj stoku, kostoja e atyre mallrave kalon nga `Inventory on hand` te `Inventory - cost` në të njëjtën datë. Shihni [Kostoja e stokut](/inventory/costing/).

## Statuset

Kolona `Status` ju tregon ku qëndron çdo faturë.

| Statusi | Kuptimi |
|---|---|
| `Coming due` | E papaguar, dhe afati i pagesës nuk ka kaluar |
| `Overdue` | E papaguar, dhe afati i pagesës ka kaluar |
| `Paid in full` | Nuk ka mbetur asgjë për t'u paguar |
| `Overpaid` | Për faturën është arkëtuar më shumë se totali i saj |

`Balance due` tregon sa mbetet ende e papaguar. Klikojeni për të parë pagesat dhe kreditet e zbatuara te fatura. `Days to Due Date` dhe `Days overdue` ju ndihmojnë të renditni sipas urgjencës.

Regjistrimi i pagesës trajtohet te [Arkëtimi i pagesave](/sales/getting-paid/).

## Ndryshimi ose anulimi i një fature

- **Një gabim, përpara se klienti të ketë vepruar në bazë të saj:** përdorni `Edit` te fatura dhe korrigjojeni.
- **Klienti e ka marrë tashmë:** lëreni faturën siç është dhe lëshoni një [notë kreditimi](/sales/credit-notes/), që regjistrimet tuaja dhe të klientit të tregojnë të njëjtat dokumente.
- **E krijuar gabimisht:** `Edit`, pastaj `Delete`. Një faturë që ka një pagesë të lidhur me të nuk mund të fshihet derisa pagesa të ndryshohet.

Nëse fatura ka datë në një periudhë të mbyllur, shihni [Data e mbylljes](/accountants/lock-date/).

## Artikujt jo-stok

Nëse faturoni vazhdimisht të njëjtat shërbime, krijojini një herë te `Settings` → `Non-inventory Items`. Secili ka një emër, një përshkrim të parazgjedhur, një çmim shitjeje, një llogari të ardhurash dhe një kod tatimi. Kur zgjidhni artikullin në një rresht, plotësohen të gjitha këto.

Një artikull jo-stok nuk ka sasi në stok dhe nuk ka kosto. Për mallrat që i mbani në stok, përdorni [artikujt e stokut](/inventory/basics/).

## Faturat që përsëriten

Për një klient të cilit i faturoni të njëjtën shumë çdo muaj, krijoni një faturë shitjeje periodike te `Settings` → `Recurring Transactions`, ose hapni një faturë ekzistuese dhe përdorni `Copy to` → `New Recurring Sales Invoice`. Shihni [Transaksionet e përsëritura](/customize/recurring-transactions/).

## Raporte të dobishme

| Raporti | Tregon |
|---|---|
| `Aged Receivables` | Faturat e papaguara sipas vjetërsisë |
| `Sales Invoice Totals by Customer` | Kujt i keni shitur më shumë në një periudhë |
| `Sales Invoice Totals by Item` | Çfarë keni shitur më shumë |
| `Sales Invoice Totals by Custom Field` | Shitjet e grupuara sipas një fushe tuajës, si për shembull shitësi |

Tri raportet e totaleve numërojnë vetëm faturat e shitjeve. Një shitje e regjistruar si arkëtim pa faturë nuk është në to, prandaj totalet e tyre mund të jenë më të ulëta se llogaritë tuaja të shitjeve.

`Sales Invoice Totals by Custom Field` mund të grupojë sipas një fushe të përshtatur në faturë, në rreshtin e faturës, te klienti, tek artikulli i stokut ose tek artikulli jo-stok. Kjo mbulon shumicën e pyetjeve: shitjet sipas shitësit (një fushë në faturë), sipas shtetit (një fushë te klienti), sipas markës (një fushë tek artikulli). Shitjet ku fusha është bosh lihen jashtë raportit. Shihni [Fushat e përshtatura](/customize/custom-fields/).
