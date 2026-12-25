---
title: "Kostoja e stokut"
description: "Si e nxjerr Manager sa ju kanë kushtuar mallrat që keni shitur. Kostoja mesatare, kostot për njësi dhe Korrigjimi i kostos së stokut që duhet ta ekzekutoni."
sourceHash: "88594c6d35e8"
---
Kur shisni një artikull, Manager duhet të dijë sa ju ka kushtuar ai artikull, që të mund të tregojë fitimin. Nëse të njëjtin artikull e keni blerë me çmime të ndryshme me kalimin e kohës, cili çmim vlen?

## Kostoja mesatare

Manager përdor **mesataren e ponderuar lëvizëse**. Të gjitha njësitë e një artikulli trajtohen si një grumbull i vetëm. Çdo blerje i shton grumbullit sasinë dhe koston e vet. Kostoja e një njësie është kostoja totale e grumbullit e pjesëtuar me sasinë e tij. Çdo shitje nxjerr njësi me atë mesatare.

::: example
Blini 10 copë me 5.00 dhe pastaj 10 copë me 7.00. Keni 20 njësi që kanë kushtuar 120.00, pra mesatarja është 6.00. Shisni 8: kostoja e tyre është 48.00. Ju mbeten 12 njësi me 6.00, me vlerë 72.00.
:::

Provojeni. Blini me çmime të ndryshme, shisni dhe vëzhgoni mesataren.

<div data-widget="average-cost"></div>

Gjëra për t'u vënë re:

- Një blerje me çmim të ri e lëviz mesataren për gjithçka që është në stok.
- Një shitje nuk e lëviz mesataren.
- Çmimi i shitjes nuk ka të bëjë fare me koston.

## Ku e mban Manager koston: kostot për njësi

Manager e ruan koston për njësi të çdo artikulli si një listë me data, te `Settings` → `Inventory Unit Costs`. Çdo regjistrim ka fushat `Date`, `Inventory Item` dhe `Unit cost` në valutën tuaj bazë.

Kur shisni një artikull, e shlyeni ose e përdorni në prodhim, Manager kërkon koston për njësi të artikullit **në datën e transaksionit ose përpara saj** dhe përdor më të fundit. Një regjistrim mbetet në fuqi derisa ta zëvendësojë një tjetër me datë më të vonë.

| Nëse | Atëherë |
|---|---|
| Artikulli ka një kosto për njësi në datën e shitjes ose përpara saj | Kostoja e shitjes = sasia × ajo kosto për njësi |
| Artikulli nuk ka fare kosto për njësi | Kostoja e shitjes = zero. Sasitë lëvizin gjithsesi. Fitimi juaj del më i lartë se i vërteti derisa ta rregulloni |

## Korrigjimi i kostos së stokut

Kostot për njësi **nuk** përditësohen automatikisht sa herë që blini. I përditësoni duke ekzekutuar `Inventory Cost Correction`.

Ai i lexon sipas radhës së datave të gjitha blerjet, shitjet, shlyerjet dhe porositë e prodhimit për çdo artikull, nxjerr mesataren lëvizëse në çdo pikë dhe e krahason rezultatin me kostot për njësi që keni. Pastaj ju tregon çfarë propozon të ndryshojë.

### Ekzekutojeni

1. Shkoni te `Settings` → `Inventory Unit Costs` dhe klikoni `Inventory Cost Correction`. Ose, në skedën `Inventory Items`, klikoni `Recalculate` sipër kolonës `Total cost`.
2. Manager rendit, artikull pas artikulli, kostot për njësi që do të krijonte, përditësonte ose fshinte.
3. Lërini të shënuara ato që i pranoni dhe klikoni `Apply Changes`.

Raportet tuaja ndryshojnë menjëherë: kostoja e mallrave të shitura, fitimi dhe vlera e stokut përdorin të gjitha kostot e reja për njësi.

### Kur ta ekzekutoni

- Përpara se të shihni fitimin e një periudhe: të paktën një herë në muaj.
- Pasi keni regjistruar ose korrigjuar blerje me datë të kaluar.
- Pasi keni regjistruar porosi prodhimi.
- Në fund të vitit, përpara se ta mbyllni periudhën.

