---
title: "Klientët"
description: "Shtoni personat dhe bizneset të cilëve u shisni me afat pagese, lexoni sa ju detyrohet secili dhe dërgoni kartela."
sourceHash: "810b109ce1fd"
---
Klient në Manager është dikush të cilit i dërgoni fatura dhe që paguan më vonë. Nuk ju duhet një regjistrim klienti për dikë që paguan në vend: regjistroni një [arkëtim](/banking/receipts-and-payments/) dhe shkruani emrin e tij.

Aktivizoni skedën `Customers` me `Customize`.

## Shtoni një klient

Hapni `Customers`, klikoni `New Customer`, plotësoni formularin dhe klikoni `Create`.

| Fusha | Çfarë bën |
|---|---|
| `Name` | Emri i klientit, që shtypet në dokumente |
| `Code` | Jo e detyrueshme. Kur zgjidhni klientin, mund të shkruani kodin në vend të emrit |
| `Credit limit` | Shuma më e madhe që pranoni t'ju detyrohet klienti. Manager tregon sa kredi ka mbetur. Nuk ju ndalon të faturoni përtej këtij limiti |
| `Currency` | Shfaqet nëse keni valuta të huaja. Çdo ofertë, porosi, faturë dhe notë kreditimi për këtë klient është atëherë në atë valutë |
| `Billing address` | Plotësohet automatikisht në oferta, porosi, fatura dhe nota kreditimi |
| `Delivery address` | Plotësohet në fletëdërgesa. Shfaqet nëse përdorni skedën `Delivery Notes` |
| `Email` | Përdoret kur i dërgoni klientit një dokument me email |
| `Division` | Shfaqet nëse përdorni sektorë |
| `Control account` | Shfaqet nëse keni krijuar llogari kontrolli të përshtatura për klientët |
| `Autofill` → `Sales Invoice` → `Due date` | Kushtet tuaja të pagesës për këtë klient, për shembull `Net` 30 `Days`. Faturat e reja për klientin fillojnë me këto kushte |
| `Autofill` → `Billable Time` → `Hourly rate` | Shfaqet nëse përdorni orët e faturueshme |
| `Inactive` | E fsheh klientin nga listat. Historiku ruhet |

::: tip Për çfarë shërbejnë kodet
Fusha `Code` dallon dy klientë me të njëjtin emër. Ajo ju lejon gjithashtu të regjistroni çdo departament ose degë të një klienti të madh si klient më vete, secilin me faturat dhe gjendjen e vet.
:::

Për çdo gjë tjetër që doni të mbani shënim për një klient, si për shembull një itinerar dërgese ose një rajon shitjesh, shtoni një [fushë të përshtatur](/customize/custom-fields/).

Një klient i ri nuk ju detyrohet asgjë. Nëse një klient ju kishte borxh që përpara se të fillonit të përdornit Manager, regjistroni faturat e tij të papaguara: shihni [Gjendjet fillestare](/accountants/starting-balances/).

## Hiqni një klient

Një klient mund ta fshini vetëm për sa kohë që asgjë nuk i referohet: `Edit`, pastaj `Delete`. Sapo një klient ka fatura ose transaksione të tjera, Manager refuzon dhe liston çfarë i referohet. Në vend të kësaj, shënoni `Inactive`. Hiqeni shenjën nëse klienti kthehet.

## Lexoni listën

Përdorni `Edit columns` për të zgjedhur kolonat. Më të dobishmet:

| Kolona | Kuptimi |
|---|---|
| `Accounts receivable` | Sa ju detyrohet klienti tani, në valutën e tij. Klikoni për të parë transaksionet që qëndrojnë pas kësaj shume |
| `Status` | `Paid` kur gjendja është zero, `Unpaid` kur klienti ju detyrohet, `Overpaid` kur ju i detyroheni atij |
| `Available credit` | `Credit limit` minus `Accounts receivable`. Bosh nëse nuk është caktuar limit |
| `Uninvoiced` | Orët e faturueshme dhe shpenzimet e faturueshme për klientin që nuk i keni faturuar ende. Klikoni për t'i faturuar |
| `Qty to deliver` | Mallrat që ia keni faturuar klientit, por nuk ia keni dorëzuar ende |
| `Qty to invoice` | Mallrat që ia keni dorëzuar klientit, por nuk ia keni faturuar ende |
| `Withholding tax receivable` | Tatimi që klienti ka mbajtur nga pagesat dhe për të cilin prisni një vërtetim |
| `Sales Invoices`, `Sales Orders`, `Sales Quotes`, `Credit Notes`, `Delivery Notes`, `Receipts` | Sa dokumente të secilit lloj ka klienti. Klikoni një numër për t'i parë |

Totali i kolonës `Accounts receivable` është rreshti `Accounts receivable` në bilancin tuaj.

## Një klient me gjendje kreditore

`Overpaid` dhe një shumë negative te `Accounts receivable` do të thotë se ju i detyroheni klientit. Kjo ndodh kur:

- ai ka paguar një paradhënie përpara se ta faturonit,
- ka paguar dy herë ose ka paguar më tepër, ose
- keni lëshuar një notë kreditimi pasi ai kishte paguar.

