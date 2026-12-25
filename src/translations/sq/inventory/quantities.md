---
title: "Sasitë që ndjek Manager"
navTitle: "Llojet e sasive"
description: "Sasia në stok, Sasia në zotërim, Sasia për dergim, Sasia për furnizim, Sasia e rezervuar dhe të tjerat. Çfarë do të thotë secila, çfarë e ndryshon dhe një simulator për ta provuar."
sourceHash: "7a78d14c9cc2"
---
Shumica e sistemeve të stokut mbajnë një numër për çdo artikull: sa copë ka. Manager mban disa, sepse pyetja „sa copë kemi?“ ka më shumë se një përgjigje të ndershme.

Supozoni se dje i keni faturuar një klienti 10 karrige dhe karriget janë ende në magazinën tuaj, në pritje të korrierit. Sa karrige keni? Dhjetë janë aty. Asnjëra nuk është e juaja. Manager i tregon të dyja faktet.

## Dy pyetje

**Kush e zotëron?** Pronësia ndryshon me **faturat**. Një faturë blerjeje i bën mallrat tuajat. Një faturë shitjeje i bën të klientit. Pronësia është ajo që u intereson llogarive tuaja: vlera e stokut në bilancin tuaj është vlera e asaj që zotëroni.

**Ku ndodhet?** Vendndodhja ndryshon me **fletëhyrjet dhe fletëdërgesat**. Një fletëhyrje i vë mallrat në raftin tuaj. Një fletëdërgesë i heq prej tij. Këto dokumente nuk mbajnë para dhe nuk i prekin kurrë llogaritë tuaja.

Hendeku ndërmjet dy pyetjeve jep edhe dy numra të tjerë: mallrat që i zotëroni, por që nuk kanë mbërritur, dhe mallrat në raftin tuaj që nuk janë më tuajat.

## Kolonat e sasive

Në skedën `Inventory Items`, klikoni `Edit columns` për t'i shfaqur.

| Kolona | Kuptimi | Si llogaritet |
|---|---|---|
| `Qty on hand` | Fizikisht në zotërimin tuaj | Mallrat e pranuara minus mallrat e dorëzuara |
| `Qty to receive` | Jeni faturuar, por mallrat nuk kanë mbërritur | Faturat e blerjeve minus fletëhyrjet |
| `Qty to deliver` | Keni faturuar, por nuk i keni dorëzuar mallrat | Faturat e shitjeve minus fletëdërgesat |
| `Qty owned` | Çfarë ju përket juve | `Qty on hand` + `Qty to receive` − `Qty to deliver` |
| `Qty reserved` | E premtuar në porosi shitjeje që ende nuk janë faturuar ose dorëzuar | Nga porositë e shitjeve |
| `Qty available` | Çfarë mund t'i premtoni ende një klienti të ri | `Qty on hand` − `Qty to deliver` − `Qty reserved` |
| `Qty on order` | Në porosi furnizimi që ende nuk janë faturuar ose pranuar | Nga porositë e furnizimit |
| `Qty to be available` | Çfarë do të mund të shisni pasi të ketë mbërritur gjithçka që është rrugës | `Qty available` + `Qty to receive` + `Qty on order` |
| `Qty desired` | Niveli i stokut që dëshironi të mbani | Pika e riporosisë e caktuar tek artikulli |
| `Qty to order` | Sa duhet të blini për t'u kthyer në nivelin e dëshiruar | `Qty desired` − `Qty to be available`, kur kjo është më shumë se zero |

Ajo që duhet mbajtur mend:

**Sasia në zotërim = Sasia në stok + Sasia për furnizim − Sasia për dergim**

## Provojeni

Regjistroni dokumente për një artikull dhe vëzhgoni numrat.

Shembulli fillon me katër dokumentet dhe katër sasitë që kanë më shumë rëndësi. Klikoni një faturë blerjeje, një fletëhyrje, një faturë shitjeje dhe një fletëdërgesë, pastaj provojini jashtë radhe: dorëzoni përpara se të faturoni, ose faturoni përpara se të mbërrijnë mallrat.

Kur kjo të jetë e qartë, përdorni butonin „+ Shto“ në krye të shembullit për të sjellë faturat që e lëvizin mallin në një hap, pastaj porositë, pastaj riporositjen.

<div data-widget="inventory-qty"></div>

## Çfarë ndryshon secili dokument

`q` është sasia në rresht. Viza do të thotë asnjë ndryshim.

| Dokumenti | Në zotërim | Në stok | Për furnizim | Për dërgim | E rezervuar | Në porosi |
|---|---|---|---|---|---|---|
| Porosi furnizimi | – | – | – | – | – | +q |
| Faturë blerjeje | +q | – | +q | – | – | −q nëse është e lidhur me porosinë |
| Faturë blerjeje me `Also acts as goods receipt` | +q | +q | – | – | – | −q nëse është e lidhur |
| Fletëhyrje | – | +q | −q | – | – | −q nëse është e lidhur dhe ende e pafaturuar |
| Notë debitimi (kthim te furnitori) | −q | – | −q | – | – | – |
| Notë debitimi me `Also acts as goods receipt` | −q | −q | – | – | – | – |
| Porosi shitjeje | – | – | – | – | +q | – |
| Faturë shitjeje | −q | – | – | +q | −q nëse është e lidhur me porosinë | – |
| Faturë shitjeje me `Also acts as delivery note` | −q | −q | – | – | −q nëse është e lidhur | – |
| Fletëdërgesë | – | −q | – | −q | −q nëse është e lidhur dhe ende e pafaturuar | – |
| Notë kreditimi (kthim nga klienti) | +q | – | – | −q | – | – |
| Notë kreditimi me `Also acts as delivery note` | +q | +q | – | – | – | – |
| Arkëtim me artikullin në një rresht (shitje me para në dorë) | −q | −q | – | – | – | – |
| Pagesë ose kërkesë për rimbursim shpenzimesh me artikullin (blerje me para në dorë) | +q | +q | – | – | – | – |
| Shlyerje stoku | −q | −q | – | – | – | – |
| Transferim stoku | – | −q në njërin lokacion, +q në tjetrin | – | – | – | – |
| Porosi prodhimi | Produkti i gatshëm +, materialet − | E njëjta gjë | – | – | – | – |

