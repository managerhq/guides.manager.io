---
title: "Dočasný účet"
description: "Čo je Dočasný účet, čo naň dostáva sumy a ako ho vyčistiť."
sourceHash: "a7119c5a9774"
---
Účet `Suspense` je miesto, kam Manager dá sumu, keď nevie, kam patrí. Umožňuje vám uložiť rozpracovanú prácu bez toho, aby účtovníctvo prestalo byť vyrovnané.

Zobrazuje sa na karte `Summary` v časti `Equity`, a to len vtedy, keď má zostatok. **V dokončenom účtovníctve riadok Dočasný účet nie je.**

Účet `Suspense` nemôžete vytvoriť, premenovať, presunúť ani vymazať a nie je uvedený v rozvrhu účtov. Všade, kde formulár v prázdnom poli účtu zobrazuje sivým písmom `Suspense`, pôjde suma práve tam, kým niečo nevyberiete.

## Čo dostáva sumy na Dočasný účet

| Príčina | Ako to opraviť |
|---|---|
| Riadok príjmu, platby alebo faktúry nemá vyplnené pole `Account` ani pole `Item` | Otvorte doklad a vyberte účet |
| Importované bankové transakcie, ktoré ešte nie sú zaradené | Zaraďte ich: pozrite si [Import bankových výpisov](/banking/import-bank-statements/) |
| Riadok používa kontrolný účet, ale chýba analytický účet, napríklad `Accounts receivable` bez zákazníka alebo `Fixed assets, at cost` bez majetku | Vyberte zákazníka, dodávateľa, majetok, zamestnanca alebo iný analytický účet |
| Účtovný zápis, ktorého debetné a kreditné sumy sa líšia | Opravte zápis |
| Príjem alebo platba so zaškrtnutou voľbou `Fixed total`, kde súčet riadkov nedáva celkovú sumu | Opravte riadky alebo celkovú sumu |
| Príjem alebo platba bez vybraného bankového účtu | Vyberte účet |
| Mimoskladová položka, ktorá nemá nastavený účet | Nastavte účet pri položke v časti `Settings` → `Non-inventory Items` |
| Položka výplatnej pásky, ktorá nemá nastavený účet | Nastavte účet v časti `Settings` → `Payslip Items` |
| Nárok na výdavok, pri ktorom nie je nič vybrané v poli `Paid by` | Otvorte nárok a vyberte, kto platil |

## Vyčistenie

1. Na karte `Summary` kliknite na zostatok účtu `Suspense`.
2. Manager vypíše každú transakciu, ktorá k nemu prispieva.
3. Každú otvorte tlačidlom `Edit` a doplňte ju.

Keď opravíte poslednú, riadok zmizne.

::: warning Nečistite Dočasný účet účtovným zápisom
Účtovný zápis, ktorý presunie zostatok inam, riadok odstráni, ale každú chybnú transakciu nechá tak, ako bola. Súvaha aj výkaz ziskov a strát sú potom nesprávne a problémy sa hľadajú oveľa ťažšie. Opravte samotné transakcie.
:::

::: tip Veľa naraz
Ak sú na Dočasnom účte desiatky transakcií z rovnakého dôvodu, napríklad stovky importovaných bankových riadkov, neopravujte ich po jednej. Na importované riadky použite [bankové pravidlá](/banking/bank-rules/), na všetko ostatné funkciu `Batch Update`. Pozrite si [Zoznamy a hromadné nástroje](/customize/lists-and-bulk-tools/).
:::

## Mám niekedy účtovať na Dočasný účet zámerne?

Niekedy, nakrátko. Ak prídu peniaze a ešte neviete, za čo sú, je lepšie zaznamenať ich bez účtu než hádať: zostanú na účte `Suspense`, kde na ne nemôžete zabudnúť. Keď to zistíte, vráťte sa k nim a opravte to.

Nepoužívajte ho ako trvalé miesto pre čokoľvek a vyčistite ho skôr, než zostavíte výkazy pre daňové priznanie alebo pre svojho účtovníka.
