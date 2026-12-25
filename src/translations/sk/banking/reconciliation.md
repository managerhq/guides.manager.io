---
title: "Odsúhlasenie bankového účtu"
description: "Preukážte, že vaše záznamy súhlasia s bankovým výpisom, a nájdite rozdiel, keď nesúhlasia."
sourceHash: "27eb22e19144"
---
Odsúhlasenie znamená kontrolu, či zostatok v Manageri súhlasí so zostatkom na vašom bankovom výpise k tomu istému dátumu. Odhalí chýbajúce transakcie, duplicity, nesprávne sumy a transakcie na nesprávnom účte. Robte ho pri každom účte vždy, keď príde výpis.

## Princíp

Vaše účtovníctvo a záznamy banky opisujú ten istý účet s jedným rozdielom: **časovaním**. Vy zaznamenáte platbu v deň, keď ju zadáte. Banka ju zaznamená v deň, keď ju spracuje.

Manager to rieši dátumom zúčtovania pri každej transakcii (pozrite [Bankové a hotovostné účty](/banking/bank-accounts/)):

- **Zúčtovaný zostatok k určitému dátumu** = všetko, čo banka do toho dátumu spracovala. Toto číslo sa musí rovnať výpisu.
- **Čakajúce** transakcie sú vo vašom účtovníctve, ale na výpise ešte nie.

Precvičte si to na príklade nižšie. Na začiatku je v účtovníctve jedna chyba. Keď ju opravíte, vyskúšajte tlačidlom „+ Pridať“ hore nesprávne napísanú sumu a potom šek, ktorý banka ešte nespracovala.

<div data-widget="reconciliation"></div>

## Odsúhlasenie účtu

Zapnite kartu `Bank Reconciliations` cez `Customize`. Manager takto na obrazovke nazýva odsúhlasenie bankového účtu.

1. Otvorte kartu `Bank Reconciliations` a kliknite na `New Bank Reconciliation`.
2. Zadajte:
   - `Date`: konečný dátum bankového výpisu.
   - `Bank account`: účet.
   - `Statement balance`: záverečný zostatok vytlačený na výpise.
3. Kliknite na `Create`.

Manager porovná zostatok na výpise so súčtom všetkých transakcií na účte, ktoré boli zúčtované k tomuto dátumu alebo skôr.

| `Status` | Význam |
|---|---|
| `Reconciled` | Obe čísla súhlasia. Máte hotovo |
| `Not reconciled` | Líšia sa. Stĺpec `Discrepancy` ukazuje, o koľko |

Jednotlivé riadky sa neodškrtávajú. Ak súčty k dátumu výpisu súhlasia, účet je odsúhlasený.

Kliknutím na `View` pri odsúhlasení zobrazíte výpočet, ktorý si môžete vytlačiť do svojej evidencie:

| Riadok | Význam |
|---|---|
| `Closing balance as per bank statement` | Číslo, ktoré ste zadali |
| `Pending deposit`, `Pending withdrawal` | Jeden riadok za každú transakciu, ktorá k tomu dátumu bola vo vašom účtovníctve, ale banka ju ešte nespracovala |
| `Adjusted closing balance as per bank statement` | Zostatok na výpise po zohľadnení týchto čakajúcich položiek |
| `Closing balance as per balance sheet` | Zostatok účtu vo vašom účtovníctve k tomu dátumu |
| `Discrepancy` | Rozdiel medzi poslednými dvoma. Pri odsúhlasenom účte nula |

## Hľadanie rozdielu

Kliknite na sumu v stĺpci `Discrepancy`. Manager vás kontrolou prevedie:

1. Zobrazí záverečný zostatok, ktorý ste zadali, a ak existuje predchádzajúce odsúhlasenie, aj zostatok z neho. Uistite sa, že ste ich napísali správne.
2. Vypíše transakcie, ktoré stále čakajú. Skontrolujte, či niektorá z nich v skutočnosti nedorazila do banky už do dátumu výpisu. Ak áno, kliknite na `Edit` a zadajte dátum zúčtovania.
3. Vypíše transakcie zúčtované od predchádzajúceho odsúhlasenia, s tlačidlami `New Receipt` a `New Payment` pre riadky, ktoré chýbajú. Čistý pohyb týchto transakcií sa musí rovnať rozdielu medzi oboma záverečnými zostatkami.

Porovnajte zoznam s výpisom.

| Čo nájdete | Oprava |
|---|---|
| Riadok na výpise, ktorý nie je v Manageri | Zadajte chýbajúci príjem alebo platbu. Zvyčajne ide o bankové poplatky a úroky |
| Transakciu v Manageri, ktorá nie je na výpise | Ak ešte nedorazila do banky, upravte ju a v poli `Cleared` nastavte `On a later date` bez dátumu, aby bola čakajúca. Ak nemá existovať, vymažte ju |
| Tú istú transakciu dvakrát | Jednu vymažte |
| Inú sumu | Opravte sumu v Manageri |
| Správnu sumu na nesprávnom účte | Upravte transakciu a vyberte správny bankový účet |
| Dátum zúčtovania po dátume výpisu alebo pred ním, hoci výpis hovorí niečo iné | Opravte dátum zúčtovania |

Užitočné pomôcky:

- **Rozdiel sa rovná sume jednej transakcie:** táto transakcia chýba alebo je zadaná dvakrát.
- **Rozdiel je dvojnásobkom sumy jednej transakcie:** príjem bol zadaný ako platba alebo naopak.
- **Rozdiel je deliteľný 9:** boli zamenené dve číslice, napríklad namiesto 540 ste napísali 450.
- **Zoznam je dlhý:** Manager ponúkne možnosť zadať záverečný zostatok k dátumu uprostred obdobia. Odčítajte zostatok z toho dňa z výpisu a zadajte ho. Polovica, ktorá súhlasí, je tým odsúhlasená a vy kontrolujete už len druhú polovicu. Opakujte to a čoskoro budete prezerať niekoľko dní namiesto celého mesiaca.
- **Rozdiel existuje už od skoršieho výpisu:** najprv odsúhlaste skorší dátum. Postupujte dopredu od posledného dátumu, ktorý bol odsúhlasený.

Keď príčinu odstránite, stav sa sám zmení na `Reconciled`. Odsúhlasenie nemusíte upravovať.

## Šeky a vklady na ceste

Šek vypísaný 28. júna, ktorý banka spracuje 3. júla, je správne na oboch miestach:

- Vo vašom účtovníctve peniaze odišli 28. júna. Výkaz ziskov a strát za jún a súvaha k 30. júnu ich zahŕňajú.
- Na výpise k 30. júnu sa neobjaví. Jeho dátum zúčtovania je 3. júla, takže odsúhlasenie k 30. júnu ho vynechá.

Preto musí mať účet zaškrtnuté `Can have pending transactions`: každá transakcia tak dostane dátum zúčtovania oddelený od svojho vlastného dátumu.

## Ako často

Aspoň raz mesačne, pri každom bankovom účte a každej kreditnej karte. Ak výpisy importujete každý týždeň, porovnanie hodnoty `Cleared balance` so zostatkom v banke zaberie zakaždým pár sekúnd.

## Po odsúhlasení

Karta `Bank and Cash Accounts` zobrazuje dátum v stĺpci `Last Bank Reconciliation`. Keď je celé obdobie odsúhlasené a skontrolované, zvážte nastavenie [dátumu uzamknutia](/accountants/lock-date/).