Shitjet dhe blerjet me para në dorë i lëvizin mallrat menjëherë: nuk ka fazë „për dërgim“ kur klienti del me mallrat në dorë.

### Si çlirohen porositë

Një rresht porosie pushon së numëruari si i rezervuar, ose si në porosi, sapo të jetë **ose** faturuar **ose** dorëzuar, cilado që ndodh e para. Që nga ai çast sasia ndiqet te `Qty to deliver` ose `Qty to receive`, ose thjesht nuk është më.

Që kjo të funksionojë, fatura ose fletëdërgesa duhet të jetë e lidhur me porosinë. Ajo është e lidhur kur e krijoni me `Copy to` nga porosia, ose kur e zgjidhni porosinë në formularin e saj.

## Kutia që vendos gjithçka

Në një faturë shitjeje: `Also acts as delivery note`.
Në një faturë blerjeje: `Also acts as goods receipt`.

| | Kutia e shënuar | Kutia e pashënuar |
|---|---|---|
| Faturë shitjeje | Mallrat dalin tani nga `Qty on hand` | Mallrat mbeten në stok dhe shfaqen te `Qty to deliver` derisa të regjistroni një fletëdërgesë |
| Faturë blerjeje | Mallrat i shtohen tani kolonës `Qty on hand` | Mallrat shfaqen te `Qty to receive` derisa të regjistroni një fletëhyrje |

Kjo është një zgjedhje për çdo dokument, jo një konfigurim për biznesin ose për artikullin. Manager nuk shikon nëse skedat `Delivery Notes` ose `Goods Receipts` janë të aktivizuara.

::: warning Gabimi më i shpeshtë me stokun
Nëse nuk e shënoni kurrë kutinë dhe nuk regjistroni kurrë fletëdërgesa ose fletëhyrje, `Qty on hand` mbetet aty ku ka filluar, ndërsa `Qty to deliver` dhe `Qty to receive` rriten pa kufi. `Qty owned` është gjithsesi e saktë.

Vendosni si punoni, pastaj caktojeni te `Form Defaults`:

- **Mallrat lëvizin bashkë me faturën:** shënoni të dyja kutitë te `Form Defaults` për faturat e shitjeve dhe faturat e blerjeve.
- **Mallrat lëvizin veçmas:** lërini kutitë të pashënuara dhe përdorni skedat `Delivery Notes` dhe `Goods Receipts`.
:::

## Shembull i zgjidhur

Ju shisni karrige. Nuk keni asgjë në stok.

| Hapi | Dokumenti | Në stok | Për furnizim | Për dërgim | Në zotërim | E rezervuar | Në porosi |
|---|---|--:|--:|--:|--:|--:|--:|
| 1 | Porosi furnizimi për 20 | 0 | 0 | 0 | 0 | 0 | 20 |
| 2 | Faturë blerjeje për 20, e lidhur me porosinë | 0 | 20 | 0 | 20 | 0 | 0 |
| 3 | Fletëhyrje për 20 | 20 | 0 | 0 | 20 | 0 | 0 |
| 4 | Porosi shitjeje për 8 | 20 | 0 | 0 | 20 | 8 | 0 |
| 5 | Faturë shitjeje për 8, e lidhur me porosinë | 20 | 0 | 8 | 12 | 0 | 0 |
| 6 | Fletëdërgesë për 8 | 12 | 0 | 0 | 12 | 0 | 0 |

Pas hapit 4, `Qty available` është 12: njëzet në raft, tetë të premtuara. Pas hapit 5 është ende 12: njëzet në raft, tetë që i përkasin një klienti.

## Shikoni në hollësi

Çdo sasi është një lidhje.

| Klikoni | Për të parë |
|---|---|
| `Qty on hand` | Sasinë në çdo lokacion stoku, pastaj transaksionet |
| `Qty owned` | Çdo transaksion të artikullit, me një total progresiv |
| `Qty to deliver` | Cilët klientë po presin |
| `Qty to receive` | Cilët furnitorë nuk kanë dorëzuar ende |
| `Qty reserved` | Porositë e shitjeve |
| `Qty on order` | Porositë e furnizimit |

## Riporositja

Shënoni `Reorder point` tek një artikull dhe plotësoni fushën `Qty desired`. Shtoni në listë kolonën `Qty to order`. Renditeni listën sipas saj dhe keni një listë blerjesh që e merr tashmë parasysh mallin që është rrugës dhe mallin e premtuar.

## „Sasia në stok“ negative

Manager e lejon `Qty on hand` të bjerë nën zero dhe e shfaq me të kuqe. Kjo do të thotë se, sipas asaj që keni regjistruar, ka dalë më shumë sesa ka hyrë. Shkaqet e zakonshme: një fletëhyrje që nuk është regjistruar, një blerje e regjistruar pas shitjes, ose një faturë blerjeje pa `Also acts as goods receipt`. Shihni [Problemet me stokun](/inventory/troubleshooting/).
