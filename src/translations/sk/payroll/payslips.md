---
title: "Výplatné pásky"
description: "Nastavte položky na výplatných páskach, vytvorte výplatnú pásku, vyplaťte zamestnanca a odveďte to, čo ste zrazili. S podrobným príkladom."
sourceHash: "594e5123bd7a"
---
Výplatná páska uvádza, koľko zamestnanec zarobil za výplatné obdobie, čo mu bolo zrazené a koľko dostane. Vo vašom účtovníctve zaznamenáva mzdový náklad a to, čo dlhujete zamestnancovi, daňovému úradu a ďalším.

Výplatná páska nepresúva peniaze. Vyplatenie zamestnanca je samostatný krok.

::: note Manager nepočíta daň
Manager nepozná tabuľky dane z príjmov ani sadzby sociálneho poistenia vo vašej krajine. Odpočty vypočítate sami alebo použijete kalkulačku svojho daňového úradu a zadáte sumy. Pozrite sa do časti `Extensions` v hornej lište: pre niektoré krajiny existuje mzdový doplnok.
:::

## 1. Nastavenie položiek na výplatných páskach

Položky na výplatných páskach sú stavebné kamene: druhy príjmov, odpočtov a príspevkov, ktoré sa na vašich výplatných páskach objavujú. Nastavíte ich raz v časti `Settings` → `Payslip Items`.

| Druh | Čo to je | Príklady | Vyberáte |
|---|---|---|---|
| Príjem | Čo zamestnanec zarobí | Plat, hodinová mzda, nadčasy, prémia, provízia | Nákladový účet, napríklad „Mzdy“ |
| Odpočty | Zrážajú sa zamestnancovi zo mzdy | Zrazená daň z príjmov, príspevok zamestnanca na dôchodok, splátka pôžičky | Zvyčajne účet záväzkov, napríklad „Záväzky z dane zo mzdy“ |
| Príspevky | Platíte ich vy nad rámec mzdy zamestnanca | Príspevok zamestnávateľa na dôchodok, sociálne poistenie platené zamestnávateľom | Nákladový účet a účet záväzkov |

Účty najprv vytvorte vo svojom [rozvrhu účtov](/accountants/chart-of-accounts/). Typické účty:

- Náklady: „Mzdy a platy“, „Príspevky zamestnávateľa na dôchodok“
- Záväzky: „Záväzky z dane zo mzdy“, „Záväzky voči dôchodkovému fondu“

Položka bez účtu posiela svoje sumy na `Suspense`.

Niekoľko vecí, ktoré vám pomôžu pri rozhodovaní o položkách a účtoch:

- **Položky sú to, čo vidí zamestnanec. Účty sú to, čo vidíte vy.** Niekoľko položiek môže mať spoločný jeden účet. „Bežná mzda“, „Náhrada mzdy za dovolenku“ a „Nadčasy“ môžu všetky ísť na účet „Mzdy a platy“, alebo každá na vlastný účet, ak ich chcete mať vo výkaze ziskov a strát oddelene. Overte si, či váš daňový úrad nežiada, aby sa niektoré druhy miezd vykazovali samostatne.
- **Účet odpočtu vyberte podľa toho, kto peniaze dostane.** Daň ide daňovému úradu a odborové príspevky odborom, takže ide o účty záväzkov. Odpočet, ktorý si ponecháva samotná firma, napríklad splátka pôžičky zamestnancovi, ide na účet aktív, na ktorom sa pôžička vedie. Pozrite [Preddavky a pôžičky zamestnancom](/payroll/employees/#advances-and-loans-to-staff).
- **Príspevok je náklad aj dlh zároveň.** Platíte ho nad rámec mzdy zamestnanca, takže je to náklad. Ešte ste ho neodviedli, takže je to aj záväzok. Preto má položka príspevku dva účty. Príspevky zamestnávateľa a zamestnanca na dôchodok môžu mať spoločný jeden účet záväzkov, keďže oba idú do toho istého fondu.
- **Staré položky.** Pri položke, ktorú už nepoužívate, zaškrtnite `Inactive`. Na minulých výplatných páskach zostane.

## 2. Vytvorenie výplatnej pásky

Zapnite kartu `Payslips` cez `Customize`. Kliknite na `New Payslip`.

| Pole | Čo zadať |
|---|---|
| `Date` | Dátum výplaty alebo posledný deň výplatného obdobia |
| `Reference` | Nepovinné |
| `Employee` | Pre koho je určená |
| `Description` | Napríklad „Mzda za marec“ |
| Riadky `Earnings` | `Item`, nepovinný `Description`, `Units` a sadzba (napríklad hodiny × hodinová sadzba; pri plate 1 × suma) |
| Riadky `Deductions` | `Item`, `Amount` |
| Riadky `Contributions` | `Item`, `Amount` |
| `Show totals for the period` | Vytlačí na výplatnej páske súčty od začiatku roka. Zadajte dátum, od ktorého sa súčty počítajú |

Kliknite na `Create`. Výplatná páska zobrazuje `Gross pay`, `Deduction`, `Net pay` a `Contribution`.

- **Brutto plat** = príjmy spolu
- **Čistá mzda** = brutto plat − odpočty. Toľko zamestnanec dostane.
- **Príspevky** čistú mzdu nemenia.

## 3. Podrobný príklad

Maria zarába 3,000 mesačne. Zrazíte jej 450 na dani z príjmov a 150 na dôchodok. Navyše prispievate 240 na jej dôchodok.

| | Suma |
|---|--:|
| Príjem: Plat | 3,000.00 |
| Odpočet: Daň z príjmov | 450.00 |
| Odpočet: Dôchodok (zamestnanec) | 150.00 |
| **Čistá mzda** | **2,400.00** |
| Príspevok: Dôchodok (zamestnávateľ) | 240.00 |

Čo výplatná páska urobí s vašimi účtami:

| Účet | Debet | Kredit |
|---|--:|--:|
| Mzdy a platy | 3,000.00 | |
| Príspevky zamestnávateľa na dôchodok | 240.00 | |
| Záväzky z dane zo mzdy | | 450.00 |
| Záväzky voči dôchodkovému fondu | | 390.00 |
| Účet na vyrovnanie zamestnancov (Maria) | | 2,400.00 |

Váš mzdový náklad za mesiac je 3,240. Dlhujete Marii 2,400, daňovému úradu 450 a dôchodkovému fondu 390.

## 4. Vyplatenie zamestnanca

Platbu môžete začať tromi spôsobmi. Všetky sa končia rovnakým zaúčtovaním.

| Situácia | Postup |
|---|---|
| Jedna výplatná páska pre jedného zamestnanca | Otvorte výplatnú pásku a kliknite na `Copy to` → `New Payment`. Riadok sa vyplní účtom `Employee clearing account`, zamestnancom a čistou mzdou. V poli `Paid from` vyberte bankový účet |
| Všetci naraz, vo výplatný deň | Na karte `Employees` otvorte `Amount to pay` a kliknite na `New Payment`. Platba má jeden riadok pre každého zamestnanca, ktorému dlhujete, s dlžnou sumou. Do poľa `Payee` zadajte napríklad „Mzdy“ |
| Ručne | `Payments` → `New Payment`. `Paid from`: váš bankový účet. Riadok: `Account` `Employee clearing account`, potom zamestnanec. Suma: koľko vyplácate |

Ak zamestnancovi dlhujete za viac ako jednu výplatnú pásku alebo aj za nároky na výdavky, vyplaťte celý jeho zostatok v jednom riadku. Kliknutím na zostatok na karte `Employees` zistíte, z čoho sa skladá.

Zaznamenaním platby sa žiadne peniaze neodošlú. Urobte aj bankové prevody, vypíšte šeky alebo naplňte výplatné obálky.

| Účet | Debet | Kredit |
|---|--:|--:|
| Účet na vyrovnanie zamestnancov (Maria) | 2,400.00 | |
| Hotovosť a ekvivalenty hotovosti | | 2,400.00 |

Zostatok Marie je opäť nulový.

::: warning Vyplatené mzdy nezaznamenávajte ako náklad
Náklad zaznamenala výplatná páska. Ak pôjde aj platba na účet „Mzdy“, váš mzdový náklad sa zdvojnásobí a `Employee clearing account` bude stále rásť. Platby zamestnancom idú na `Employee clearing account`.
:::

## 5. Odvedenie odpočtov

Keď platíte daňovému úradu, zaznamenajte platbu na účet „Záväzky z dane zo mzdy“. Keď platíte dôchodkovému fondu, zaznamenajte platbu na účet „Záväzky voči dôchodkovému fondu“. Tieto účty by sa po každej platbe mali vrátiť na nulu.

## Opakujúce sa výplatné pásky

Pre zamestnancov s pevným platom, ktorých výplatná páska je každý mesiac rovnaká, nastavte opakovanú výplatnú pásku v časti `Settings` → `Recurring Transactions`. Pozrite [Opakujúce sa transakcie](/customize/recurring-transactions/).

## Odosielanie výplatných pások

Na obrazovke zobrazenia výplatnej pásky použite `Print`, `PDF` alebo `Email`. Ak chcete vytlačiť všetky výplatné pásky jednej výplaty naraz, použite `Batch View` na karte `Payslips`.

## Projekty a divízie

Riadky príjmu môžu mať `Project` a `Division`, takže mzdový náklad sa dá priradiť k zákazke alebo oddeleniu.

## Časté otázky

**Zamestnancovi bola vyplatená nesprávna suma.** Upravte výplatnú pásku. Jeho zostatok ukáže rozdiel, ktorý vyrovnáte pri nasledujúcej platbe.

**Náhrada mzdy za dovolenku, nemocenské, príplatky.** Vytvorte položku príjmu pre každý druh, ktorý chcete vidieť samostatne na výplatných páskach a vo výkaze `Payslip Summary`.

**Výhody, ktoré sa zdaňujú, ale nevyplácajú sa v hotovosti.** Pridajte ich ako položku príjmu a rovnakú sumu zrazte položkou odpočtu, aby sa čistá mzda nezmenila a súčty pre daň boli správne.

**Externí spolupracovníci.** Externý spolupracovník, ktorý vám fakturuje, je dodávateľ, nie zamestnanec.
