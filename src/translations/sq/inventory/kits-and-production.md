---
title: "Pakot dhe porositë e prodhimit"
description: "Shitni disa artikuj si një paketë të vetme dhe shndërroni materialet në produkte të gatshme."
sourceHash: "874ed90b192b"
---
Dy funksione merren me artikujt që përbëhen nga artikuj të tjerë. Ato dallojnë në një pikë: vetë **pakoja** nuk është kurrë në stok, kurse **porosia e prodhimit** krijon një artikull të ri që është në stok.

| | Pako stoku | Porosi prodhimi |
|---|---|---|
| Çfarë është | Një paketë që shitet si një rresht i vetëm | Një regjistrim i prodhimit të diçkaje |
| Ka sasinë e vet në stok | Jo | Po: produkti i gatshëm |
| Kur dalin përbërësit nga stoku | Në çastin e shitjes | Në çastin e prodhimit |
| E përshtatshme për | Komplete dhuratash, paketa fillestare, paketa që montohen kur shiten | Prodhim, montim për stok, ripaketim |

## Pakot e stokut

### Krijoni një pako

Shkoni te `Settings` → `Inventory Kits` dhe klikoni `New Inventory Kit`.

| Fusha | Çfarë të shkruani |
|---|---|
| `Item code`, `Item name` | Si shfaqet pakoja në dokumente |
| `Unit Name` | Opsionale |
| `Bill of materials` | Artikujt e stokut në një pako dhe sasia e secilit |
| Fushat `Autofill` | Përshkrimi, çmimi i shitjes dhe kodi i tatimit të parazgjedhur |
| `Custom income account` | Nëse shitjet e pakos duhet të shkojnë diku tjetër, jo te `Inventory - sales` |

### Shitni një pako

Zgjidhni pakon te fusha `Item` në një faturë shitjeje, porosi ose ofertë. Klienti sheh një rresht me një çmim.

Në prapaskenë, sasia e çdo përbërësi pakësohet me sasinë e tij për pako shumëzuar me numrin e pakove të shitura, dhe kostoja e çdo përbërësi kalon te kostoja e mallrave të shitura.

::: example
Një „Komplet fillestar kafeje“ përmban 1 mulli dhe 2 qese me kokrra kafeje, dhe shitet për 90. Ju shisni 3 pako.

- Të ardhura: 270.
- Stoku: mullinjtë pakësohen me 3, qeset me kokrra me 6.
- Kostoja e mallrave të shitura: 3 × kostoja për njësi e mullirit + 6 × kostoja për njësi e kokrrave.
:::

Nuk ka hap montimi dhe për vetë pakon nuk ka asgjë për të numëruar.

## Porositë e prodhimit

Një porosi prodhimi thotë: „në këtë datë përdorëm këto materiale dhe prodhuam kaq copë të atij artikulli“.

### Përgatitja

1. Krijoni artikuj stoku për materialet dhe për produktin e gatshëm.
2. Aktivizoni `Production Orders` me `Customize`.

### Regjistroni prodhimin

Klikoni `New Production Order`.

| Fusha | Çfarë të shkruani |
|---|---|
| `Date` | Kur përfundoi prodhimi |
| `Reference` | Opsionale |
| `Inventory Location` | Ku u bë. Materialet merren nga ky lokacion dhe produktet e gatshme vendosen në të |
| `Description` | Opsionale |
| `Finished item`, `Qty` | Çfarë keni prodhuar dhe sa copë |
| `Bill of materials` | Çdo material dhe sasia **totale** e përdorur për gjithë serinë, jo për njësi |
| `Add non-inventory cost into production` | Shënojeni për të shtuar kosto që nuk janë materiale. Çdo rresht ka fushat `Account` dhe `Amount` |

### Çfarë bën

- Sasia e çdo materiali pakësohet.
- Sasia e produktit të gatshëm rritet.
- Kostoja e materialeve, me kostot e tyre për njësi në atë datë, plus çdo kosto që keni shtuar, bëhet kostoja e produkteve të gatshme.

