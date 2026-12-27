---
title: "Sasitë që ndjek Manager"
navTitle: "Llojet e sasive"
description: "Sasia në stok, Sasia në zotërim, Sasia për dergim, Sasia për tu faturuar, Sasia për furnizim, Sasia e rezervuar dhe të tjerat. Çfarë do të thotë secila, çfarë e ndryshon dhe një simulator për ta provuar."
sourceHash: "41f0388ef16c"
---
Shumica e sistemeve të stokut mbajnë një numër për çdo artikull: sa copë ka. Manager mban disa, sepse pyetja „sa copë kemi?“ ka më shumë se një përgjigje të ndershme.

Supozoni se dje i keni faturuar një klienti 10 karrige dhe karriget janë ende në magazinën tuaj, në pritje të korrierit. Sa karrige keni? Dhjetë janë aty. Asnjëra nuk është e juaja. Manager i tregon të dyja faktet.

## Dy pyetje

**Kush e zotëron?** Pronësia ndryshon me **faturat**. Një faturë blerjeje i bën mallrat tuajat. Një faturë shitjeje i bën të klientit. Pronësia është ajo që u intereson llogarive tuaja: vlera e stokut në bilancin tuaj është vlera e asaj që zotëroni.

**Ku ndodhet?** Vendndodhja ndryshon me **fletëhyrjet dhe fletëdërgesat**. Një fletëhyrje i vë mallrat në raftin tuaj. Një fletëdërgesë i heq prej tij. Këto dokumente nuk mbajnë para dhe nuk i prekin kurrë llogaritë tuaja.

Hendeku ndërmjet dy pyetjeve jep edhe dy numra të tjerë: mallrat që i zotëroni, por që nuk kanë mbërritur, dhe mallrat në raftin tuaj që nuk janë më tuajat.

Hendeku mund të shkojë edhe në drejtimin tjetër, kur mallrat lëvizin përpara faturës: mallra në raftin tuaj që nuk janë ende tuajat, dhe mallra që kanë dalë, por që janë ende tuajat. Kjo jep edhe dy të tjerë.

## Kolonat e sasive

Në skedën `Inventory Items`, klikoni `Edit columns` për t'i shfaqur.

| Kolona | Kuptimi | Si llogaritet |
|---|---|---|
| `Qty on hand` | Fizikisht në zotërimin tuaj | Mallrat e pranuara minus mallrat e dorëzuara |
| `Qty to receive` | Jeni faturuar, por mallrat nuk kanë mbërritur | Faturat e blerjeve minus fletëhyrjet |
| `Qty awaiting invoice` | Mallrat kanë mbërritur, por furnitori nuk ju ka faturuar | Fletëhyrjet minus faturat e blerjeve |
| `Qty to deliver` | Keni faturuar, por nuk i keni dorëzuar mallrat | Faturat e shitjeve minus fletëdërgesat |
| `Qty to invoice` | I keni dorëzuar mallrat, por nuk keni faturuar | Fletëdërgesat minus faturat e shitjeve |
| `Qty owned` | Çfarë ju përket juve | `Qty on hand` + `Qty to receive` − `Qty awaiting invoice` − `Qty to deliver` + `Qty to invoice` |
| `Qty reserved` | E premtuar në porosi shitjeje që ende nuk janë faturuar ose dorëzuar | Nga porositë e shitjeve |
| `Qty available` | Çfarë mund t'i premtoni ende një klienti të ri | `Qty on hand` − `Qty to deliver` − `Qty reserved` |
| `Qty on order` | Në porosi furnizimi që ende nuk janë faturuar ose pranuar | Nga porositë e furnizimit |
| `Qty to be available` | Çfarë do të mund të shisni pasi të ketë mbërritur gjithçka që është rrugës | `Qty available` + `Qty to receive` + `Qty on order` |
| `Qty desired` | Niveli i stokut që dëshironi të mbani | Pika e riporosisë e caktuar tek artikulli |
| `Qty to order` | Sa duhet të blini për t'u kthyer në nivelin e dëshiruar | `Qty desired` − `Qty to be available`, kur kjo është më shumë se zero |

`Qty to deliver` dhe `Qty to invoice` janë dy anët e një teprice të vetme, që mbahet për çdo klient: faturat e shitjeve minus fletëdërgesat. Kur një klienti i është faturuar më shumë sesa i keni dorëzuar, diferenca është `Qty to deliver`. Kur keni dorëzuar më shumë sesa keni faturuar, ajo është `Qty to invoice`. Një klient nuk i ka kurrë të dyja për të njëjtin artikull.