### Pse nuk është automatik

Një ndryshim në një blerje mund të ndryshojë koston e çdo shitjeje të mëvonshme të atij artikulli, si dhe të gjithçkaje që është prodhuar prej tij. Po të bëhej kjo në heshtje, sa herë që ruani një dokument, shifrat e së kaluarës do të lëviznin pa paralajmërim. Duke e ekzekutuar vetë, ju vendosni se kur ndryshojnë numrat.

Ai e respekton [datën e mbylljes](/accountants/lock-date/): kostot për njësi në një periudhë të mbyllur nuk preken.

### Kostot për njësi mund t'i caktoni edhe me dorë

`Settings` → `Inventory Unit Costs` → `New Inventory Unit Cost`. E dobishme për kostimin standard, ose për t'i dhënë një artikulli koston e parë ditën që filloni.

## I njëjti shembull me data

| Data | Dokumenti | Sasia | Vlera | Sasia në zotërim | Kostoja totale | Mesatarja |
|---|---|--:|--:|--:|--:|--:|
| 1 mars | Faturë blerjeje, 10 me 5.00 | +10 | +50.00 | 10 | 50.00 | 5.00 |
| 8 mars | Faturë blerjeje, 10 me 7.00 | +10 | +70.00 | 20 | 120.00 | 6.00 |
| 15 mars | Faturë shitjeje, 8 me 12.00 | −8 | −48.00 | 12 | 72.00 | 6.00 |

`Inventory Cost Correction` krijon një kosto për njësi për artikullin: 15 mars, 6.00. Shitja e 15 marsit kontabilizohet atëherë kështu:

| Llogaria kontabël | Debitim | Kreditim |
|---|--:|--:|
| Llogaritë e arkëtueshme | 96.00 | |
| Stoku - Shitjet | | 96.00 |
| Kostoja e mallrave të shitura, KMSH | 48.00 | |
| Stoku në dispozicion | | 48.00 |

Derisa ta ekzekutoni, artikulli nuk ka kosto për njësi dhe dy rreshtat e fundit janë zero.

## Çfarë hyn në kosto

