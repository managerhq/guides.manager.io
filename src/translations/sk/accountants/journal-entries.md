---
title: "Účtovné zápisy"
description: "Kedy použiť účtovný zápis a kedy nie, ako vyplniť formulár a bežné opravné zápisy so vzorovými príkladmi."
sourceHash: "f523927e0799"
---
Účtovný zápis je jediné miesto v Manageri, kde debetné a kreditné sumy zadávate sami. Slúži na úpravy, ktoré nepokrýva žiadny iný doklad.

## Kedy ho použiť a kedy nie

Vždy, keď existuje karta určená na daný účel, použite ju. Poskytuje číslovanie, stavy, výpisy a výkazy, ktoré účtovný zápis neponúka.

| Účtovný zápis nepoužívajte na | Použite namiesto neho |
|---|---|
| Prijaté alebo zaplatené peniaze | `Receipts`, `Payments` |
| Presun peňazí medzi vašimi účtami | `Inter Account Transfers` |
| Predaje a nákupy na faktúru | `Sales Invoices`, `Purchase Invoices` |
| Mzdy | `Payslips` |
| Odpisy | `Depreciation Entries` |
| Straty na zásobách | `Inventory Write-offs` |
| Počiatočné zostatky | `Settings` → `Starting Balances` |

Účtovný zápis použite na:

- Výdavky budúcich období a náklady budúcich období na konci obdobia
- Opravu sumy, ktorá bola zaúčtovaná na nesprávny účet, keď nemôžete upraviť pôvodný doklad
- Rozdelenie zisku na kapitálové účty spoločníkov
- Schválenie dividendy
- Zaúčtovanie úroku pripísaného k úveru
- Odpis nedobytnej pohľadávky
- Preúčtovanie medzi súvahovými účtami

## Vyplnenie formulára

Otvorte kartu `Journal Entries` a kliknite na `New Journal Entry`.

| Pole | Čo zadať |
|---|---|
| `Date` | Dátum, ku ktorému sa úprava vzťahuje |
| `Reference` | Číslo. Ak zaškrtnete `Automatic reference`, Manager bude zápisy číslovať za vás |
| `Narration` | Prečo sa zápis robí. Píšte ho pre človeka, ktorý ho bude čítať o dva roky |
| `Currency` | Len ak je zápis v cudzej mene |

Každý riadok obsahuje:

| Stĺpec | Čo zadať |
|---|---|
| `Account` | Účet. Kontrolné účty si vyžiadajú zákazníka, dodávateľa, zamestnanca, majetok a podobne |
| `Description` | Nepovinný podrobnejší údaj k riadku |
| `Debit` alebo `Credit` | Suma, len na jednej strane |
| `Tax Code` | Len ak sa má riadok objaviť v daňových výkazoch. Pozrite si [Riadky s daňovým kódom](#lines-with-a-tax-code) |
| `Project`, `Division` | Ak ich používate a účet ich umožňuje |

Ďalšie riadky pridáte kliknutím na `Add line`. Zápis potrebuje aspoň dva.

**Debetné sumy sa musia rovnať kreditným.** Počas práce Manager zobrazuje rozdiel ako údaj `Out of balance`. V zozname ukazuje stĺpec `Status` hodnotu `Balanced` alebo `Unbalanced`. Každý rozdiel v nevyváženom zápise sa zaúčtuje na účet `Suspense`, aby účtovníctvo ako celok zostalo vyrovnané.

Možnosti pod riadkami:

- `Column` → `Item`, `Description`, `Qty`: ďalšie stĺpce pre zápisy, ktoré hýbu skladovými položkami, napríklad [zaevidovanie nájdených zásob](/inventory/locations-and-write-offs/#stock-you-find-writing-on).
- `For tax purposes, this is`: či sa riadky s daňovým kódom počítajú v daňových výkazoch ako predaje alebo ako nákupy.
- `Cash transaction for cash flow statement purposes`: zaškrtnite, ak zápis predstavuje pohyb peňazí.

### Riadky s daňovým kódom

V účtovnom zápise je suma s daňovým kódom vždy suma **vrátane** dane. Manager ju rozdelí: čistá časť ide na účet uvedený na riadku a daňová časť na daňový účet, na tej istej strane. Riadky bez daňového kódu sa zaúčtujú v plnej výške.

Keď má ktorýkoľvek riadok daňový kód, objaví sa voľba `For tax purposes, this is`. Vyberte `sale or sale adjustment` alebo `purchase or purchase adjustment`, aby sa daň dostala na správnu stranu vašich daňových výkazov.

::: example Presun zdaneného nákladu do dlhodobého majetku
Nosič na nové nákladné auto stál 100.00 vrátane 10 % dane a bol zaznamenaný ako náklad na motorové vozidlá s uplatnenou daňou. Váš účtovník rozhodne, že celých 100.00 vrátane dane patrí do obstarávacej ceny nákladného auta a daň si nemožno uplatniť.

| Účet | Daňový kód | Debet | Kredit |
|---|---|--:|--:|
| Dlhodobý majetok, nadobúdacia cena → nákladné auto | | 100.00 | |
| Náklady na motorové vozidlá | 10% | | 100.00 |

`For tax purposes, this is` → `purchase or purchase adjustment`. Obstarávacia cena nákladného auta sa zvýši o 100.00. Náklad klesne o 90.91, čo je suma, ktorá naň bola pôvodne zaúčtovaná, a uplatnená daň 9.09 sa stornuje.
:::

## Vzorové príklady

Sumy sú príklady. Názvy účtov okrem vstavaných účtov Managera sú účty, ktoré by ste si vytvorili sami.

### Časové rozlíšenie nákladu

Elektrina spotrebovaná v decembri, 400, bude vyfakturovaná v januári.

| Účet | Debet | Kredit |
|---|--:|--:|
| Elektrina | 400.00 | |
| Výdavky budúcich období | | 400.00 |

S dátumom 31. decembra. Keď v januári príde faktúra, zadajte nákupnú faktúru oproti účtu „Výdavky budúcich období“ namiesto účtu `Electricity`.

### Zaúčtovanie nákladov budúcich období

Dňa 1. októbra ste zaplatili 1,200 za ročné poistenie a platbu ste zaznamenali oproti účtu „Náklady budúcich období“. K 31. decembru sú spotrebované tri mesiace.

| Účet | Debet | Kredit |
|---|--:|--:|
| Poistenie | 300.00 | |
| Náklady budúcich období | | 300.00 |

### Odpis nedobytnej pohľadávky

Zákazník nikdy nezaplatí faktúru 1042 na 950.

| Účet | Debet | Kredit |
|---|--:|--:|
| Nedobytné pohľadávky | 950.00 | |
| Pohľadávky → zákazník → faktúra 1042 | | 950.00 |

Faktúra sa potom zobrazuje ako zaplatená. Príjem zostáva tam, kde bol pôvodne zaznamenaný, takže vaše údaje o predaji predaj stále ukazujú a náklad na účte „Nedobytné pohľadávky“ ho vyruší.

Odpis je určený pre peniaze, ktoré nemôžete vymôcť. Vrátený tovar, zľavy z ceny a vrátenie peňazí pri reklamáciách sú [dobropisy](/sales/credit-notes/), nie nedobytné pohľadávky.

**Ak faktúra obsahovala daň**, zápis závisí od vašich daňových predpisov. Opýtajte sa svojho účtovníka, čo platí pre vás. Vezmime faktúru na 350.00 plus 10 % daň, spolu 385.00.

*Daň treba zaplatiť, aj keď ste nikdy nedostali zaplatené.* Odpíšte celých 385.00 bez daňového kódu. Daň 35.00 sa stane súčasťou vašej straty.

| Účet | Debet | Kredit |
|---|--:|--:|
| Nedobytné pohľadávky | 385.00 | |
| Pohľadávky → zákazník → faktúra | | 385.00 |

*Daň možno žiadať späť.* Zadajte rovnaké sumy, na riadok „Nedobytné pohľadávky“ dajte daňový kód faktúry a voľbu `For tax purposes, this is` nastavte na `sale or sale adjustment`. Manager zaúčtuje 350.00 na účet „Nedobytné pohľadávky“ a 35.00 odpočíta z účtu `Tax payable`.

| Účet | Daňový kód | Debet | Kredit |
|---|---|--:|--:|
| Nedobytné pohľadávky | 10% | 385.00 | |
| Pohľadávky → zákazník → faktúra | | | 385.00 |

**Ak zákazník napokon zaplatí**, odpis nemažte. V deň, keď sa o tom dozviete, urobte opačný zápis: debet `Accounts receivable` pre daného zákazníka a faktúru, kredit účet „Nedobytné pohľadávky“, s rovnakým daňovým kódom, ak ste ho použili. Faktúra je opäť nezaplatená a príjem oproti nej zaznamenáte zvyčajným spôsobom.

### Započítanie toho, čo vám dlhuje zákazník, s tým, čo dlhujete vy jemu

Jedna firma je vaším zákazníkom aj dodávateľom. Dlhuje vám 1,000 z predajnej faktúry a vy jej dlhujete 200 z nákupnej faktúry. Dohodnete sa, že jedno započítate oproti druhému.

| Účet | Debet | Kredit |
|---|--:|--:|
| Záväzky → dodávateľ → nákupná faktúra | 200.00 | |
| Pohľadávky → zákazník → predajná faktúra | | 200.00 |

Sumou je menší z oboch zostatkov. Nákupná faktúra sa zobrazuje ako zaplatená a z predajnej faktúry zostáva vybrať 800.

Ak ide o viacero faktúr, nechajte na oboch riadkoch v poli `Invoice` hodnotu `Automatic`. Manager použije sumu najprv na faktúry s najskoršími dátumami splatnosti.

Účtovný zápis je interný záznam, pri ktorom sa druhej strane nič neposiela, preto si započítanie s ňou dohodnite písomne. Ak si radšej vymeníte doklady, vystavte jej ako zákazníkovi [dobropis](/sales/credit-notes/) a zadajte pre ňu ako dodávateľa [ťarchopis](/purchases/debit-notes/), každý na započítavanú sumu.

### Pripísanie úroku k úveru

Banka pripísala k zostatku vášho úveru úrok 85.

| Účet | Debet | Kredit |
|---|--:|--:|
| Nákladové úroky | 85.00 | |
| Bankový úver | | 85.00 |

### Rozdelenie zisku medzi spoločníkov

Zisk 60,000 za rok sa delí rovným dielom medzi dvoch spoločníkov.

| Účet | Debet | Kredit |
|---|--:|--:|
| Zadržané zisky | 60,000.00 | |
| Kapitálové účty → Spoločník A → Podiel na zisku | | 30,000.00 |
| Kapitálové účty → Spoločník B → Podiel na zisku | | 30,000.00 |

Pozrite si [Kapitálové účty](/assets/capital-accounts/).

### Schválenie dividendy

| Účet | Debet | Kredit |
|---|--:|--:|
| Zadržané zisky | 10,000.00 | |
| Záväzky z dividend | | 10,000.00 |

Jej neskoršie vyplatenie je platba oproti účtu „Záväzky z dividend“.

## Opakujúce sa účtovné zápisy

Pre zápis, ktorý robíte každý mesiac, napríklad rozpúšťanie nákladov budúcich období, nastavte opakujúci sa účtovný zápis v časti `Settings` → `Recurring Transactions`. Pozrite si [Opakujúce sa transakcie](/customize/recurring-transactions/).

## Stornovanie zápisu

Manager nemá tlačidlo „stornovať“. Ak chcete časové rozlíšenie v ďalšom období stornovať, otvorte zápis tlačidlom `View`, kliknite na `Clone`, zmeňte dátum a vymeňte debetnú a kreditnú sumu.
