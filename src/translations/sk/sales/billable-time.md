---
title: "Fakturovateľný čas a fakturovateľné výdavky"
navTitle: "Fakturovateľný čas a výdavky"
description: "Odpracované hodiny a náklady zaplatené za zákazníka zaznamenávajte priebežne a neskôr ich vyfakturujte jedným krokom."
---
Ak účtujete podľa odpracovaných hodín alebo za klienta platíte náklady, ktoré mu potom prefakturujete, potrebujete miesto, kde sa tieto sumy zbierajú, kým ich nevyfakturujete. Manager má na oboje vlastnú funkciu.

## Fakturovateľný čas

### Nastavenie

Kartu `Billable Time` zapnite cez `Customize`. Ak má zákazník obvyklú hodinovú sadzbu, zadajte ju pri zákazníkovi v časti `Autofill` → `Billable Time` → `Hourly rate`.

### Zaznamenanie času

Otvorte kartu `Billable Time` a kliknite na `New Billable Time`.

| Pole | Čo zadať |
|---|---|
| `Date` | Deň, keď bola práca vykonaná |
| `Customer` | Pre koho bola práca vykonaná |
| `Description` | Čo sa urobilo. Tento text sa objaví v riadku faktúry |
| `Hourly rate` | Vyplní sa podľa zákazníka |
| `Hours`, `Minutes` | Strávený čas |
| `Status` | Na začiatku je to `Uninvoiced`. Nemeňte ho: pri fakturácii sa zmení sám |

Fakturovateľný čas je záznam o práci, ktorú budete účtovať. Nie je to dochádzkový systém: neeviduje čas začiatku a konca práce a nepremieta sa do výplatných pások.

Ak chcete evidovať, kto prácu vykonal alebo o aký druh práce išlo, pridajte k fakturovateľnému času [vlastné polia](/customize/custom-fields/), napríklad meno zamestnanca alebo zoznam druhov služieb. Môžu sa zobrazovať ako stĺpce na karte, kde podľa nich môžete vyhľadávať a zoraďovať.

### Fakturácia

1. Otvorte kartu `Customers`. Stĺpec `Uninvoiced` ukazuje pri každom zákazníkovi hodnotu času, ktorý ešte nebol vyfakturovaný.
2. Kliknite na sumu. Manager zobrazí zoznam záznamov.
3. Začiarknite tie, ktoré chcete vyfakturovať, a kliknite na `New Sales Invoice`.

Manager vytvorí faktúru s jedným riadkom za každý záznam a tieto záznamy prepne do stavu `Invoiced`. Pri každom zázname teraz vidíte faktúru, na ktorú sa dostal.

Je to obyčajná faktúra. Tlačidlom `Edit` ju pred odoslaním môžete upraviť: pridať ďalšie riadky, zmeniť cenu alebo poskytnúť zľavu. Začnite zo zoznamu `Uninvoiced` a ostatné riadky pridajte až potom: na faktúre nie je tlačidlo, ktorým by sa do nej dal čas načítať.

### Keď účtujete menej, než ste zaznamenali

| Kedy | Čo urobiť |
|---|---|
| Pred fakturáciou, ak čas nikdy nevyfakturujete | Upravte záznam a v poli `Status` nastavte `Written-off` |
| Pred fakturáciou, ak vyfakturujete len časť | Upravte záznam a znížte čas alebo sadzbu |
| Počas fakturácie | Upravte novú faktúru a znížte cenu alebo v riadku zadajte hodnotu do poľa `Discount` |
| Po fakturácii | [Dobropis](/sales/credit-notes/) s riadkom na účet `Billable time - invoiced` a s vybranou faktúrou. Ak zákazník jednoducho nemôže zaplatiť, pohľadávku namiesto toho odpíšte: pozrite [Účtovné zápisy](/accountants/journal-entries/) |

### Stavy

| Stav | Význam |
|---|---|
| `Uninvoiced` | Zaznamenané, čaká na vyfakturovanie |
| `Invoiced` | Je na predajnej faktúre |
| `Written-off` | Nebude sa fakturovať. Upravte záznam, nastavte stav a dátum, ku ktorému ste sa fakturácie vzdali |

### Čo to robí s vašimi účtami

::: accountant
Fakturovateľný čas sa vykazuje ako výnos vtedy, keď je práca vykonaná, nie až pri fakturácii.

Keď zaznamenáte záznam v hodnote 300:

| Účet | Má dať | Dal |
|---|--:|--:|
| Fakturovateľný čas (aktíva) | 300.00 | |
| Fakturovateľný čas - pohyb (výnosy) | | 300.00 |

Keď sa vyfakturuje, tento zápis sa k dátumu faktúry stornuje a riadok faktúry sa zaúčtuje na stranu Dal účtu `Billable time - invoiced`:

| Účet | Má dať | Dal |
|---|--:|--:|
| Pohľadávky | 300.00 | |
| Fakturovateľný čas - fakturované (výnosy) | | 300.00 |
| Fakturovateľný čas - pohyb (výnosy) | 300.00 | |
| Fakturovateľný čas (aktíva) | | 300.00 |

Čistý výnos za oba kroky je 300 a je vykázaný v čase, keď bola práca vykonaná. Účet `Billable time` v súvahe predstavuje vašu nevyfakturovanú rozpracovanú prácu. Odpis stornuje prvý zápis k dátumu odpisu.

