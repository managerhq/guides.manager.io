---
title: "Bazat e stokut"
description: "Çfarë është një artikull stoku, si krijohet dhe çfarë ndodh kur e blini dhe e shisni."
sourceHash: "8b1343ea0c40"
---
Një artikull stoku është diçka fizike që e blini ose e prodhoni, e mbani dhe e shisni. Manager ndjek dy gjëra për të: **sa copë** keni dhe **sa ju kanë kushtuar**.

Përdorni artikuj stoku kur ju duhet të dini sasitë ose fitimin për çdo produkt. Nëse shisni vetëm shërbime, ose blini mallra dhe i përdorni menjëherë, nuk keni nevojë për ta. Për shërbimet dhe tarifat që i faturoni vazhdimisht, përdorni artikuj jo-stok: shihni [Faturat e shitjeve](/sales/sales-invoices/).

## Ideja në një paragraf

Blerja e mallit nuk është shpenzim. Ajo këmben para me mallra, dhe mallrat qëndrojnë në bilancin tuaj te llogaria `Inventory on hand`. Kur shisni një artikull, ndodhin dy gjëra: çmimi i shitjes është e ardhur (`Inventory - sales`), dhe kostoja e atij artikulli kalon nga `Inventory on hand` në një shpenzim (`Inventory - cost`). Diferenca është fitimi juaj bruto nga shitja.

## Krijoni një artikull

Aktivizoni `Inventory Items` me `Customize`. Hapeni dhe klikoni `New Inventory Item`.

| Fusha | Çfarë bën |
|---|---|
| `Item code` | Opsionale. Një kod malli ose SKU. Shfaqet si „kodi - emri“. Mos përdorni numra serialë: çdo copë do të bëhej artikull më vete |
| `Item name` | Si quhet artikulli në dokumente |
| `Unit Name` | Opsionale: copë, kuti, kg, metër. Shtypet pas sasive. Një artikull ka një njësi të vetme, prandaj bliheni, shiteni dhe numërojeni në atë njësi |
| `Valuation method` | Një etiketë që shënon metodën që përdorni. Shihni [Kostoja e stokut](/inventory/costing/) për mënyrën si e llogarit Manager koston |
| `Division` | Nëse përdorni sektorë |
| `Control account` | Nëse keni krijuar llogari kontrolli të përshtatura për stokun |
| `Reorder point` | Shënojeni për të caktuar fushën `Qty desired`: nivelin që dëshironi të mbani. Manager ju tregon pastaj sa duhet të porositni |
| `Custom income account` | Shënojeni për t'i dërguar shitjet e këtij artikulli në një llogari tjetër, jo te `Inventory - sales` |
| `Custom expense account` | Shënojeni për ta dërguar koston e shitjeve të tij në një llogari tjetër, jo te `Inventory - cost` |
| `Autofill` → `Line description` | Teksti që vendoset në rresht kur zgjidhet artikulli |
| `Autofill` → `Purchases` → `Unit price` | Çmimi juaj i zakonshëm i blerjes |
| `Autofill` → `Sales` → `Unit price` | Çmimi juaj i zakonshëm i shitjes |
| `Autofill` → `Tax Code` | Kodi i tatimit që vendoset në rresht |
| `Hide item name on printed documents` | Shtyp vetëm kodin |
| `Inactive` | Fsheh një artikull që nuk e shisni më |

Nëse i ndryshoni më vonë çmimet ose tekstin e plotësimit automatik të një artikulli, kjo prek vetëm dokumentet e reja. Dokumentet që i keni regjistruar tashmë i ruajnë shifrat e tyre.

Një artikull i ri nuk ka sasi. Për mallin që e keni tashmë, regjistroni një gjendje fillestare: shihni [Gjendjet fillestare](/accountants/starting-balances/).

Kur shtoni artikullin e parë, në planin tuaj të llogarive shfaqen katër llogari:

| Llogaria | Lloji | Çfarë mban |
|---|---|---|
| `Inventory on hand` | Aset | Koston e mallit që zotëroni |
| `Inventory - sales` | Të ardhura | Shitjet e artikujve të stokut |
| `Inventory - cost` | Shpenzim | Koston e artikujve që keni shitur |
| `Negative inventory clearing` | Aset | Zakonisht bosh. Shihni [Problemet me stokun](/inventory/troubleshooting/) |

## Blini mall

Zgjidhni artikullin në rreshtin e një fature blerjeje (ose të një pagese, nëse paguani në vend). Shkruani sasinë dhe çmimin që keni paguar.

Një blerje prej 10 njësish me 5.00:

| Llogaria kontabël | Debitim | Kreditim |
|---|--:|--:|
| Stoku në dispozicion | 50.00 | |
| Llogaritë e pagueshme | | 50.00 |

Ende asnjë shpenzim.

## Shisni mall

Zgjidhni artikullin në rreshtin e një fature shitjeje (ose të një arkëtimi, për një shitje me para në dorë). Shkruani sasinë dhe çmimin e shitjes.

Një shitje prej 4 njësish me 12.00, të cilat kanë kushtuar 5.00 secila:

| Llogaria kontabël | Debitim | Kreditim |
|---|--:|--:|
| Llogaritë e arkëtueshme | 48.00 | |
| Stoku - Shitjet | | 48.00 |
| Kostoja e mallrave të shitura, KMSH | 20.00 | |
| Stoku në dispozicion | | 20.00 |

