---
title: "Llogaritë bankare dhe arkat"
description: "Shtoni llogaritë tuaja bankare, arkat dhe kartat e kreditit dhe kuptoni gjendjet që Manager tregon për secilën."
sourceHash: "cf1b30d7cb99"
---
Një llogari bankare ose arkë në Manager është çdo vend ku biznesi mban para: një llogari rrjedhëse, një llogari kursimi, arka e dyqanit, arka e vogël, një shërbim pagesash si PayPal ose një kartë krediti. Manager i trajton të gjitha në të njëjtën mënyrë.

Aktivizoni skedën `Bank and Cash Accounts` me `Customize`, nëse nuk e keni bërë ende.

## Shtoni një llogari

1. Hapni `Bank and Cash Accounts` dhe klikoni `New Bank or Cash Account`.
2. Plotësoni formularin dhe klikoni `Create`.

| Fusha | Çfarë të shkruani |
|---|---|
| `Name` | Si e quani llogarinë, për shembull „Llogaria e biznesit në ANZ“ ose „Arka e dyqanit“ |
| `Code` | Kod i shkurtër, jo i detyrueshëm |
| `Currency` | Shfaqet vetëm nëse keni valuta të huaja. Lëreni bosh për valutën tuaj bazë |
| `Division` | Shfaqet vetëm nëse përdorni sektorë |
| `Control account` | Shfaqet vetëm nëse keni krijuar llogari kontrolli të përshtatura për llogaritë bankare. Përdoreni për ta paraqitur një kartë krediti si detyrim: shihni [Llogaritë e kontrollit](/accountants/control-accounts/) |
| `International Bank Account Number (IBAN)` | Shënojeni për të regjistruar IBAN-in |
| `Can have pending transactions` | Shënojeni për llogaritë ku një pagesë mund të regjistrohet para se ta përpunojë banka. Shpjegohet më poshtë |
| `Credit limit` | Shënojeni për të regjistruar limitin e mbitërheqjes ose të kartës |
| `Inactive` | E fsheh nga listat një llogari të mbyllur |

Një llogari e re ka gjendje zero. Për të futur paratë që ndodhen tashmë në të, shkoni te `Settings` → `Starting Balances` → `Bank and Cash Accounts`. Shihni [Gjendjet fillestare](/accountants/starting-balances/).

::: note Shtoni vetëm llogari që i përkasin biznesit
Mos shtoni një llogari bankare personale ose një kartë personale që përdoret për biznesin vetëm herë pas here. Atë që është blerë me të regjistrojeni si [kërkesë për rimbursim shpenzimesh](/purchases/expense-claims/).
:::

Kur shtoni llogarinë e parë, në planin tuaj të llogarive krijohen dy llogari: `Cash & cash equivalents`, e cila mbledh në bilanc të gjitha llogaritë tuaja bankare dhe arkat, dhe `Inter Account Transfers`, e shpjeguar te [Transfertat ndërmjet llogarive](/banking/transfers/).

## Paratë që hyjnë, paratë që dalin

Lëvizjet në një llogari bankare ose arkë regjistrohen në tri skeda:

| Skeda | Çfarë regjistron |
|---|---|
| `Receipts` | Paratë e arkëtuara |
| `Payments` | Paratë e paguara |
| `Inter Account Transfers` | Paratë e kaluara nga njëra llogari juaja në tjetrën |

Shihni [Arkëtimet dhe pagesat](/banking/receipts-and-payments/).

## Kolonat

| Kolona | Kuptimi |
|---|---|
| `Uncategorized Receipts`, `Uncategorized Payments` | Transaksione të importuara që ende nuk kanë llogari kontabël. Klikoni numrin për t'u marrë me to |
| `Cleared balance` | Totali i transaksioneve që banka i ka përpunuar. Duhet të përputhet me pasqyrën tuaj bankare |
| `Pending deposits` | Para që i keni regjistruar si të arkëtuara, por që banka nuk i ka përpunuar ende |
| `Pending withdrawals` | Pagesa që i keni regjistruar, por që banka nuk i ka përpunuar ende |
| `Actual balance` | `Cleared balance` + `Pending deposits` − `Pending withdrawals`. Sa do të ketë llogaria pasi të kalojë gjithçka. Kjo është gjendja në librat tuaj |
| `Last Bank Reconciliation` | Data e barazimit më të fundit për llogarinë |

Përdorni `Edit columns` për të zgjedhur se cilat shfaqen.

## Në pritje dhe të shlyera

