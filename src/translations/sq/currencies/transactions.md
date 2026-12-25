---
title: "Transaksionet në valutë të huaj"
description: "Fatura, arkëtime, pagesa dhe transferta ku përfshihet një valutë e huaj, duke përfshirë pagesën e një fature në valutë të huaj nga një llogari bankare në valutën bazë."
sourceHash: "0b6732fe6993"
---
Futja e një transaksioni në valutë të huaj është njësoj si futja e çdo transaksioni tjetër, me një ose dy fusha shtesë. Se cilat fusha shfaqen varet nga valutat e palëve dhe llogarive të përfshira.

## E njëjta valutë në të dyja anët

Një klient në euro paguan në llogarinë tuaj bankare në euro. Një furnitor në euro paguhet prej saj.

Dokumenti është në euro. Në krye shfaqet një fushë `Exchange rate`.

- Lëreni bosh dhe Manager plotëson kursin më të fundit nga tabela juaj `Exchange Rates` në datën e dokumentit ose para saj.
- Ose shkruani kursin real.

Kursi ruhet në dokument dhe mbetet me të. Ndryshimi i mëvonshëm i tabelës nuk i prek dokumentet e ruajtura.

E njëjta gjë vlen për faturat: një faturë shitjeje për një klient në euro është në euro dhe ka një fushë `Exchange rate`.

## Valuta të ndryshme: fusha e vlerës në valutë

Shpesh të dyja anët janë në valuta të ndryshme. Një klient në euro paguan dhe paratë hyjnë në llogarinë tuaj bankare në dollarë si dollarë.

Kur llogaria e një rreshti i përket dikujt, valuta e të cilit ndryshon nga valuta e dokumentit, në atë rresht shfaqet një fushë shtesë, e emërtuar me kodin e valutës tjetër. Le ta quajmë **vlera në valutë**.

Atëherë i futni të dyja vlerat, që është pikërisht informacioni në pasqyrën tuaj bankare dhe në faturë:

| Fusha | Shkruani |
|---|---|
| Vlera e rreshtit | Sa lëvizi në llogarinë bankare, në valutën e llogarisë bankare |
| Vlera në valutë | Sa shlyhet me të, në valutën e klientit ose të furnitorit |

Kursi i këmbimit del nga të dyja vlerat. Nuk ju duhet ta llogaritni kurrë.

Ajo shfaqet në rreshtat për `Accounts receivable`, `Accounts payable`, `Employee clearing account`, llogaritë e veçanta dhe llogaritë bankare.

### Shembull: një faturë në euro e paguar në një llogari në dollarë

Ju i keni faturuar një klienti në euro 1,000 EUR. Banka juaj ju krediton 1,150 USD.

Në arkëtim:

- `Received in`: llogaria bankare në USD.
- Rreshti: `Accounts receivable` → klienti → fatura.
- Vlera: 1,150.00.
- Vlera në valutë (EUR): 1,000.00.

Fatura është paguar plotësisht, në euro. Llogaria juaj bankare është rritur me 1,150 dollarë.

### Shembull: pagesa e një furnitori në euro nga një llogari në dollarë

Fatura e furnitorit është 2,000 EUR. Banka juaj ju debiton 2,240 USD.

Në pagesë:

- `Paid from`: llogaria bankare në USD.
- Rreshti: `Accounts payable` → furnitori → fatura.
- Vlera: 2,240.00.
- Vlera në valutë (EUR): 2,000.00.

### Shembull: një klient në valutën bazë paguan në një llogari në valutë të huaj

Një klient në dollarë paguan 500 USD të faturës së tij në llogarinë tuaj në euro, e cila kreditohet me 455 EUR.

- `Received in`: llogaria bankare në EUR. Vlera: 455.00.
- Vlera në valutë (USD): 500.00.

### Nëse e lini bosh vlerën në valutë

Manager konverton duke përdorur tabelën `Exchange Rates` në datën e dokumentit. Rezultati rrallë do të përputhet saktësisht me faturën, duke lënë në të një gjendje të vogël. Shkruajeni vlerën në valutë sa herë që e dini.

## Transfertat ndërmjet llogarive tuaja

Në një [transfertë ndërmjet llogarive](/banking/transfers/) me valuta të ndryshme, pranë `Received in` shfaqet një fushë e dytë `Amount`. Shkruani sa doli nga njëra llogari dhe sa mbërriti në tjetrën.

| Llogaritë | Ju shkruani |
|---|---|
| Valuta bazë ↔ valutë e huaj | Të dyja vlerat. Kursi del prej tyre |
| Valutë e huaj ↔ një valutë tjetër e huaj | Të dyja vlerat, plus një `Exchange rate` për valutën e llogarisë nga e cila paguhet, që transferta të mund të vlerësohet në valutën bazë |

## Komisionet bankare dhe marzhi i bankës

Kursi i bankës suaj është zakonisht më i pafavorshëm se kursi i tregut dhe ajo mund të ngarkojë edhe një komision. Regjistroni atë që ndodhi realisht: vlerën që hyri ose doli vërtet nga llogaria juaj. Marzhi i bankës përfundon te `Foreign exchange gains (losses)` pa asnjë punë shtesë. Një komision i veçantë që shfaqet në pasqyrë është një pagesë më vete, ose një rresht i dytë në të njëjtën pagesë, në një llogari shpenzimesh bankare.

## Regjistrimet kontabël dhe kërkesat për rimbursim shpenzimesh

Këto të dyja kanë fushën e tyre `Currency`. Zgjidhni një valutë të huaj dhe të gjitha vlerat në dokument janë në të, të konvertuara me kursin e fushës `Exchange rate` të dokumentit.

## Stoku dhe asetet fikse të blera në valutë të huaj

Stoku dhe asetet fikse mbahen gjithmonë në valutën bazë. Një faturë blerjeje në valutë të huaj konvertohet me kursin e vet të këmbimit dhe kjo kundërvlerë në valutën bazë bëhet kostoja e artikullit. Ajo nuk rivlerësohet më vonë. Sigurohuni që kursi i këmbimit në një faturë të tillë të jetë i saktë, sepse ai përcakton koston tuaj.

## Printimi i një fature në valutë të huaj me total në valutën bazë

Në një faturë shitjeje për një klient në valutë të huaj, shënoni `Total amount in base currency` për ta printuar totalin edhe në valutën tuaj. Disa autoritete tatimore e kërkojnë këtë.