`Qty to receive` dhe `Qty awaiting invoice` funksionojnë në të njëjtën mënyrë për çdo furnitor.

Meqë teprica mbahet për çdo klient dhe për çdo furnitor, njëra nuk e anulon tjetrën. Nëse i keni borxh 10 karrige një klienti dhe i keni dorëzuar 4 karrige një tjetri pa faturuar, artikulli tregon `Qty to deliver` 10 dhe `Qty to invoice` 4.

Ajo që duhet mbajtur mend, kur fatura vjen gjithmonë e para:

**Sasia në zotërim = Sasia në stok + Sasia për furnizim − Sasia për dergim**

Versioni i plotë, për rastin kur mallrat lëvizin edhe përpara faturës:

**Sasia në zotërim = Sasia në stok + Sasia për furnizim − Sasia në pritje të faturës − Sasia për dergim + Sasia për tu faturuar**

## Provojeni

Regjistroni dokumente për një artikull dhe vëzhgoni numrat.

Shembulli fillon me katër dokumentet dhe katër sasitë që kanë më shumë rëndësi. Klikoni një faturë blerjeje, një fletëhyrje, një faturë shitjeje dhe një fletëdërgesë, pastaj provojini jashtë radhe: dorëzoni përpara se të faturoni, ose pranoni mallra përpara se t'ju faturojë furnitori. `Qty to invoice` dhe `Qty awaiting invoice` shfaqen në shembull herën e parë që ju nevojiten.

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

### Kur mallrat lëvizin përpara faturës

Tabela më sipër supozon se fatura vjen e para. Kur mallrat lëvizin të parat, ndryshon sasia tjetër e çiftit:

| Dokumenti | Çfarë ndryshon |
|---|---|
| Fletëdërgesë për mallra ende të pafaturuara | `Qty to invoice` +q, dhe `Qty to deliver` nuk ndryshon |
| Faturë shitjeje për mallra tashmë të dorëzuara | `Qty to invoice` −q, dhe `Qty to deliver` nuk ndryshon |
| Fletëhyrje për mallra ende të pafaturuara | `Qty awaiting invoice` +q, dhe `Qty to receive` nuk ndryshon |
| Faturë blerjeje për mallra tashmë të pranuara | `Qty awaiting invoice` −q, dhe `Qty to receive` nuk ndryshon |

Sasia në zotërim dhe sasia në stok ndryshojnë si në tabelën më sipër.

Manager i përputh faturat dhe lëvizjet sipas klientit dhe artikullit, ose sipas furnitorit dhe artikullit, jo dokument për dokument. Fatura e shitjes nuk ka pse ta përmendë fletëdërgesën, dhe asnjëra nuk ka pse të jetë e lidhur me një porosi shitjeje.

Një dokument mund të bëjë pak nga secila. Nëse një klienti i janë faturuar 6 karrige që janë ende te ju dhe ju i dorëzoni 10, `Qty to deliver` bie me 6 dhe `Qty to invoice` rritet me 4.

### Si çlirohen porositë

Një rresht porosie pushon së numëruari si i rezervuar, ose si në porosi, sapo të jetë **ose** faturuar **ose** dorëzuar, cilado që ndodh e para. Që nga ai çast sasia ndiqet për klientin ose furnitorin, jo për porosinë, ose thjesht nuk është më:

| Çfarë ndodhi e para | Ku shkon sasia |
|---|---|
| Faturë shitjeje | `Qty to deliver`, derisa të dorëzoni |
| Fletëdërgesë | `Qty to invoice`, derisa të faturoni |
| Faturë blerjeje | `Qty to receive`, derisa të mbërrijnë mallrat |
| Fletëhyrje | `Qty awaiting invoice`, derisa t'ju faturojë furnitori |

Prandaj cilado prej tyre mjafton për ta mbyllur punën me porosinë. Cilado gjysmë që mbetet ende për t'u bërë, ka një sasi që vazhdon t'jua kujtojë.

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

E njëjta shitje, por me mallrat që dalin të parat. Hapat 1 deri në 4 janë si më sipër.

| Hapi | Dokumenti | Në stok | Për dërgim | Për t'u faturuar | Në zotërim | E rezervuar |
|---|---|--:|--:|--:|--:|--:|
| 4 | Porosi shitjeje për 8 | 20 | 0 | 0 | 20 | 8 |
| 5 | Fletëdërgesë për 8, e lidhur me porosinë | 12 | 0 | 8 | 20 | 0 |
| 6 | Faturë shitjeje për 8 | 12 | 0 | 0 | 12 | 0 |

