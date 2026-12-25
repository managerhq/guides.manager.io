---
title: "Llogaritë e kapitalit"
description: "Mbani shënim çfarë ka futur secili pronar në biznes, çfarë ka tërhequr dhe çfarë ka fituar."
sourceHash: "7187821dab87"
---
Llogaria e kapitalit regjistron pjesën e një pronari në biznes. Përdoreni për persona fizikë tregtarë, ortakë dhe anëtarë të bizneseve të ngjashme që drejtohen nga vetë pronarët.

::: owner
Biznesi dhe pronari i tij janë të ndarë në libra, edhe nëse ligji i trajton si një. Kur kaloni paratë tuaja në llogarinë bankare të biznesit, biznesi nuk i ka fituar ato: ai jua detyrohet juve. Kur tërhiqni para për vete, biznesi nuk i ka shpenzuar ato: ai ju ka kthyer një pjesë të kapitalit tuaj. Llogaria e kapitalit është vendi ku regjistrohen të dyja.
:::

## Konfigurimi

1. Aktivizoni `Capital Accounts` te `Customize`.
2. Klikoni `New Capital Account` dhe shkruani emrin e pronarit. Shtoni nga një për secilin pronar.

Të gjitha llogaritë e kapitalit mblidhen në rreshtin `Capital Accounts` nën kapitalin në bilanc. Gjendja e secilës është në skedën `Capital Accounts`.

Sa ju duhen varet nga biznesi: një për një person fizik tregtar, një për secilin ortak në një ortakëri, një për secilin përfitues të një trusti, një për secilin anëtar të një fondi.

Rreshtin e bilancit mund ta riemërtoni, për shembull në „Kapitali i pronarit“ për një person fizik tregtar. Ndryshojeni llogarinë te `Settings` → `Chart of Accounts`.

Kur një pronar largohet, llogaria e tij e kapitalit nuk mund të fshihet, sepse ka transaksione që i referohen. Ndryshojeni dhe shënoni `Inactive`.

## Regjistroni transaksionet e pronarit

| Çfarë ka ndodhur | Regjistroni | Rreshti |
|---|---|---|
| Pronari fut para në biznes | Arkëtim | `Capital Accounts` → pronari |
| Pronari tërheq para | Pagesë | `Capital Accounts` → pronari |
| Biznesi paguan një faturë private të pronarit | Pagesë | `Capital Accounts` → pronari |
| Pronari paguan nga xhepi i vet një kosto të biznesit | [Kërkesë për rimbursim shpenzimesh](/purchases/expense-claims/) me pronarin te `Paid by` | Llogaria e shpenzimit |
| Pronari merr stok për vete | [Shlyerje stoku](/inventory/locations-and-write-offs/) | Llogaria: `Capital Accounts` → pronari |
| Një pagesë është pjesërisht private, si një faturë telefoni | Pagesë me dy rreshta | Llogaria e shpenzimit për pjesën e biznesit, `Capital Accounts` → pronari për pjesën tjetër |

Asnjë nga këto nuk është e ardhur ose shpenzim, prandaj asnjë nuk e ndryshon fitimin.

## Nënllogaritë: si të shihni nga se përbëhet gjendja

Gjendja e një llogarie kapitali është një shifër e vetme. Për të parë si përbëhet, përdorni nënllogaritë. Shkoni te `Settings` → `Capital subaccounts` dhe krijoni, për shembull:

- Fondet e kontribuara
- Tërheqjet e Fitimeve
- Shpërndarja e fitimit

Të njëjtat nënllogari vlejnë për çdo llogari kapitali. Kur regjistroni te `Capital Accounts`, zgjidhni atëherë pronarin dhe nënllogarinë.

`Reports` → `Capital Accounts Summary` tregon gjendjen fillestare të secilit pronar, lëvizjet sipas nënllogarive dhe gjendjen përfundimtare.

## Fitimi

Fitimi nuk u shtohet llogarive të kapitalit automatikisht. Ai grumbullohet te `Retained earnings`.

- **Person fizik tregtar:** mund ta lini aty. Kapitali është `Capital Accounts` plus `Retained earnings`, dhe të dyja ju përkasin juve.
- **Ortakëri:** në fund të vitit, ndajeni fitimin mes ortakëve me një regjistrim kontabël. Kjo e ndalon grumbullimin e fitimit te `Retained earnings` vit pas viti dhe tregon sa prej tij i përket tani secilit ortak.

| Llogaria kontabël | Debitim | Kreditim |
|---|--:|--:|
| Fitimi i Mbajtur | 60,000.00 | |
| Llogaritë Kapitale → Ortaku A → Shpërndarja e fitimit | | 36,000.00 |
| Llogaritë Kapitale → Ortaku B → Shpërndarja e fitimit | | 24,000.00 |

Shihni [Fundi i vitit](/accountants/year-end/).

## Paga e pronarit

Në shumë vende një person fizik tregtar ose një ortak nuk mund të jetë punonjës i biznesit të vet, dhe paratë që merr janë tërheqje, jo pagë. Regjistrojini në llogarinë e tij të kapitalit. Drejtori i një shoqërie që është në listëpagesë është [punonjës](/payroll/employees/). Pyesni kontabilistin tuaj cila vlen për ju.

## Shoqëritë tregtare

Kapitali i një shoqërie është zakonisht kapital aksionar dhe fitim i mbajtur, jo llogari kapitali. Krijoni një llogari „Kapitali aksionar“ nën `Equity` në planin e llogarive. Për llogarinë e huas së një drejtori ose aksionari, përdorni një [llogari të veçantë](/assets/special-accounts/) ose një llogari detyrimi.
