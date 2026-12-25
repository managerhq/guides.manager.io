---
title: "Zrážková daň"
description: "Keď si zákazníci musia ponechať časť toho, čo vám dlhujú, a odviesť ju štátu, alebo to isté musíte robiť vy voči dodávateľom."
sourceHash: "342a3184fd9f"
---
V niektorých krajinách musí platiteľ faktúry zraziť určité percento a odviesť ho daňovému úradu v mene dodávateľa. Dodávateľ dostane menej peňazí a k tomu potvrdenie, na základe ktorého si daň uplatní ako zápočet.

Je to niečo iné než daň z obratu, DPH alebo GST, ktoré sa riešia [daňovými kódmi](/tax/tax-codes/). Ak u vás zrážková daň neexistuje, túto stránku preskočte.

Je to tiež niečo iné než daň zrážaná zo mzdy zamestnancov, ktorá je zrážkou na [výplatnej páske](/payroll/payslips/).

Manager rieši oba smery.

| Smer | Kto zráža | Nastavenie |
|---|---|---|
| Pohľadávka | Vaši zákazníci zrážajú z toho, čo vám platia | `Withholding tax receivable` |
| Záväzok | Vy zrážate z toho, čo platíte dodávateľom | `Withholding tax payable` |

## Zapnutie

Prejdite na `Settings` → `Withholding tax` a zaškrtnite jednu alebo obe možnosti. Každá pridá svoj súvahový účet a zaškrtávacie políčko `Withholding tax` na faktúrach.

Zrážková daň sa zaznamenáva len na faktúrach. Príjem ani platba také políčko nemajú, preto predaj so zrážkou treba zadať ako predajnú faktúru, aj keď je zaplatený na mieste.

## Keď zákazníci zrážajú vám

### Na faktúre

Na predajnej faktúre zaškrtnite `Withholding tax` a zadajte percento do poľa `Rate` alebo sumu do poľa `Amount`.

Hodnota v poli `Rate` sa uplatní na celkovú sumu faktúry vrátane prípadnej dane z obratu, DPH alebo GST. Ak je vaše pravidlo iné, napríklad percento zo sumy bez dane alebo rôzne sadzby pre rôzne riadky, vypočítajte sumu sami a zadajte ju do poľa `Amount`.

Celková suma faktúry sa nemení. Zrazená časť sa odpočíta z toho, čo vám zákazník dlhuje, a presunie sa na samostatný zostatok, vedený tiež za každého zákazníka: `Withholding tax receivable`.

::: example
Faktúra na 1,000. Zákazník musí zraziť 10 %.

| Účet | Debet | Kredit |
|---|--:|--:|
| Pohľadávky (zákazník) | 900.00 | |
| Pohľadávka zrážkovej dane (zákazník) | 100.00 | |
| Predaj | | 1,000.00 |

Zákazník vám zaplatí 900 a faktúra je uhradená v plnej výške.
:::

Karta `Customers` má stĺpec `Withholding tax receivable`, ktorý ukazuje, koľko každý zákazník zrazil a ešte nedoložil potvrdením.

[Dobropis](/sales/credit-notes/) má rovnaké zaškrtávacie políčko `Withholding tax`. Použite ho, keď dobropisujete faktúru, z ktorej bola zrazená daň, aby sa znížila aj zrazená suma.

### Keď príde potvrdenie

Zákazník vám dá potvrdenie, ktoré dokazuje, že sumu 100 odviedol daňovému úradu.

Najrýchlejšia cesta vedie cez kartu `Customers`: kliknite na sumu zákazníka v stĺpci `Withholding tax receivable` a potom na `New Receipt`. Zákazník je už vyplnený. Vyplňte polia `Date`, `Amount` a `Description`, kam zadáte napríklad číslo potvrdenia.

Alebo zapnite kartu `Withholding Tax Receipts` pomocou `Customize` a kliknite na `New Withholding Tax Receipt`. Karta uvádza všetky potvrdenia, ktoré ste zaznamenali.