Fitimi bruto: 28.00. Çiftin e dytë të rreshtave nuk e shkruani kurrë vetë. I shton Manager, duke përdorur koston për njësi të artikullit në datën e shitjes.

::: warning Dy gjëra që duhet t'i bëni që kjo të funksionojë
**1. Tregojini Manager-it kur mallrat mbërrijnë dhe kur dalin fizikisht.** Një faturë ndryshon pronarin e mallrave. Ajo nuk i vë në raftin tuaj dhe as nuk i heq prej tij, përveçse kur shënoni `Also acts as goods receipt` (faturat e blerjeve) ose `Also acts as delivery note` (faturat e shitjeve), ose kur regjistroni fletëhyrje dhe fletëdërgesa më vete. Shihni [Sasitë që ndjek Manager](/inventory/quantities/).

**2. Mbajini kostot për njësi të përditësuara.** Kostoja e një shitjeje merret nga kostoja për njësi e artikullit, dhe kostot për njësi përditësohen kur ekzekutoni `Inventory Cost Correction`. Nëse një artikull nuk ka kosto për njësi, shitjet e tij regjistrohen me kosto zero. Shihni [Kostoja e stokut](/inventory/costing/).
:::

## Kthimet dhe këmbimet

Mallrat që kthehen nga një klient të cilin e keni faturuar regjistrohen me një [notë kreditimi](/sales/credit-notes/). Mallrat që ia ktheni një furnitori që ju ka faturuar regjistrohen me një [notë debitimi](/purchases/debit-notes/).

Kur nuk ka faturë, sepse mallrat janë paguar në vend, këmbimin mund ta regjistroni në një dokument të vetëm. Jepini çdo artikulli rreshtin e vet dhe shkruani një sasi **negative** për artikullin që kthehet.

| Kush | Dokumenti | Sasi pozitive | Sasi negative |
|---|---|---|---|
| Një klient këmben një artikull | Arkëtim | Artikulli që merr klienti | Artikulli që kthen klienti |
| Ju këmbeni një artikull me një furnitor | Pagesë | Artikulli që merrni | Artikulli që ktheni |

Për artikullin e kthyer përdorni të njëjtin çmim dhe të njëjtin kod tatimi si në shitjen ose blerjen fillestare. Totali është diferenca në çmim. Një total negativ do të thotë se paratë shkojnë në drejtimin e kundërt: në një arkëtim, ju po i ktheni para klientit.

::: example
Një klient që ka paguar 195 me para në dorë për një llambë e kthen atë dhe merr në vend të saj një komplet llambe me çmim 87. Regjistroni një arkëtim me dy rreshta: komplet llambe, sasia 1, çmimi 87, dhe llambë, sasia −1, çmimi 195. Totali është −108, shuma që i ktheni klientit. Llambat shtohen me një dhe kompletet e llambave pakësohen me një.
:::

Përdorni arkëtimin për një klient dhe pagesën për një furnitor, jo anasjelltas. Arkëtimi i trajton rreshtat e vet si shitje, prandaj artikulli i kthyer anulon të ardhurën dhe koston e mallrave të shitura. Pagesa i trajton rreshtat e vet si blerje, prandaj artikulli i kthyer del nga `Inventory on hand` me çmimin që shkruani.

## Lexoni skedën „Artikujt e stoku“

Lista fillon me këto kolona:

| Kolona | Kuptimi |
|---|---|
| `Item name` | |
| `Qty owned` | Sa copë zotëroni |
| `Average cost` | `Total cost` ÷ `Qty owned` |
| `Total cost` | Sa ju ka kushtuar malli që zotëroni. Totali i kësaj kolone është llogaria juaj `Inventory on hand` |

Ka edhe shumë kolona të tjera sasish. Shtojini me `Edit columns`. Të gjitha shpjegohen te [Sasitë që ndjek Manager](/inventory/quantities/).

Klikoni mbi çdo shifër për të parë transaksionet që qëndrojnë pas saj.

## Një konfigurim i thjeshtë që funksionon

Për një dyqan të vogël ose një tregtar që nuk ka nevojë për fletëdërgesa ose fletëhyrje:

1. Aktivizoni `Inventory Items`, `Suppliers`, `Purchase Invoices`, si dhe `Customers` dhe `Sales Invoices` nëse shisni me kredi.
2. Te `Form Defaults` për faturat e blerjeve shënoni `Also acts as goods receipt`. Te `Form Defaults` për faturat e shitjeve shënoni `Also acts as delivery note`.
3. Krijoni artikujt tuaj me çmimet e shitjes.
4. Regjistroni blerjet dhe shitjet ashtu si ndodhin.
5. Një herë në muaj, ose përpara se të shihni fitimin, ekzekutoni `Inventory Cost Correction`.
6. Numërojeni mallin herë pas here dhe shlyeni diferencën. Shihni [Lokacionet, transferimet dhe shlyerjet](/inventory/locations-and-write-offs/).

## Raportet

| Raporti | Çfarë tregon |
|---|---|
| `Inventory Value Summary` | Për çdo artikull gjatë një periudhe: vlerën në çelje, blerjet, prodhimin, rregullimet, koston e mallrave të shitura, vlerën në mbyllje |
| `Inventory Quantity Summary` | Të njëjtën gjë në njësi |
| `Inventory Profit Margin` | Shitjet, koston e mallrave të shitura, fitimin dhe marzhin për çdo artikull |
| `Inventory Price List` | Çmimet tuaja të shitjes |
| `Inventory Quantity by Location` | Sasinë në stok në çdo lokacion |
