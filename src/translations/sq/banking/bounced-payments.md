---
title: "Pagesat e kthyera dhe të anuluara"
navTitle: "Pagesat e kthyera"
description: "Çfarë të bëni kur çeku i një klienti kthehet i papaguar ose kur banka merr mbrapsht një depozitim që e kishit regjistruar tashmë."
sourceHash: "15e4fd83a520"
---
Ju keni regjistruar një arkëtim nga një klient. Pastaj çeku kthehet i papaguar, ose banka e anulon depozitimin. Klienti ju ka ende borxh dhe librat tuaj duhet ta tregojnë këtë.

Se cilën nga tri zgjidhjet të përdorni varet nga një pyetje: **a u shfaqën ndonjëherë paratë në pasqyrën tuaj bankare?**

| Çfarë ndodhi në bankë | Çfarë të bëni në Manager |
|---|---|
| Ende asgjë. Çeku do të paraqitet përsëri | Lëreni arkëtimin në pritje |
| Asgjë. Çeku është pa vlerë dhe nuk arriti kurrë në pasqyrën tuaj | Fshijeni arkëtimin |
| Depozitimi u shfaq në pasqyrë dhe pastaj u mor mbrapsht | Regjistrojeni anulimin si pagesë |

## Lëreni në pritje

Përdoreni këtë kur problemi është i përkohshëm dhe banka do ta pranojë çekun përsëri.

Ndryshoni arkëtimin, vendosni `Cleared` në `On a later date` dhe lëreni datën bosh. Arkëtimi tani ka statusin `Pending`. Kur çeku më në fund të kalojë, shkruani datën.

Kjo funksionon vetëm për një llogari bankare ku është shënuar `Can have pending transactions`. Shihni [Llogaritë bankare dhe arkat](/banking/bank-accounts/).

## Fshijeni arkëtimin

Një çek që nuk u pagua kurrë është njësoj sikur të mos kishte fare pagesë. Nëse nuk u shfaq kurrë në pasqyrën tuaj bankare, fshijeni arkëtimin. Fatura kthehet në të papaguar.

::: warning Jo për një shitje me para në dorë
Nëse arkëtimi ishte një shitje me para në dorë, pa faturë shitjeje pas saj, arkëtimi është i vetmi regjistrim i shitjes dhe i çdo malli që ka dalë nga stoku. Fshirja e tij e fshin shitjen. Në vend të kësaj anulojeni, siç përshkruhet më poshtë.
:::

## Regjistroni anulimin

Nëse banka e regjistroi depozitimin dhe pastaj e mori mbrapsht, pasqyra juaj tregon dy rreshta: para që hynë dhe para që dolën. Librat tuaj kanë nevojë për të dy, përndryshe llogaria nuk do të [barazohet](/banking/reconciliation/).

Mbajeni arkëtimin fillestar. Regjistroni një pagesë për paratë që dolën:

| Fusha | Çfarë të shkruani |
|---|---|
| `Date` | Data kur banka e anuloi depozitimin |
| `Paid from` | Llogaria bankare |
| `Payee` | `Customer`, dhe zgjidhni klientin |
| `Account` | `Accounts receivable`, pastaj klienti, pastaj e njëjta faturë së cilës i ishte kaluar arkëtimi |
| Vlera | Vlera e çekut |
| `Description` | Për shembull „Çeku 1234 u kthye i papaguar“ |

| Llogaria kontabël | Debitim | Kreditim |
|---|--:|--:|
| Llogaritë e arkëtueshme (klienti) | 550.00 | |
| Mjetet monetare dhe ekuivalentët e tyre (llogaria bankare) | | 550.00 |

Fatura është përsëri e papaguar dhe shfaqet si e vonuar nëse i ka kaluar afati i pagesës.

Nëse importoni pasqyra bankare, anulimi vjen vetë si pagesë e pakategorizuar. Kategorizojeni në të njëjtën mënyrë.

### Nëse nuk kishte faturë

Për një shitje me para në dorë nuk ka faturë për t'u rihapur dhe ndoshta as kartelë klienti. Krijoni klientin, pastaj regjistroni pagesën te `Accounts receivable` dhe te klienti, pa faturë. Shitja dhe lëvizja e stokut mbeten siç ishin, ndërsa klienti tani jua ka borxh paratë.

Kur të paguajë siç duhet, regjistroni një arkëtim te `Accounts receivable` dhe te klienti. Nëse nuk paguan kurrë, fshijeni gjendjen si borxh të keq: shihni [Regjistrimet kontabël](/accountants/journal-entries/#write-off-a-bad-debt).

## Komisioni i bankës

Komisioni që banka ju ngarkon për çekun e kthyer është një pagesë më vete: `Payee` është banka, llogaria është llogaria juaj e shpenzimeve bankare.

Nëse komisionin ia kaloni klientit, lëshoni për të një faturë shitjeje më vete. Mos ia shtoni anulimit.