Pas hapit 5 karriget kanë dalë, porosia nuk rezervon më asgjë dhe ju zotëroni ende 20: tetë karriget te `Qty to invoice` janë tuajat derisa t'i faturoni.

## Shikoni në hollësi

Çdo sasi është një lidhje.

| Klikoni | Për të parë |
|---|---|
| `Qty on hand` | Sasinë në çdo lokacion stoku, pastaj transaksionet |
| `Qty owned` | Çdo transaksion të artikullit, me një total progresiv |
| `Qty to deliver` | Cilët klientë po presin |
| `Qty to invoice` | Cilët klientë kanë mallra që nuk i keni faturuar |
| `Qty to receive` | Cilët furnitorë nuk kanë dorëzuar ende |
| `Qty awaiting invoice` | Cilët furnitorë nuk ju kanë faturuar ende |
| `Qty reserved` | Porositë e shitjeve |
| `Qty on order` | Porositë e furnizimit |

## Riporositja

Shënoni `Reorder point` tek një artikull dhe plotësoni fushën `Qty desired`. Shtoni në listë kolonën `Qty to order`. Renditeni listën sipas saj dhe keni një listë blerjesh që e merr tashmë parasysh mallin që është rrugës dhe mallin e premtuar.

## Pse funksionon kështu

Për tri zgjedhje në mënyrën se si numëron Manager ia vlen t'i dini arsyet.

### Një porosie i mjafton vetëm njëra nga të dyja

Mund të duket se një porosi duhet të mbetet e hapur derisa të jetë edhe faturuar, edhe dorëzuar. Manager e lëshon pas të parës nga të dyja, për këto arsye:

- **Jo të gjithë i përdorin të dy dokumentet.** Nëse shënoni `Also acts as delivery note`, ose nuk i ndiqni fare dorëzimet, një rregull që do të priste të dyja do ta linte çdo porosi të hapur përgjithmonë.
- **Vetëm një dokument duhet të jetë i lidhur me porosinë.** Gjysma e dytë gjendet sipas klientit dhe artikullit, prandaj numërohet edhe nëse askush nuk e ka zgjedhur porosinë në të.
- **Asgjë nuk humbet.** Gjysma që mbetet për t'u bërë nuk harrohet, por zhvendoset: te `Qty to deliver` ose `Qty to invoice` për një shitje, te `Qty to receive` ose `Qty awaiting invoice` për një blerje. Këto shifra mbeten derisa të regjistrohet dokumenti i dytë.

Pra, një porosi i përgjigjet një pyetjeje: a ka në të ndonjë gjë për të cilën askush nuk ka vepruar ende? Çfarë i keni ende borxh një klienti, ose çfarë ju ka ende borxh një klient, është një pyetje për klientin, dhe aty i përgjigjet Manager.

### Faturat dhe dorëzimet përputhen sipas artikullit, jo një për një

Dhjetë karrige të të njëjtit lloj janë të këmbyeshme. Nëse i keni dorëzuar 10 një klienti në tri udhëtime dhe i faturoni një herë në fund të muajit, nuk ka rëndësi se cili rresht fature mbulon cilin udhëtim: 10 të dorëzuara dhe 10 të faturuara nuk lënë asgjë pezull.

Prandaj një faturë shitjeje nuk ka pse t'i përmendë fletëdërgesat e saj, dhe prandaj faturimi i përmbledhur për shumë dorëzime të vogla funksionon pa hapa shtesë.

### Çdo klient dhe çdo furnitor numërohet veçmas

Mallrat që ia keni borxh një klienti nuk mbulohen nga mallrat që i keni dorëzuar dikujt tjetër. Po të mblidheshin të dyja bashkë, 10 karrige që ende ia keni borxh një klienti dhe 10 të dorëzuara pa faturë një tjetri do të dukeshin sikur nuk ka asgjë për të bërë, ndërkohë që ka dy gjëra për të bërë. E njëjta gjë vlen për furnitorët.

## „Sasia në stok“ negative

Manager e lejon `Qty on hand` të bjerë nën zero dhe e shfaq me të kuqe. Kjo do të thotë se, sipas asaj që keni regjistruar, ka dalë më shumë sesa ka hyrë. Shkaqet e zakonshme: një fletëhyrje që nuk është regjistruar, një blerje e regjistruar pas shitjes, ose një faturë blerjeje pa `Also acts as goods receipt`. Shihni [Problemet me stokun](/inventory/troubleshooting/).