Kreditin e përdor automatikisht fatura e tij e ardhshme. Nëse në vend të kësaj doni t'i ktheni paratë, shihni [Notat e kreditimit dhe kthimi i parave](/sales/credit-notes/).

## Kartelat

Kartela është një përmbledhje që i dërgoni klientit për t'i kujtuar sa ju detyrohet. Ka dy lloje, të dyja te `Reports`:

| Raporti | Tregon | Përdoreni |
|---|---|---|
| `Customer Statements (Unpaid Invoices)` | Çdo faturë të papaguar me afatin e pagesës dhe detyrimin e mbetur | Për të kërkuar pagesën |
| `Customer Statements (Transactions)` | Çdo faturë, notë kreditimi dhe pagesë në një periudhë, me gjendjen progresive | Kur një klient do të krahasojë regjistrimet e veta me tuajat |

Klikoni raportin, pastaj `New Report`, zgjidhni klientin dhe datat, dhe klikoni `Create`. Nga kartela mund të përdorni `Print`, të krijoni një `PDF` ose ta dërgoni me `Email`.

Kartela nuk ka asnjë efekt në llogaritë tuaja. Në kartelën e transaksioneve, faturat janë debi (klienti detyrohet më shumë) dhe pagesat janë kredi (klienti detyrohet më pak).

::: note Shitjet me para në dorë nuk shfaqen në kartela
Kartela tregon çfarë ka kaluar nëpër gjendjen `Accounts receivable` të klientit. Një shitje e regjistruar vetëm si arkëtim në një llogari të ardhurash nuk e ka prekur kurrë atë gjendje, prandaj nuk shfaqet, edhe nëse e keni zgjedhur klientin te `Paid by`.
:::

## Kush ju detyrohet dhe me sa vonesë

`Reports` → `Aged Receivables` (raporti i vjetërsisë; në ekran ka të njëjtin emër si llogaria) liston faturat e papaguara sipas kohës së vonesës. Shikojeni çdo javë. Shihni [Të gjitha raportet](/reports/all-reports/).

## Portali i klientit

Në edicionet server dhe cloud mund ta lejoni një klient t'i shohë dokumentet e veta në internet.

### Krijoni një portal

Shkoni te `Settings` → `Customer Portals`, klikoni `New Customer Portal`, zgjidhni klientin dhe shënoni çfarë mund të shohë: ofertat e shitjes, porositë e shitjes, faturat e shitjeve, notat e kreditimit, fletëdërgesat.

### Jepini klientit qasje

Nuk ka emër përdoruesi ose fjalëkalim. Portali është një adresë interneti që përmban një identifikues të gjatë të rastësishëm, dhe kushdo që e ka adresën mund ta hapë.

1. Te `Settings` → `Customer Portals`, klikoni `View` te portali.
2. Fusha `Customer Portal` tregon një lidhje, `Go to Customer Portal`. Kopjoni adresën e lidhjes.
3. Dërgojani adresën klientit.

### Çfarë sheh klienti

- Një faqe `Summary` me emrin, adresën e faturimit, adresën e dërgimit dhe emailin e tij, ashtu siç i keni të regjistruara.
- Një listë për çdo lloj dokumenti që keni shënuar. Lista e faturave tregon totalin e çdo fature, detyrimin e mbetur dhe nëse është paguar.
- Çdo dokument mund të hapet dhe të printohet.

Portali është vetëm për lexim. Klienti nuk mund të ndryshojë asgjë dhe nuk mund të shohë arkëtime, kartela ose raporte. Portali lexon të dhënat tuaja aktuale, prandaj një faturë e re ose e ndryshuar shfaqet herën tjetër që klienti e hap.

### Gjëra që duhet të dini

- Shfletuesi i klientit duhet të mund të lidhet me Manager-in tuaj. Në edicionin cloud kjo është gjithmonë e mundur. Në edicionin server, serveri juaj duhet të jetë i arritshëm nga interneti. Në edicionin desktop lidhja hapet vetëm në kompjuterin tuaj.
- Për të ndryshuar çfarë sheh klienti, ndryshoni portalin dhe vendosni ose hiqni shenjën te llojet e dokumenteve.
- Për ta mbyllur portalin, ndryshojeni dhe klikoni `Delete`. Adresa pushon së funksionuari menjëherë.

::: warning Trajtojeni lidhjen si një çelës
Kushdo që e shtie në dorë adresën sheh të njëjtat dokumente, me çmimet tuaja në to. Adresa nuk mund të hamendësohet, por mund t'i përcillet dikujt tjetër. Shënoni vetëm llojet e dokumenteve që i nevojiten klientit dhe fshijeni portalin nëse adresa bie në duar të gabuara.
:::

## Një furnitor që është edhe klient

Krijojeni një herë në secilën skedë. Nga ekrani `View` i një klienti, `Copy to` → `New Supplier` i kopjon të dhënat. Dy gjendjet e tij mbahen veçmas. Për të kompensuar njërën me tjetrën, shihni [Pagesa e furnitorëve](/purchases/paying-suppliers/).
