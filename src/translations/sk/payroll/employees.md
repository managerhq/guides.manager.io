---
title: "Zamestnanci"
description: "Pridajte ľudí, ktorým vyplácate mzdu, a pochopte zostatok, ktorý Manager vedie pre každého z nich."
sourceHash: "8b2e4ff1237c"
---
Karta `Employees` obsahuje ľudí, ktorým vyplácate mzdu. Pre každého z nich Manager vedie priebežný zostatok: koľko im firma dlhuje alebo koľko oni dlhujú firme.

Zapnite kartu `Employees` cez `Customize`.

## Potrebujete túto kartu?

::: note Kto sa považuje za zamestnanca
Rozhodujú o tom miestne zákony. Niekto, kto dostáva peniaze pravidelne, môže byť napriek tomu spoločník alebo samostatne podnikajúca osoba, ktorých odmena sú [osobné výbery](/assets/capital-accounts/), alebo subdodávateľ, ktorý je [dodávateľom](/purchases/suppliers/). Osobu zadajte ako zamestnanca vtedy, keď to, čo jej platíte, je mzda.
:::

Ak mzdy počíta a záznamy o každej osobe vedie mzdová služba alebo váš účtovník, karty `Employees` a `Payslips` možno vôbec nepotrebujete. Každú výplatu namiesto toho zaznamenajte ako niekoľko súhrnných súm podľa údajov, ktoré vám služba poskytne: vyplatené mzdy a odvedená daň a ďalšie sumy. Je to jednoduchšia voľba tam, kde sú mzdové predpisy zložité alebo sa často menia.

Karty používajte vtedy, keď chcete, aby Manager vytváral výplatné pásky a viedol zostatok pre každú osobu.

## Pridanie zamestnanca

Otvorte kartu `Employees`, kliknite na `New Employee`, vyplňte formulár a kliknite na `Create`.

| Pole | Na čo slúži |
|---|---|
| `Name` | Tlačí sa na výplatných páskach |
| `Code` | Nepovinné: číslo zamestnanca |
| `Address` | Tlačí sa na výplatných páskach |
| `Email` | Používa sa, keď posielate výplatné pásky e-mailom |
| `Currency` | Ak je zamestnanec platený v cudzej mene |
| `Division` | Ak používate divízie |
| `Control account` | Ak ste pre zamestnancov vytvorili vlastné kontrolné účty |
| `Inactive` | Skryje niekoho, kto odišiel. Jeho história zostane. Ak sa vráti, zaškrtnutie zrušte |

Ak ste v deň, keď ste začali používať Manager, dlhovali zamestnancovi mzdu alebo on dlhoval peniaze vám, zadajte to v časti `Settings` → `Starting Balances` → `Employees`. Pozrite [Počiatočné zostatky](/accountants/starting-balances/).

## Zostatok zamestnanca

Zostatok každého zamestnanca sa vedie na účte s názvom `Employee clearing account`, ktorý sa vo vašej súvahe zobrazuje medzi záväzkami.

| Čo sa stane | Vplyv na zostatok |
|---|---|
| Vystavíte výplatnú pásku | Zvýši sa o čistú mzdu: dlhujete zamestnancovi |
| Vyplatíte mu mzdu | Zníži sa |
| Nárokuje si výdavky, ktoré zaplatil | Zvýši sa |
| Dáte mu preddavok | Zníži sa, prípadne pod nulu: zamestnanec dlhuje vám |

Zoznam zobrazuje zostatok a stav:

| `Status` | Význam |
|---|---|
| `Paid` | Zostatok je nulový |
| `Unpaid` | Dlhujete zamestnancovi |
| `Paid in advance` | Zamestnanec dlhuje vám alebo dostal zaplatené skôr, ako bola vystavená výplatná páska |

Kliknutím na zostatok zobrazíte výplatné pásky a platby, z ktorých sa skladá.

Tlačidlo `Amount to pay` vypíše všetkých zamestnancov, ktorým dlhujete peniaze, čo sa hodí vo výplatný deň.

## Obvyklý postup

1. **Vytvorte výplatnú pásku** pre každého zamestnanca za výplatné obdobie. Zaznamená sa ňou mzdový náklad a to, čo dlhujete. Pozrite [Výplatné pásky](/payroll/payslips/).
2. **Vyplaťte** každého zamestnanca. Zaznamenajte platbu, v ktorej riadku je `Employee clearing account` a zamestnanec.
3. **Odveďte daňovému úradu** a dôchodkovým fondom sumy, ktoré ste zrazili.

## Preddavky a pôžičky zamestnancom

Ak chcete dať preddavok, zaznamenajte platbu na `Employee clearing account` → zamestnanec. Jeho stav sa zmení na `Paid in advance`. Nasledujúca výplatná páska ho zníži.

Pri dlhšej pôžičke splácanej mnoho mesiacov môžete dať prednosť samostatnému vlastnému kontrolnému účtu pre zamestnancov, nazvanému napríklad „Pôžičky zamestnancom“, aby sa pôžičky nemiešali s dlžnými mzdami. Pozrite [Kontrolné účty](/accountants/control-accounts/).

Iný spôsob je viesť pôžičku mimo zostatku zamestnanca a splátky mu strhávať zo mzdy:

1. V rozvrhu účtov vytvorte účet aktív, napríklad „Pôžičky zamestnancom“.
2. Keď pôžičku odovzdáte, zaznamenajte platbu na tento účet.
3. Vytvorte [položku na výplatnej páske](/payroll/payslips/) typu odpočet, napríklad „Splátka pôžičky“, s účtom „Pôžičky zamestnancom“.
4. Odpočet pridávajte na každú výplatnú pásku, kým pôžička nie je splatená.

Každá výplatná páska potom zníži pôžičku aj čistú mzdu zamestnanca o rovnakú sumu. Obyčajný účet vedie jeden súčet za všetkých zamestnancov, takže sa to hodí pre firmu, ktorá sleduje len niekoľko pôžičiek.

## Výkazy

| Výkaz | Čo zobrazuje |
|---|---|
| `Employee Summary` | Súčty výplatných pások pre každého zamestnanca za obdobie |
| `Employee Statements (Transactions)` | Každú výplatnú pásku a platbu zamestnanca |
| `Payslip Summary` | Súčty každej položky na výplatnej páske za obdobie |
| `Payslip Totals per Item and Employee` | To isté rozčlenené podľa zamestnancov |
