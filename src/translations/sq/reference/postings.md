---
title: "Çfarë regjistron çdo transaksion"
description: "Referencë: debitë dhe kreditë që Manager i nxjerr nga secili lloj dokumenti, përfshirë efektet e tatimit, stokut dhe valutës së huaj."
sourceHash: "68c539744401"
---
Manager ruan dokumente dhe nga ato nxjerr librin e madh. Kjo faqe rendit se çfarë regjistron secili dokument. Përdoreni për të parashikuar efektin e një dokumenti, për të shpjeguar një shifër, ose kur shkruani programe që krijojnë dokumente përmes [API-së](/admin/api/).

Konventat:

- **D** është debi, **K** është kredi.
- Regjistrimet mbajnë datën e dokumentit, përveç kur thuhet ndryshe.
- „Llogaria e rreshtit“ është llogaria e zgjedhur në rresht, ose llogaria që nënkuptohet nga artikulli në rresht.
- Llogaritë e kontrollit regjistrohen gjithmonë bashkë me nënllogarinë e tyre: klientin, furnitorin, punonjësin, asetin e kështu me radhë.
- Shumat konvertohen në valutën bazë me kursin e këmbimit të dokumentit.

## Dokumente që nuk regjistrojnë asgjë

Këto regjistrojnë qëllime ose lëvizje fizike. Nuk ndikojnë kurrë në gjendjen e një llogarie.

| Dokumenti | Efekti |
|---|---|
| Ofertë shitjeje, ofertë blerjeje | Asnjë |
| Porosi shitjeje | `Qty reserved` |
| Porosi furnizimi | `Qty on order` |
| Fletëdërgesë | `Qty on hand` ulet. `Qty to deliver` ulet, ose `Qty to invoice` rritet nëse mallrat nuk janë faturuar ende |
| Fletëhyrje | `Qty on hand` rritet. `Qty to receive` ulet, ose `Qty awaiting invoice` rritet nëse mallrat nuk janë faturuar ende |
| Transferim stoku | `Qty on hand` lëviz ndërmjet lokacioneve |

Shihni [Sasitë që ndjek Manager](/inventory/quantities/).

## Banka dhe arka

### Arkëtim

| | Llogaria |
|---|---|
| D | Llogaria bankare ose arka (brenda `Cash & cash equivalents`), për totalin |
| K | Llogaria e rreshtit, për shumën neto të çdo rreshti |
| K | Llogaria e kodit tatimor (zakonisht `Tax payable`), për tatimin e çdo rreshti |

Efekte shtesë:

- Një rresht me artikull stoku është shitje me para në dorë: ai regjistron edhe çiftin e kostos së shitjeve të treguar te „Faturë shitjeje“ dhe ul `Qty on hand` dhe `Qty owned`.
- Një rresht pa llogari regjistrohet te llogaria `Suspense`.
- Me `Fixed total`, çdo diferencë ndërmjet totalit dhe rreshtave regjistrohet te llogaria `Suspense`.

### Pagesë

| | Llogaria |
|---|---|
| D | Llogaria e rreshtit, për shumën neto të çdo rreshti |
| D | Llogaria e kodit tatimor, për tatimin e çdo rreshti |
| K | Llogaria bankare ose arka, për totalin |

Një rresht me artikull stoku debiton `Inventory on hand` dhe rrit `Qty on hand` dhe `Qty owned`.

### Transfertë ndërmjet llogarive

| | Llogaria |
|---|---|
| D | Llogaria bankare ku hyjnë paratë |
| K | Llogaria bankare nga e cila paguhet |

Të dyja llogaritë bankare regjistrohen drejtpërdrejt. Llogaria `Inter Account Transfers` përdoret vetëm kur një transfertë regjistrohet si pagesë dhe arkëtim më vete, secili i kaluar në atë llogari: shihni [Transfertat ndërmjet llogarive](/banking/transfers/).

### Barazim bankar

Nuk regjistron asgjë. Krahason gjendjen e një pasqyre bankare me transaksionet e shlyera.

## Shitjet

### Faturë shitjeje

| | Llogaria |
|---|---|
| D | `Accounts receivable` (klienti, kjo faturë), për totalin |
| K | Llogaria e rreshtit, për shumën neto të çdo rreshti. Për një artikull stoku: `Inventory - sales`, ose llogaria e përshtatur e të ardhurave të artikullit |
| K | Llogaria e kodit tatimor, për tatimin |

Për çdo rresht me artikull stoku, gjithashtu:

| | Llogaria | Shuma |
|---|---|---|
| D | `Inventory - cost`, ose llogaria e përshtatur e shpenzimeve të artikullit | Sasia × kostoja për njësi e artikullit në datën e faturës |
| K | `Inventory on hand` | E njëjta |