| Dokumenti | Efekti mbi koston |
|---|---|
| Faturë blerjeje, pagesë ose kërkesë për rimbursim shpenzimesh me artikullin | Ia shton llogarisë `Inventory on hand` shumën e rreshtit, të konvertuar në valutën bazë me kursin e këmbimit të dokumentit |
| `Freight-in` në një faturë blerjeje | U shton artikujve të stokut të asaj fature transportin, doganën dhe kosto të ngjashme, të ndara në përpjesëtim me vlerën e çdo rreshti |
| Një rresht blerjeje me artikullin dhe me fushën `Qty` bosh | E shton shumën në vlerën e artikullit pa e ndryshuar sasinë. Shihni [Transport i faturuar nga dikush tjetër](#freight-billed-by-someone-else) |
| Notë debitimi | E heq shumën e kthyer |
| Porosi prodhimi | Kostoja e produktit të gatshëm është kostoja e materialeve të përdorura plus çdo kosto tjetër që shtoni. Shihni [Pakot dhe porositë e prodhimit](/inventory/kits-and-production/) |
| Gjendje fillestare | Sasia në zotërim × kostoja mesatare që shkruani |

Tatimi që mund ta zbritni nuk është pjesë e kostos.

### Shembull për „Shpenzime transporti hyrëse“

Një faturë blerjeje ka dy rreshta: artikulli A për 600 dhe artikulli B për 400. Transporti është 100. Shënoni `Freight-in` dhe shtoni një rresht prej 100.

- Kostoja e artikullit A bëhet 600 + 60 = 660.
- Kostoja e artikullit B bëhet 400 + 40 = 440.

### Transport i faturuar nga dikush tjetër

`Freight-in` funksionon vetëm kur transporti është në të njëjtën faturë blerjeje me mallrat. Shpesh nuk është: një kompani transporti, një agjent doganor ose zyra doganore ju faturon veçmas, ose i paguani në vend.

Shtojuani vetë këto kosto artikujve. Në faturën e blerjes ose në pagesën për transportin:

1. Shtoni një rresht dhe zgjidhni artikullin e stokut të cilit i përket kostoja.
2. Fshini përmbajtjen e fushës `Qty`, që të mbetet bosh.
3. Shkruani koston si shumë dhe thoni te përshkrimi se çfarë është.

Shuma i shtohet vlerës së artikullit te `Inventory on hand`. Sasia nuk ndryshon, prandaj kostoja mesatare e artikullit rritet. Shtoni një rresht për çdo artikull që merr pjesë në këtë kosto.

::: example
Blini 100 njësi me 4.00 nga një furnitor. Një korrier ju faturon 20.00 për t'i dorëzuar. Në faturën e korrierit shtoni një rresht me artikullin, pa sasi dhe me 20.00. Artikulli tani ka 100 njësi që kanë kushtuar 420.00: mesatarisht 4.20.
:::

I njëjti lloj rreshti funksionon edhe në vetë faturën e furnitorit, në vend të `Freight-in`, kur kostoja nuk duhet ndarë në përpjesëtim me vlerën. Një artikull i rëndë dhe i lirë mund të meritojë një pjesë më të madhe të transportit sesa një artikull i lehtë dhe i shtrenjtë. Ndarjen e vendosni ju.

Të dy dokumentet mund të kenë data të ndryshme. Kostoja shtesë llogaritet nga data e dokumentit të transportit. Më pas ekzekutoni `Inventory Cost Correction`.

## Kur njihet kostoja

Kostoja e mallrave të shitura regjistrohet në **datën e faturës** (ose në datën e arkëtimit, për një shitje me para në dorë), jo në datën e dorëzimit. E ardhura dhe kostoja e saj bien në të njëjtën periudhë.

## Edhe gjendja fillestare ka nevojë për një kosto për njësi

Gjendja fillestare cakton sasinë dhe vlerën me të cilat filloni. Ajo nuk krijon kosto për njësi. Pasi të keni regjistruar gjendjet fillestare, ose ekzekutoni `Inventory Cost Correction` sapo të keni disa transaksione, ose shtoni për çdo artikull një kosto për njësi me datën e fillimit, të barabartë me koston mesatare fillestare të tij.

## Fusha „Metoda e vlerësimit“

Çdo artikull ka fushën `Valuation method` me zgjedhjet `First in, first out`, `Weighted average cost` dhe `Manual`. Ajo shënon se cilën metodë përdorni për artikullin dhe mund të shfaqet si kolonë. `Inventory Cost Correction` llogarit një mesatare të ponderuar lëvizëse.

Raporti `Inventory Costing Calculation Worksheet` mund ta vlerësojë stokun tuaj në mbyllje në një datë të caktuar ose sipas metodës „i pari që hyn, i pari që del“, ose sipas mesatares së ponderuar. Ai është një mjet ndihmës llogaritjeje dhe nuk i ndryshon llogaritë tuaja.

## Për kontabilistët

::: accountant
- Sistemi është i vazhdueshëm (inventar i përhershëm). Blerjet kapitalizohen në llogarinë e kontrollit të stokut; kostoja e mallrave të shitura njihet në datën e shitjes me koston për njësi që vlen në atë datë.
- Kostoja për njësi është një seri kohore e të dhënave bazë, jo një shtresë në nivel transaksioni. Ndryshimi ose fshirja e një regjistrimi të kostos për njësi rillogarit koston e çdo daljeje brenda intervalit të tij.
- Korrigjimi e përshkon çdo artikull në rend kronologjik, mban sasinë dhe vlerën progresive, e cakton koston për njësi në çdo ditë me dalje si vlera ÷ sasia dhe i bashkon kostot e njëjta të njëpasnjëshme. Ai përsëritet derisa zinxhirët e porosive të prodhimit të konvergjojnë.
- Daljet që do ta çonin sasinë nën zero kostohen pasi hyrjet e mëvonshme ta kthejnë sasinë në një vlerë jonegative.
- Në çastin e raportimit, për çdo artikull me sasi në zotërim zero ose negative dhe me një vlerë të mbetur, ajo vlerë kalohet te `Negative inventory clearing`. Shihni [Problemet me stokun](/inventory/troubleshooting/).
- `Inventory Value Summary` duhet të përputhet me llogaritë e kontrollit të stokut në bilanc.
:::
