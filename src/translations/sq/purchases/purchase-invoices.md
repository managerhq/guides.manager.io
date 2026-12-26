---
title: "Faturat e blerjeve"
description: "Regjistroni faturat që ju dërgojnë furnitorët, që shpenzimi të llogaritet në datën e duhur dhe ta dini sa detyroheni."
sourceHash: "508da6b0f6c5"
---
Fatura e blerjes është një faturë nga një furnitor, të cilën do ta paguani më vonë. Nuk e krijoni ju: e krijon furnitori. Ju e regjistroni në Manager që librat tuaj të tregojnë shpenzimin dhe borxhin.

::: note Paguat në vend? Nuk ju duhet një faturë blerjeje
Nëse paguani në çastin kur blini, nuk ka borxh për të regjistruar. Regjistroni në vend të saj një pagesë dhe zgjidhni në rreshtin e saj llogarinë e shpenzimit ose artikullin: shihni [Zgjedhja e llogarisë](/banking/receipts-and-payments/#choosing-the-account). Përjashtim bën një blerje me tatim në burim, e cila duhet të jetë faturë edhe nëse paguhet menjëherë.
:::

Aktivizoni `Suppliers` dhe `Purchase Invoices` te `Customize`.

## Regjistroni një faturë blerjeje

Hapni `Purchase Invoices` dhe klikoni `New Purchase Invoice`.

| Fusha | Çfarë të shkruani |
|---|---|
| `Issue date` | Data e shtypur në faturën e furnitorit |
| `Due date` | `Immediate`, `Net` me një numër ditësh, ose `By` (këtu në kuptimin „deri më“) me një datë |
| `Reference` | Numri i faturës së furnitorit |
| `Supplier` | Nga kush vjen |
| `Purchase Quote`, `Purchase Order` | Lidhje opsionale |
| `Description` | Opsionale |

Rreshtat:

| Kolona | Çfarë të shkruani |
|---|---|
| `Item` | Një artikull stoku ose artikull jo-stok, nëse i përdorni. Artikujt jo-stok vlejnë edhe për blerjet: për diçka që e blini rregullisht, caktojini njërit një llogari blerjeje dhe një çmim te `Settings` → `Non-inventory Items`, dhe zgjedhja e tij e plotëson rreshtin |
| `Account` | Çfarë ishte blerja: një llogari shpenzimi, ose një aset si `Fixed assets, at cost` |
| `Description` | Hollësi opsionale |
| `Qty`, `Unit price` | Sasia dhe çmimi për njësi |
| `Discount` | Nëse kolona e zbritjes është e aktivizuar |
| `Tax Code` | Tatimi i rreshtit, nëse mund ta zbritni |
| `Project`, `Division` | Nëse i përdorni |

Opsionet poshtë rreshtave:

| Opsioni | Çfarë bën |
|---|---|
| `Amounts are tax inclusive` | Çmimet që keni shkruar e përfshijnë tatimin |
| `Freight-in` | Ia shton transportin dhe kostot e ngjashme kostos së artikujve të stokut në faturë. Shihni [Kostoja e stokut](/inventory/costing/). Nëse transportin e faturon dikush tjetër, jo furnitori i mallrave, shihni [Transporti i faturuar nga dikush tjetër](/inventory/costing/#freight-billed-by-someone-else) |
| `Withholding tax` | Nëse duhet të mbani tatim në burim kur e paguani këtë furnitor |
| `Also acts as goods receipt` | Për artikujt e stokut: mallrat kanë mbërritur bashkë me këtë faturë. Shihni [Sasitë që ndjek Manager](/inventory/quantities/) |
| `Closed invoice` | E fsheh faturën nga listat ku zgjidhni një faturë |

Klikoni `Create`.

::: warning Numrat e furnitorit ose tuajt, jo të dy
`Reference` mund të mbajë numrin e faturës së furnitorit, ose mund të shënoni `Automatic reference` dhe t'ia lini Manager-it numërimin e faturave. Numërimi automatik merr numrin më të lartë të përdorur deri atëherë dhe i shton një, kështu që një numër i vetëm fature furnitori si 884213 e bën numrin e ardhshëm automatik 884214. Zgjidhni një mënyrë dhe mos e ndryshoni.
:::

Për një faturë të ngjashme me një që e keni regjistruar më parë, hapni faturën e mëparshme dhe klikoni `Clone`. Nëse keni lëshuar një porosi furnizimi, hapeni dhe përdorni `Copy to` → `New Purchase Invoice`. Shihni [Ofertat e blerjes, porositë dhe fletëhyrjet](/purchases/purchase-orders/).

::: tip Bashkëngjitni origjinalin
Pasi ta ruani, bashkëngjitni nga ekrani i shikimit një skanim ose fotografi të faturës së furnitorit. Do ta gjeni gjithmonë, dhe kontabilisti juaj mund ta shohë pa pyetur.
:::

## Çfarë u bën llogarive tuaja

Një faturë për 500 riparime plus 10% tatim:

| Llogaria kontabël | Debitim | Kreditim |
|---|--:|--:|
| Shpenzimet e riparimeve dhe mirëmbajtjes | 500.00 | |
| Detyrime tatimore të pagueshme | 50.00 | |
| Llogaritë e pagueshme (furnitori) | | 550.00 |

Tatimi që keni paguar e pakëson atë që i detyroheni administratës tatimore, prandaj është debi në `Tax payable`.

Nëse një rresht ka një artikull stoku, shuma shkon te `Inventory on hand` në vend të një shpenzimi. Bëhet shpenzim kur mallrat shiten.

## Çfarë të zgjidhni si llogari

| Fatura është për | Llogaria |
|---|---|
| Një kosto të rregullt: qira, energji, telefon, riparime | Llogaria e shpenzimit |
| Mallra për rishitje që i ndiqni si stok | Zgjidhni artikullin e stokut në rresht |
| Pajisje, automjete, mobilie | `Fixed assets, at cost`, pastaj aseti. Krijojeni asetin më parë në skedën `Fixed Assets` |
| Diçka që do t'ia faturoni më tej një klienti | `Billable expenses`, pastaj klienti. Shihni [Orët dhe shpenzimet e faturueshme](/sales/billable-time/) |
| Një kosto që mbulon muajt e ardhshëm, si sigurimi vjetor | Një llogari aseti „Shpenzime të parapaguara“, që kalohet në shpenzime muaj pas muaji me një [regjistrim kontabël](/accountants/journal-entries/) |

## Statuset

Të njëjtat si për faturat e shitjeve, por nga ana juaj:

| Statusi | Kuptimi |
|---|---|
| `Coming due` | E papaguar, afati nuk ka ardhur ende |
| `Overdue` | E papaguar, afati i pagesës ka kaluar |
| `Paid in full` | Nuk ka mbetur asgjë për t'u paguar |
| `Overpaid` | Keni paguar më shumë se totali i faturës |

Pagesa trajtohet te [Pagesa e furnitorëve](/purchases/paying-suppliers/).

### Një faturë që shfaqet si e paguar më tepër

`Overpaid` në një faturë do të thotë se kundrejt saj është vendosur më shumë se totali i saj. Klikoni `Balance due` të faturës për të parë çdo transaksion të zbatuar mbi të. Shkaku është zakonisht një nga këta:

| Shkaku | Zgjidhja |
|---|---|
| Pagesa është shkruar me shumë të gabuar | Ndryshoni pagesën |
| Pagesa është zbatuar mbi faturën e gabuar | Ndryshoni pagesën dhe zgjidhni faturën e duhur |
| Keni paguar vërtet më tepër | Ndryshoni pagesën dhe ndajeni në dy rreshta: një për totalin e faturës, me faturën të zgjedhur, dhe një për tepricën, me `Invoice` të lënë në `Automatic`. Teprica shkon te faturat e tjera të papaguara të furnitorit, duke filluar nga ajo me afatin më të hershëm, ose pret si kredit për faturën e ardhshme |
| Një notë debitimi ka mbërritur pasi fatura ishte paguar | Ose merrni kthimin e parave dhe regjistroni arkëtimin kundrejt faturës, ose ndryshoni notën e debitimit dhe zbrazni fushën `Purchase Invoice` të saj, që krediti të mbahet për faturën e ardhshme |

Tregojini furnitorit cilën doni: kthimin e parave, apo mbajtjen e kreditit në llogarinë tuaj.

## Kur totali juaj ndryshon me një cent nga ai i furnitorit

Manager e llogarit zbritjen dhe tatimin rresht pas rreshti dhe e rrumbullakos secilin rresht. Disa furnitorë i mbledhin më parë rreshtat dhe pastaj e zbatojnë zbritjen ose tatimin një herë. Të dyja mënyrat mund të ndryshojnë me një ose dy centë.

::: example
Dy rreshta me 11.55 dhe 24.59, me zbritje 3%.

- Rresht pas rreshti: 11.20 + 23.85 = **35.05**
- Mbi totalin: 36.14 × 0.97 = 35.0558, e rrumbullakosur në **35.06**
:::

Fatura juaj duhet të përputhet me atë të furnitorit, përndryshe kartela e tij dhe `Accounts payable` te ju nuk do të përputhen kurrë. Në këtë rast mos përdorni zbritje në përqindje. Në vend të saj:

- shkruani çmimet e zbritura te `Unit price` dhe shtojini centin që mungon njërit prej tyre, ose
- kalojeni kolonën `Discount` në `Exact amount` dhe shkruani zbritje që së bashku japin shifrën e furnitorit.

Nuk ka rëndësi cili rresht e merr centin.

Nëse diferenca vjen nga tatimi, shënoni `Amounts are tax inclusive` dhe shkruani çmimet me tatim nga fatura e furnitorit.

## Fatura që përsëriten

Qiraja, abonimet dhe qiratë financiare mund të vendosen si fatura blerjeje të përsëritura te `Settings` → `Recurring Transactions`. Shihni [Transaksionet e përsëritura](/customize/recurring-transactions/).

## Regjistrimi i shpejtë i shumë faturave

`Batch Create` në skedën `Purchase Invoices` ju lejon të ngjitni rreshta nga një tabelë llogaritëse. Shihni [Listat dhe mjetet për veprime në grup](/customize/lists-and-bulk-tools/).