Ak na faktúre zmeníte cenu, zmení sa len riadok na účte `Billable time - invoiced`. Storno je vždy na zaznamenaných 300. Ak čas vyfakturujete za 250, výnos bude napokon 250: predtým vykázaných 300, mínus stornovaných 300, plus vyfakturovaných 250.
:::

Jednoducho povedané: nevyfakturovaný čas sa na karte `Summary` zobrazuje ako aktívum a už sa počíta do výnosov.

`Reports` → `Billable Time Summary` zobrazí súčty podľa zákazníkov.

## Fakturovateľné výdavky

Fakturovateľný výdavok je náklad, ktorý zaplatíte za zákazníka a neskôr mu ho prefakturujete: kuriér, správny poplatok, materiál na jeho zákazku.

### Nastavenie

Prejdite na `Settings` → `Billable Expenses` a začiarknite `Enabled`. Manager pridá účet `Billable expenses`.

### Zaznamenanie výdavku

Keď zaznamenávate platbu, nákupnú faktúru alebo nárok na výdavok za tento náklad, v riadku vyberte ako účet `Billable expenses` a potom v poli `Customer` vyberte zákazníka.

V tejto chvíli to nie je váš náklad. Zostáva v súvahe ako suma, ktorú máte dostať späť.

To isté môžete urobiť v riadku účtovného zápisu. Aj [dobropis od dodávateľa](/purchases/debit-notes/) k nákladu, ktorý ste označili ako fakturovateľný, patrí na účet `Billable expenses` a k tomu istému zákazníkovi. Zobrazí sa ako záporná suma na prefakturovanie.

::: note Daň z nákladu
- **Daň, ktorú si môžete nárokovať späť** (DPH alebo GST z vašich nákupov): v riadku nákupu použite daňový kód ako zvyčajne. Daň ide na váš daňový účet a fakturovateľným sa stáva len náklad bez dane.
- **Daň, ktorú si nemôžete nárokovať späť**: nepoužite žiadny daňový kód a zadajte plnú cenu. Daň je súčasťou nákladu, ktorý prefakturujete.
:::

### Fakturácia

Výdavok sa objaví v tom istom stĺpci `Uninvoiced` na karte `Customers`, spolu s fakturovateľným časom. Kliknite na sumu, začiarknite výdavky a kliknite na `New Sales Invoice`.

::: accountant
Pri fakturácii sa riadok faktúry zaúčtuje na stranu Dal účtu `Billable expenses - invoiced` (výnosy) a pôvodný náklad sa preúčtuje z aktívneho účtu `Billable expenses` na účet `Billable expenses - cost` (náklady). Výkaz ziskov a strát potom ukazuje prefakturovanú sumu a jej náklad v samostatných riadkoch.
:::

Ak je v zozname záporná suma z dobropisu od dodávateľa, začiarknite ju spolu s nákladom, ku ktorému patrí. Inak zákazníkovi vyfakturujete plný náklad a dobropis od dodávateľa zostane vám.

### Prirážka a zníženie ceny

Riadok faktúry vychádza z výšky nákladu. Ak si pripočítavate maržu alebo sa rozhodnete časť nákladu znášať sami, zmeňte cenu na faktúre. Mení sa len suma, ktorá ide na účet `Billable expenses - invoiced`. Suma preúčtovaná na účet `Billable expenses - cost` je vždy to, čo ste zaplatili, takže rozdiel medzi týmito dvoma účtami je váš zisk alebo strata z prefakturovania.

::: example
Za materiál pre zákazníka ste zaplatili 350 a fakturujete mu 400. Účet `Billable expenses - invoiced` ukazuje 400, účet `Billable expenses - cost` ukazuje 350 a zisk je 50.
:::

### Náklad, ktorý nedostanete späť

| Kedy | Čo urobiť |
|---|---|
| Pred fakturáciou | Upravte platbu alebo nákupnú faktúru a v riadku zmeňte účet z `Billable expenses` na bežný nákladový účet. Stane sa z neho váš vlastný náklad |
| Počas fakturácie | Znížte cenu alebo v riadku faktúry zadajte hodnotu do poľa `Discount`. Zľavou 100 % náklad zákazníkovi odpustíte |
| Po fakturácii | [Dobropis](/sales/credit-notes/) s riadkom na účet `Billable expenses - invoiced`. Zníži to, čo zákazník dlhuje, a náklad ponechá bez zmeny. Samotný účet `Billable expenses` sa na dobropise vybrať nedá |

### Ručné zadanie nákladu na faktúru

Bezpečná cesta vedie cez zoznam `Uninvoiced`. Ak prefakturovanú sumu píšete na faktúru sami, vyberte v riadku ako účet `Billable expenses - invoiced`. Potom Manageru povedzte, ku ktorému nákladu patrí:

- **Náklad už bol zaznamenaný.** Upravte platbu alebo nákupnú faktúru. V riadku s účtom `Billable expenses` zmeňte pole `Invoice` z hodnoty `Uninvoiced` na danú predajnú faktúru.
- **Náklad príde neskôr.** Keď ho budete zaznamenávať, vyberte `Billable expenses`, zákazníka a v poli `Invoice` danú predajnú faktúru.

::: warning
Ak tento krok vynecháte, náklad zostane na účte `Billable expenses`, akoby ešte len čakal na vyfakturovanie. Vaše aktíva aj váš zisk budú nadhodnotené, kým ho neprepojíte.
:::