::: example
Prodhoni 100 kavanoza reçel nga 40 kg fruta (kosto për njësi 2.00), 30 kg sheqer (kosto për njësi 1.00) dhe 100 kavanoza (kosto për njësi 0.50). Shtoni 60 për punën.

| | Sasia | Kosto për njësi | Kostoja |
|---|--:|--:|--:|
| Fruta | 40 | 2.00 | 80.00 |
| Sheqer | 30 | 1.00 | 30.00 |
| Kavanoza | 100 | 0.50 | 50.00 |
| Puna (kosto e shtuar) | | | 60.00 |
| **100 kavanoza reçel** | | | **220.00** |

Çdo kavanoz reçel kushton 2.20.
:::

### Shtimi i punës dhe i shpenzimeve të përgjithshme

`Add non-inventory cost into production` e nxjerr një shumë nga një llogari tjetër dhe e fut në koston e produkteve të gatshme. Në shembull, 60 kreditohen në llogarinë që zgjidhni, zakonisht llogaria juaj e shpenzimeve për pagat, dhe bëhen pjesë e llogarisë `Inventory on hand`. Kjo kosto pagash arrin pastaj në pasqyrën e të ardhurave si kosto e mallrave të shitura kur shitet reçeli, jo si paga kur është paguar.

### Më pas ekzekutoni „Korrigjimi i kostos së stokut“

Kostoja e një produkti të gatshëm varet nga kostot për njësi të materialeve të tij, kurse vetë kostoja për njësi e produktit të gatshëm caktohet nga `Inventory Cost Correction`. Ekzekutojeni pasi të keni regjistruar porositë e prodhimit. Ai i trajton edhe zinxhirët, ku produkti i një porosie prodhimi është material i një tjetre. Shihni [Kostoja e stokut](/inventory/costing/).

### Riparime dhe përmirësime të një artikulli në stok

Një porosi prodhimi mund t'i shtojë kosto edhe një artikulli që e keni tashmë, pa prodhuar më shumë copë prej tij. Vendoseni artikullin te fusha `Finished item` me vlerën 0 te `Qty`. Renditni pjesët e përdorura te `Bill of materials` dhe shtoni punën me `Add non-inventory cost into production`.

Pjesët dalin nga stoku. Kostoja e tyre dhe puna i shtohen vlerës së produktit të gatshëm. Sasia e tij mbetet e njëjtë, prandaj kostoja e tij mesatare rritet.

::: example
Një tregtar makinash e mban çdo makinë për shitje si artikull stoku, dhe po ashtu edhe pjesët e këmbimit. Përpara se të shesë një makinë të përdorur, servisi i vendos dy goma të reja nga stoku dhe shpenzon 80 për punën. Porosia e prodhimit ka makinën si produkt të gatshëm me sasi 0, dy goma në listën e materialeve dhe 80 kosto të shtuar. Gomat dalin nga stoku, dhe kostoja e makinës rritet me koston e gomave plus 80. Kur makina shitet, e gjithë kjo kosto bëhet kosto e mallrave të shitura.
:::

### Gjëra që duhen ditur

- Prodhimi regjistrohet në një hap të vetëm. Nuk ka fazë të veçantë „prodhim në proces“: regjistrojeni porosinë e prodhimit kur mallrat janë gati.
- Nëse materialet e përdorura në të vërtetë ndryshojnë nga receta, shkruani atë që është përdorur në të vërtetë.
- Për të ripaketuar, për shembull për ta ndarë një thes 25 kg në qese 1 kg, përdorni një porosi prodhimi: materiali është 1 thes dhe produkti i gatshëm janë 25 qese.

## Cilën duhet të përdor?

- I mbani produktet e gatshme në raft dhe doni të dini sa keni: porosi prodhimi.
- E bëni paketën vetëm kur porositet: pako.