Opsionet:

| Opsioni | Regjistrimi |
|---|---|
| `Rounding` | Diferenca nga rrumbullakimi te `Rounding expense` |
| `Withholding tax` | D `Withholding tax receivable` (klienti), K `Accounts receivable`, për shumën e mbajtur |

Sasitë: `Qty owned` ulet. `Qty to deliver` rritet, ose `Qty on hand` ulet nëse është shënuar `Also acts as delivery note`. Nëse mallrat janë dorëzuar përpara faturës, `Qty to invoice` ulet dhe `Qty to deliver` nuk ndryshon.

### Notë kreditimi

E kundërta e një fature shitjeje.

| | Llogaria |
|---|---|
| D | Llogaria e rreshtit, neto |
| D | Llogaria e kodit tatimor, tatimi |
| K | `Accounts receivable` (klienti; fatura e zgjedhur, ose e përputhur automatikisht) |

Për artikujt e stokut: D `Inventory on hand`, K `Inventory - cost`, me koston për njësi në datën e notës së kreditimit.

### Kamatëvonesë

| | Llogaria |
|---|---|
| D | `Accounts receivable` (klienti, fatura) |
| K | `Late payment fees` |

### Kohë e faturueshme

| Kur | D | K |
|---|---|---|
| Regjistrohet | `Billable time` (klienti) | `Billable time - movement` |
| Faturohet, në datën e faturës | `Billable time - movement` | `Billable time` (klienti) |
| | (dhe rreshti i faturës krediton `Billable time - invoiced`) | |
| Fshihet, në datën e fshirjes | `Billable time - movement` | `Billable time` (klienti) |

### Dëftesë e tatimit në burim

| | Llogaria |
|---|---|
| D | `Withholding tax` |
| K | `Withholding tax receivable` (klienti) |

## Blerjet

### Faturë blerjeje

| | Llogaria |
|---|---|
| D | Llogaria e rreshtit, neto. Për një artikull stoku: `Inventory on hand` |
| D | Llogaria e kodit tatimor, tatimi |
| K | `Accounts payable` (furnitori, kjo faturë), për totalin |

Opsionet:

| Opsioni | Regjistrimi |
|---|---|
| `Freight-in` | Shuma e transportit u shtohet rreshtave të stokut në përpjesëtim me vlerën e tyre |
| `Withholding tax` | D `Accounts payable`, K `Withholding tax payable` (furnitori) |

Sasitë: `Qty owned` rritet. `Qty to receive` rritet, ose `Qty on hand` rritet nëse është shënuar `Also acts as goods receipt`. Nëse mallrat janë pranuar përpara faturës, `Qty awaiting invoice` ulet dhe `Qty to receive` nuk ndryshon.

### Notë debitimi

E kundërta e një fature blerjeje: D `Accounts payable`; K llogaria e rreshtit ose `Inventory on hand`; K tatimi.

### Kërkesë për rimbursim shpenzimesh

| | Llogaria |
|---|---|
| D | Llogaria e rreshtit, neto |
| D | Llogaria e kodit tatimor, tatimi |
| K | Varet nga `Paid by`: një punonjës → `Employee clearing account`; një llogari kapitali → `Capital Accounts`; një pagues i kërkesave për rimbursim shpenzimesh → `Expense claims` |

## Pagat

### Listëpagesë

| | Llogaria | Shuma |
|---|---|---|
| D | Llogaria e shpenzimeve e çdo artikulli të të ardhurave | Të ardhurat |
| K | Llogaria e çdo artikulli të zbritjeve | Zbritjet |
| K | `Employee clearing account` (punonjësi) | Paga neto = të ardhurat − zbritjet |
| D | Llogaria e shpenzimeve e çdo artikulli të kontributeve | Kontributet |
| K | Llogaria e detyrimeve e çdo artikulli të kontributeve | Kontributet |

## Asetet

### Regjistrim zhvlerësimi

| | Llogaria |
|---|---|
| D | `Fixed assets - depreciation`, ose llogaria e përshtatur e shpenzimeve të asetit |
| K | `Fixed assets, accumulated depreciation` (aseti) |

### Regjistrim amortizimi

| | Llogaria |
|---|---|
| D | `Intangible assets - amortization` |
| K | `Intangible assets, accumulated amortization` (aseti) |

### Nxjerrja jashtë përdorimit e një aseti fiks ose jomaterial

Nuk është dokument: rrjedh nga shënimi i kutisë së nxjerrjes jashtë përdorimit tek aseti. Në datën e nxjerrjes jashtë përdorimit:

| | Llogaria | Shuma |
|---|---|---|
| D | Zhvlerësimi i akumuluar (aseti) | Zhvlerësimi i akumuluar |
| D | `Fixed assets - loss on disposal`, ose llogaria e zgjedhur | Vlera në libra |
| K | `Fixed assets, at cost` (aseti) | Kostoja |

Të ardhurat nga shitja të regjistruara kundrejt asetit në kosto, me datë jo më të vonë se data e nxjerrjes jashtë përdorimit, e ulin shumën që shkon te humbja nga nxjerrja jashtë përdorimit. Shihni [Asetet fikse](/assets/fixed-assets/).

## Stoku

### Shlyerje stoku

| | Llogaria | Shuma |
|---|---|---|
| D | Llogaria e zgjedhur e shlyerjes (e parazgjedhur: llogaria e shpenzimeve për shlyerjet e stokut) | Sasia × kostoja për njësi në atë datë |
| K | `Inventory on hand` | E njëjta |

### Porosi prodhimi

| | Llogaria | Shuma |
|---|---|---|
| K | `Inventory on hand`, për çdo material | Sasia × kostoja për njësi |
| K | Çdo llogari e shtuar kostosh jo-stok | Shuma e vendosur |
| D | `Inventory on hand`, për artikullin e përfunduar | Totali i sa më sipër |

### Kostoja për njësi

Çdo „kosto për njësi“ më sipër është regjistrimi i artikullit te `Settings` → `Inventory Unit Costs` me datën më të fundit që nuk e kalon datën e transaksionit. Kur nuk ka regjistrim, kostoja është zero. Shihni [Kostoja e stokut](/inventory/costing/).

## Regjistrim kontabël

Pikërisht debitë dhe kreditë e vendosura, plus rreshtat e tatimit aty ku përdoret një kod tatimor. Një diferencë e pabalancuar regjistrohet te llogaria `Suspense`.

## Gjendjet fillestare

Çdo gjendje fillestare regjistrohet në llogarinë e vet dhe anën tjetër e merr nga `Retained earnings`. Gjendjet fillestare vijnë para të gjitha transaksioneve me datë. Shihni [Gjendjet fillestare](/accountants/starting-balances/).

## Tatimi

| Në rresht | Regjistrimi |
|---|---|
| Shumë pa tatim | Neto në llogarinë e rreshtit; tatimi shtohet dhe regjistrohet në llogarinë e kodit tatimor |
| Shumë me tatim të përfshirë | Tatimi = shuma ÷ (100 + norma) × norma, i nxjerrë nga shuma; pjesa tjetër në llogarinë e rreshtit |
| Kod `Reverse charged` | Tatimi regjistrohet dy herë, si debi dhe si kredi, me rezultat neto zero |
| Kod `Pass-through (100%)` | E gjithë shuma e rreshtit në llogarinë e kodit tatimor |
| Kod me disa norma | Çdo përbërës në llogarinë e vet |

## Regjistrime që Manager i shton gjatë raportimit

Këto nuk ruhen dhe nuk lidhen me një dokument. Llogariten sa herë që hapet një raport.

| Regjistrimi | Çfarë bën | Shihni |
|---|---|---|
| Fitimi në kapital | Çdo regjistrim në një llogari të ardhurash ose shpenzimesh llogaritet edhe te `Retained earnings` në bilanc | [Fundi i vitit](/accountants/year-end/) |
| Rivlerësimi i valutës së huaj | Rillogarit çdo gjendje në valutë të huaj me kursin më të fundit që nuk e kalon datën e raportit; diferenca shkon te `Foreign exchange gains (losses)` | [Fitimet dhe humbjet nga kursi i këmbimit](/currencies/gains-and-losses/) |
| Rivlerësimi i investimeve | Rillogarit çdo investim si sasi × çmimi më i fundit i tregut; diferenca shkon te `Investment gains (losses)` | [Investimet](/assets/investments/) |
| Stoku negativ | Zhvendos vlerën e artikujve me sasi në zotërim zero ose negative nga `Inventory on hand` te `Negative inventory clearing` | [Problemet me stokun](/inventory/troubleshooting/) |
| Përputhja automatike e faturave | Arkëtimet, pagesat dhe kreditet që nuk përmendin faturë i zbaton në fatura sipas radhës së afatit të pagesës | [Arkëtimi i pagesave](/sales/getting-paid/) |
| Baza e arkëtimit | Kur një raport përdor `Cash basis`: heq pjesën e papaguar të të ardhurave, shpenzimeve dhe tatimit të çdo fature | [Fitimi nuk është para](/concepts/profit-vs-cash/) |
| Huaja ndërmjet sektorëve | Balancon çdo sektor kur një transaksion përfshin disa sektorë | [Sektorët dhe projektet](/accountants/divisions-and-projects/) |