Disa transaksione kërkojnë kohë. Ju lëshoni një çek më 28 dhe furnitori e depoziton në bankë më 4. Ju pranoni pagesa me kartë të premten dhe paratë mbërrijnë në llogarinë tuaj të hënën.

Nëse në llogari është shënuar `Can have pending transactions`, çdo arkëtim, pagesë dhe transfertë e saj ka një fushë `Cleared`:

| Zgjedhja | Kuptimi |
|---|---|
| `On the same date` | Banka e përpunoi në datën e transaksionit |
| `On a later date` | Shkruani datën kur u shfaq në pasqyrën bankare. Lëreni datën bosh për sa kohë jeni ende në pritje: transaksioni atëherë ka statusin `Pending` (transaksion në pritje; nuk ka lidhje me llogarinë „Në pritje“, që në ekran ka të njëjtin emër) |

Në librat tuaj transaksioni llogaritet nga data e vet. Për përputhjen me pasqyrën bankare ai llogaritet nga data e shlyerjes. Pikërisht ky ndryshim e bën të mundur [barazimin bankar](/banking/reconciliation/).

Për arkën, lëreni `Can have pending transactions` të pashënuar. Paraja në dorë nuk është kurrë në pritje. Mund ta lini të pashënuar edhe për një llogari bankare që e mbushni vetëm duke importuar pasqyra: transaksionet e importuara shlyhen gjithmonë në datën e tyre.

### Kur shlyhet një transaksion në pritje

Në skedën `Bank and Cash Accounts`, klikoni shifrën nën `Pending deposits` ose `Pending withdrawals` për llogarinë. Manager liston transaksionet që janë ende në pritje. Klikoni `Edit` tek ai që ka mbërritur në bankë dhe shkruani datën nga pasqyra.

## Arkat

Krijoni një arkë për çdo vend ku mbani para në dorë: „Arka e dyqanit“, „Arka e vogël“. Shitjet me para në dorë regjistrojini si arkëtime në arkë, ndërsa depozitimin e xhiros në bankë si transfertë ndërmjet llogarive nga arka në llogarinë bankare.

Numërojini rregullisht paratë dhe krahasojini me gjendjen në Manager. Nëse ndryshojnë, regjistroni një pagesë (mungesë në arkë) ose një arkëtim (tepricë në arkë) në një llogari si „Mungesa dhe teprica në arkë“.

## Kartat e kreditit

Një kartë krediti që i përket biznesit është një llogari bankare me gjendje negative. Blerjet janë pagesa nga karta, prandaj gjendja ulet. Kthimet e parave dhe pagesa e faturës së kartës e ngrenë përsëri.

1. Shtojeni kartën si llogari bankare. Shënoni `Credit limit` për të regjistruar limitin e kartës.
2. Regjistroni çdo blerje si pagesë nga karta.
3. Regjistroni pagesën e faturës së kartës si transfertë ndërmjet llogarive nga llogaria juaj bankare te karta.

Nëse kishit tashmë borxh në kartë kur filluat të përdorni Manager, futeni gjendjen e saj fillestare si vlerë negative.

Kartën mund ta paraqitni në bilanc në dy mënyra. Të dyja janë të sakta.

| Ku shfaqet karta | Si | E përshtatshme për |
|---|---|---|
| Brenda `Cash & cash equivalents`, duke e ulur atë | Mos bëni asgjë. Kjo është mënyra e paracaktuar | Të shihni me një shikim sa para ju mbeten pasi të paguhet karta |
| Si detyrim | Krijoni te detyrimet një llogari kontrolli të përshtatur për llogaritë bankare, të quajtur për shembull „Kartat e kreditit“, dhe zgjidheni te `Control account` në kartë. Shihni [Llogaritë e kontrollit](/accountants/control-accounts/) | Të shihni veçmas çfarë keni dhe çfarë keni borxh. Më mirë nëse nuk e shlyeni kartën çdo muaj |

Në skedën `Bank and Cash Accounts` gjendja e kartës është negative në të dyja rastet. Te detyrimet në skedën `Summary` e njëjta gjendje shfaqet si vlerë pozitive që keni borxh.

## Importoni pasqyrat në vend që t'i shkruani

Nëse banka juaj ju lejon të shkarkoni pasqyra, mund t'i importoni dhe t'i kategorizoni rreshtat, në vend që ta futni me dorë çdo arkëtim dhe pagesë. Shihni [Importimi i pasqyrave bankare](/banking/import-bank-statements/).