| Účet | Debet | Kredit |
|---|--:|--:|
| Zrážková daň | 100.00 | |
| Pohľadávka zrážkovej dane (zákazník) | | 100.00 |

`Withholding tax` je majetok: daň, ktorá už bola zaplatená vo vašom mene a ktorú si môžete započítať proti vlastnej daňovej povinnosti. Účet sa objaví, keď zaznamenáte svoj prvý doklad za zrážkovú daň.

### Keď zápočet uplatníte v daňovom priznaní

Zápočet sa uplatňuje v daňovom priznaní, nie v Manageri. Uplatnenú sumu potom odúčtujte [účtovným zápisom](/accountants/journal-entries/), ktorý zaúčtuje `Withholding tax` na strane Kredit. Čo zaúčtovať na strane Debet, závisí od toho, čiu daň suma uhradila:

| Ide o | Debet |
|---|---|
| Daň firmy, napríklad daň z príjmov právnických osôb | Účet daňového nákladu alebo daňového záväzku, ktorý sa tým znižuje |
| Osobnú daň z príjmov vlastníka, ako pri živnostníkovi alebo spoločnosti spoločníkov | Kapitálový účet vlastníka, ako osobné výbery |

| Účet | Debet | Kredit |
|---|--:|--:|
| Daň z príjmov | 100.00 | |
| Zrážková daň | | 100.00 |

Váš účtovník vám povie, ktorý prípad sa vás týka.

## Keď zrážate dodávateľom vy

### Na nákupnej faktúre

Nákupnú faktúru zadajte v plnej výške, s obvyklými účtami a daňovými kódmi. Potom zaškrtnite `Withholding tax` a zadajte sadzbu alebo sumu. Zrážka nie je váš náklad: náklad zostáva v plnej výške a znižuje sa len to, čo dlhujete dodávateľovi.

::: example
Faktúra od dodávateľa na 2,000. Musíte zraziť 5 %.

| Účet | Debet | Kredit |
|---|--:|--:|
| Poradenské služby | 2,000.00 | |
| Záväzky (dodávateľ) | | 1,900.00 |
| Splatná zrážková daň (dodávateľ) | | 100.00 |

Dodávateľovi zaplatíte 1,900.
:::

Karta `Suppliers` má stĺpec `Withholding tax payable`.

### Odvedenie dane daňovému úradu

Na karte `Suppliers` kliknite na sumu dodávateľa v stĺpci `Withholding tax payable` a potom na `New Payment`. Platba sa otvorí s riadkom pre účet `Withholding tax payable`, v ktorom je už vyplnený dodávateľ aj dlžná suma. Vyberte bankový účet a uložte.

Začať môžete aj z karty `Payments`: na riadku vyberte účet `Withholding tax payable` a potom dodávateľa.

| Účet | Debet | Kredit |
|---|--:|--:|
| Splatná zrážková daň (dodávateľ) | 100.00 | |
| Hotovosť a ekvivalenty hotovosti | | 100.00 |

Tým sa nemení to, čo dlhujete dodávateľovi. Zvyšných 1,900 mu zaplaťte ako zvyčajne.

Ak musíte dodávateľom vydať potvrdenie alebo ich uviesť v priznaní, obrazovka za každou sumou v stĺpci `Withholding tax payable` uvádza všetky sumy zrazené a odvedené za daného dodávateľa.

## Čo si treba overiť podľa miestnych pravidiel

Sadzby, to, na ktoré platby sa zrážka vzťahuje, či sa percento uplatňuje pred daňou z obratu alebo po nej, aj podoba potvrdení závisia od vašej krajiny. Spýtajte sa svojho účtovníka alebo daňového úradu a zadajte hodnotu do poľa `Amount` namiesto poľa `Rate`, keď výpočet nie je jednoduchým percentom z faktúry.
