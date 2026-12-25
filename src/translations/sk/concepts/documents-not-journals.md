---
title: "Ako Manager vedie účtovníctvo za vás"
navTitle: "Ako Manager vedie účtovníctvo"
description: "Čo sa stalo, zaznamenáte ako príjem, platbu alebo faktúru. Manager z toho urobí podvojný zápis. Takto to spolu súvisí."
sourceHash: "1e9c951303ec"
---
Staršie účtovné systémy a väčšina učebníc vychádzajú z denníka: napíšete zápis a potom ho zaúčtujete do hlavnej knihy. Manager pracuje opačne. Zaznamenáte, **čo sa stalo**, pomocou dokladu, aký firma aj tak má, a zápis z neho Manager odvodí.

## Vy zaznamenávate doklady

| Čo sa stalo | Čo zadáte v Manageri | Karta |
|---|---|---|
| Na bankový alebo hotovostný účet prišli peniaze | Príjem | `Receipts` |
| Z bankového alebo hotovostného účtu odišli peniaze | Platbu | `Payments` |
| Presunuli ste peniaze medzi vlastnými účtami | Prevod medzi účtami | `Inter Account Transfers` |
| Vystavili ste faktúru zákazníkovi, ktorý zaplatí neskôr | Predajnú faktúru | `Sales Invoices` |
| Dodávateľ vám vystavil faktúru a zaplatíte neskôr | Nákupnú faktúru | `Purchase Invoices` |
| Vrátili ste zákazníkovi peniaze alebo ste znížili, čo dlhuje | Dobropis | `Credit Notes` |
| Dodávateľ znížil, čo mu dlhujete | Ťarchopis | `Debit Notes` |
| Niekto zaplatil firemný náklad z vlastného vrecka | Nárok na výdavok | `Expense Claims` |
| Vypočítali ste mzdu zamestnanca | Výplatnú pásku | `Payslips` |
| Čokoľvek, čo sa nehodí nikam inam | Účtovný zápis | `Journal Entries` |

Každá karta sa zapína, až keď ju potrebujete. Firma, ktorá predáva za hotové a nemá zásoby, môže používať karty `Bank and Cash Accounts`, `Receipts` a `Payments` a nič iné. Pozrite si [Vyberte si karty](/start/tabs/).

## Manager robí zápisy

Každý doklad má pevný vzor. Niekoľko príkladov, každý na sumu 100 bez dane:

**Platba nájmu z bankového účtu**

| Účet | Debet | Kredit |
|---|--:|--:|
| Nájom | 100.00 | |
| Hotovosť a ekvivalenty hotovosti | | 100.00 |

**Predajná faktúra za poradenstvo**

| Účet | Debet | Kredit |
|---|--:|--:|
| Pohľadávky | 100.00 | |
| Výnosy z poradenstva | | 100.00 |

**Príjem od tohto zákazníka, ktorým uhrádza faktúru**

| Účet | Debet | Kredit |
|---|--:|--:|
| Hotovosť a ekvivalenty hotovosti | 100.00 | |
| Pohľadávky | | 100.00 |

Na dokladoch ste vybrali len „ktorý bankový účet“, „ktorý zákazník“ a „ktorý výnosový alebo nákladový účet“. Druhá strana vyplynula z druhu dokladu.

Úplný zoznam je v návode [Čo ktorá transakcia účtuje](/reference/postings/).

## Hlavná kniha je vždy aktuálna

Manager zápisy hlavnej knihy neukladá. Vypočíta ich z vašich dokladov vždy, keď zobrazuje nejaké číslo. Vyplývajú z toho tri užitočné veci:

- **Neexistuje krok „zaúčtovať“.** Doklad ovplyvní výkazy v okamihu, keď ho uložíte.
- **Úprava opraví všetko.** Ak na starej faktúre zmeníte sumu, dátum alebo účet, zmena sa prejaví v každom výkaze. Nič netreba stornovať a zadávať znova.
- **Vymazanie doklad naozaj odstráni.** Vymazaný doklad nezanechá v účtoch žiadnu stopu.

Pre túto voľnosť má Manager aj [dátum uzamknutia](/accountants/lock-date/): keď je obdobie uzavreté, uzamknete ho, aby ho nikto omylom nezmenil.

## Pozrite si zápisy za ktorýmkoľvek číslom

Na karte `Summary` je každý zostatok odkazom. Kliknite na číslo pri účte `Accounts receivable` a Manager ukáže, kto peniaze dlhuje. Kliknite na zostatok zákazníka a vypíše faktúry a príjmy, z ktorých sa skladá. Kliknite na číslo pri nákladovom účte a uvidíte každú transakciu na ňom so stĺpcami `Debit` a `Credit`.

Keď nejaké číslo vyzerá nesprávne, takto zistíte prečo: kliknite naň a klikajte ďalej, kým sa nedostanete k dokladu.

## Účty, ktoré nikdy nemusíte vytvárať

Niektoré účty sa objavia samy, keď začnete používať určitú funkciu:

| Keď pridáte | Manager pridá účet |
|---|---|
| Bankový alebo hotovostný účet | `Cash & cash equivalents` |
| Zákazníka | `Accounts receivable` |
| Dodávateľa | `Accounts payable` |
| Skladovú položku | `Inventory on hand`, `Inventory - sales`, `Inventory - cost` |
| Zamestnanca | `Employee clearing account` |
| Dlhodobý majetok | `Fixed assets, at cost`, `Fixed assets, accumulated depreciation` |
| Daňový kód | `Tax payable` |

Každý z nich je jediný riadok v súvahe, ktorý spočítava mnoho menších zostatkov. Účet `Accounts receivable` je súčet toho, čo dlhujú všetci zákazníci; suma za každého zákazníka je na karte `Customers`. Účtovníci im hovoria **kontrolné účty**. Môžete ich premenovať a môžete ich rozdeliť, ale kým sa funkcia používa, nemôžete ich vymazať. Viac v návode [Kontrolné účty](/accountants/control-accounts/).

Výnosové a nákladové účty si navrhujete sami. Pozrite si [Rozvrh účtov](/accountants/chart-of-accounts/).

## Keď Manager nevie, kam niečo zaradiť

Ak uložíte riadok bez toho, aby ste vybrali účet, suma pôjde na účet s názvom `Suspense`. Na karte `Summary` sa zobrazuje, len keď na ňom niečo je. Berte ho ako zoznam úloh: kliknite na zostatok, otvorte každú transakciu a vyberte správny účet. Hotové účtovníctvo nemá na účte `Suspense` žiadny zostatok. Pozrite si [Dočasný účet](/accountants/suspense/).
