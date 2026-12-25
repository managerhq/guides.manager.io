---
title: "Barazimi bankar"
description: "Vërtetoni që regjistrimet tuaja përputhen me pasqyrën bankare dhe gjeni diferencën kur nuk përputhen."
sourceHash: "27eb22e19144"
---
Barazimi bankar (i quajtur edhe rakordim) do të thotë të kontrolloni që gjendja në Manager përputhet me gjendjen në pasqyrën tuaj bankare në të njëjtën datë. Ai kap transaksionet që mungojnë, dublikatat, vlerat e gabuara dhe transaksionet në llogarinë e gabuar. Bëjeni për çdo llogari, sa herë që vjen një pasqyrë.

## Ideja

Librat tuaj dhe regjistrimet e bankës përshkruajnë të njëjtën llogari, me një ndryshim: **kohën**. Ju e regjistroni një pagesë ditën që e bëni. Banka e regjistron ditën që e përpunon.

Manager e zgjidh këtë me datën e shlyerjes në çdo transaksion (shihni [Llogaritë bankare dhe arkat](/banking/bank-accounts/)):

- **Gjendja e shlyer në një datë** = gjithçka që banka kishte përpunuar deri në atë datë. Ky është numri që duhet të jetë i barabartë me pasqyrën.
- Transaksionet **në pritje** janë në librat tuaj, por ende jo në ndonjë pasqyrë.

Ushtrohuni me shembullin më poshtë. Ai fillon me një gabim në libra. Pasi ta keni ndrequr, përdorni butonin „+ Shto“ në krye për të provuar një vlerë të shkruar gabim dhe pastaj një çek që banka nuk e ka përpunuar ende.

<div data-widget="reconciliation"></div>

## Barazoni një llogari

Aktivizoni skedën `Bank Reconciliations` me `Customize`.

1. Hapni `Bank Reconciliations` dhe klikoni `New Bank Reconciliation`.
2. Shkruani:
   - `Date`: data e mbylljes së pasqyrës bankare.
   - `Bank account`: llogaria.
   - `Statement balance`: gjendja përmbyllëse e shtypur në pasqyrë.
3. Klikoni `Create`.

Manager e krahason gjendjen e pasqyrës me totalin e të gjitha transaksioneve të llogarisë që ishin shlyer në atë datë ose para saj.

| `Status` | Kuptimi |
|---|---|
| `Reconciled` | Të dyja përputhen. Keni mbaruar |
| `Not reconciled` | Ato ndryshojnë. Kolona `Discrepancy` tregon me sa |

Rreshtat nuk shënohen një nga një. Nëse totalet përputhen në datën e pasqyrës, llogaria është e barazuar.

Klikoni `View` te një barazim për të parë llogaritjen, të cilën mund ta printoni për arkivin tuaj:

| Rreshti | Kuptimi |
|---|---|
| `Closing balance as per bank statement` | Shifra që keni shkruar |
| `Pending deposit`, `Pending withdrawal` | Nga një rresht për çdo transaksion që deri në atë datë ishte në librat tuaj, por që banka nuk e kishte përpunuar ende |
| `Adjusted closing balance as per bank statement` | Gjendja e pasqyrës pas këtyre zërave në pritje |
| `Closing balance as per balance sheet` | Gjendja e llogarisë në librat tuaj në atë datë |
| `Discrepancy` | Diferenca midis dy të fundit. Zero kur llogaria është e barazuar |

## Gjeni një mospërputhje

Klikoni vlerën te `Discrepancy`. Manager ju udhëheq nëpër kontroll:

1. Tregon gjendjen përmbyllëse që keni shkruar dhe atë të barazimit para tij, nëse ka. Sigurohuni që i keni shkruar saktë.
2. Liston transaksionet që janë ende në pritje. Kontrolloni nëse ndonjëri prej tyre në të vërtetë kishte mbërritur në bankë deri në datën e pasqyrës. Nëse po, klikoni `Edit` dhe shkruani datën e shlyerjes.
3. Liston transaksionet e shlyera që nga barazimi i mëparshëm, me butonat `New Receipt` dhe `New Payment` për rreshtat që mungojnë. Lëvizja neto e këtyre transaksioneve duhet të jetë e barabartë me diferencën midis dy gjendjeve përmbyllëse.

Krahasoni listën me pasqyrën.

| Çfarë gjeni | Ndreqja |
|---|---|
| Një rresht në pasqyrë që nuk është në Manager | Futni arkëtimin ose pagesën që mungon. Zakonisht fajin e kanë komisionet bankare dhe interesat |
| Një transaksion në Manager që nuk është në pasqyrë | Nëse nuk ka mbërritur ende në bankë, ndryshojeni dhe vendosni `Cleared` në `On a later date` pa datë, që të jetë në pritje. Nëse nuk duhet të ekzistojë, fshijeni |
| I njëjti transaksion dy herë | Fshini njërin |
| Vlerë e ndryshme | Korrigjoni vlerën në Manager |
| Vlerë e saktë, llogari e gabuar | Ndryshoni transaksionin dhe zgjidhni llogarinë e duhur bankare |
| Një datë shlyerjeje pas datës së pasqyrës, ose para saj, kur pasqyra thotë ndryshe | Korrigjoni datën e shlyerjes |

Marifete të dobishme:

- **Mospërputhja është e barabartë me vlerën e një transaksioni:** ai transaksion mungon ose është dyfishuar.
- **Mospërputhja është dyfishi i vlerës së një transaksioni:** një arkëtim është futur si pagesë, ose anasjelltas.
- **Mospërputhja pjesëtohet me 9:** dy shifra kanë ndërruar vend, për shembull 540 është shkruar si 450.
- **Lista është e gjatë:** Manager ju ofron të shkruani një gjendje përmbyllëse për një datë në mes të periudhës. Lexojeni gjendjen e asaj dite në pasqyrën tuaj dhe shkruajeni. Gjysma që përputhet tani është e barazuar dhe ju kontrolloni vetëm gjysmën tjetër. Përsëriteni, dhe shumë shpejt do të keni përpara disa ditë në vend të një muaji.
- **Mospërputhja ekziston që nga një pasqyrë e mëparshme:** barazoni së pari datën e mëparshme. Ecni përpara nga data e fundit që u barazua.

Pasi ta keni ndrequr shkakun, statusi ndryshon vetë në `Reconciled`. Nuk është nevoja ta ndryshoni barazimin.

## Çeqet dhe depozitimet në tranzit

Një çek i lëshuar më 28 qershor, që banka e përpunon më 3 korrik, është i saktë në të dy vendet:

- Në librat tuaj paratë dolën më 28 qershor. Pasqyra e të ardhurave e qershorit dhe bilanci i 30 qershorit e përfshijnë.
- Në pasqyrën bankare të 30 qershorit ai nuk shfaqet. Data e tij e shlyerjes është 3 korriku, prandaj barazimi i 30 qershorit e lë jashtë.

Ja pse në llogari duhet të jetë shënuar `Can have pending transactions`: kjo i jep çdo transaksioni një datë shlyerjeje të ndarë nga data e vet.

## Sa shpesh

Të paktën çdo muaj, për çdo llogari bankare dhe kartë krediti. Nëse i importoni pasqyrat çdo javë, krahasimi i `Cleared balance` me gjendjen e bankës kërkon vetëm disa sekonda çdo herë.

## Pas barazimit

Skeda `Bank and Cash Accounts` tregon datën te `Last Bank Reconciliation`. Kur një periudhë e tërë është barazuar dhe kontrolluar, mendoni të vendosni [datën e mbylljes](/accountants/lock-date/).
