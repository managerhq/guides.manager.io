---
title: "Vaše prvé transakcie"
description: "Polhodinový návod. Pridáte bankový účet, zaznamenáte platbu a príjem, vystavíte faktúru zákazníkovi, prijmete úhradu a výsledok si prečítate na karte Súhrn."
sourceHash: "a1d2e2c4a81c"
---
Tento návod prevedie novú, prázdnu firmu tým, čo väčšina firiem robí každý týždeň. Ak chcete, použite skúšobnú firmu: na obrazovke `Businesses` vytvorte firmu s názvom „Cvičenie“ a potom ju odstráňte. Pozrite si [Cvičte v skúšobnej firme](/start/practice-business/).

## 1. Zapnite karty

Kliknite na `Customize` a zaškrtnite `Bank and Cash Accounts`, `Receipts`, `Payments`, `Customers` a `Sales Invoices`. Kliknite na `Update`.

## 2. Pridajte bankový účet

1. Otvorte kartu `Bank and Cash Accounts` a kliknite na `New Bank or Cash Account`.
2. Do poľa `Name` napíšte, ako účet nazývate, napríklad „Firemný bežný účet“.
3. Kliknite na `Create`.

Účet začína na nule. Ak už na vašom skutočnom účte peniaze sú, Manageru to oznámite v časti `Settings` → `Starting Balances`. Pozrite si [Počiatočné zostatky](/accountants/starting-balances/). V tomto návode nechajte nulu.

Teraz sa pozrite na kartu `Summary`. V skupine `Assets` pribudol nový riadok: `Cash & cash equivalents`. Tento účet pridal Manager za vás.

## 3. Zaznamenajte peniaze, ktoré vložil vlastník

Z prázdneho účtu sa nedá platiť, preto najprv zaznamenajte peniaze vlastníka.

1. Cez `Customize` zapnite kartu `Capital Accounts`, otvorte ju, kliknite na `New Capital Account`, zadajte meno vlastníka a kliknite na `Create`.
2. Otvorte kartu `Receipts` a kliknite na `New Receipt`.
3. Nastavte pole `Date`. V poli `Received in` vyberte svoj bankový účet.
4. Na prvom riadku vyberte v poli `Account` možnosť `Capital Accounts` a potom vyberte vlastníka.
5. Ako sumu zadajte 5,000. Kliknite na `Create`.

Na karte `Summary` má riadok `Cash & cash equivalents` hodnotu 5,000.00 a rovnako aj riadok `Capital Accounts` v skupine `Equity`. Zisk je stále nulový: peniaze vlastníka nie sú výnos.

## 4. Vytvorte nákladový účet a zaplaťte faktúru

Manager sa nedodáva so zoznamom výnosových a nákladových účtov. Vytvoríte si tie, ktoré vaša firma potrebuje.

1. Prejdite na `Settings` → `Chart of Accounts`.
2. Na strane `Profit and Loss Statement` kliknite na `New Account`.
3. Pomenujte ho „Nájom“ a kliknite na `Create`. To isté urobte pre účty „Predaj“ a „Kancelárske potreby“.

Teraz zaplaťte nájom:

1. Otvorte kartu `Payments` a kliknite na `New Payment`.
2. Nastavte pole `Date` a v poli `Paid from` vyberte bankový účet.
3. V poli `Payee` vyberte `Other` a napíšte meno prenajímateľa.
4. Na riadku vyberte v poli `Account` účet `Rent` a zadajte 800.
5. Kliknite na `Create`.

Karta `Summary` teraz ukazuje účet `Rent` s hodnotou 800.00 medzi nákladmi, čistú stratu 800.00 a 4,200.00 v banke.

## 5. Vystavte faktúru zákazníkovi

1. Otvorte kartu `Customers`, kliknite na `New Customer`, zadajte meno a kliknite na `Create`.
2. Otvorte kartu `Sales Invoices` a kliknite na `New Sales Invoice`.
3. Nastavte pole `Issue date` a vyplňte pole `Customer`.
4. Na riadku vyplňte pole `Description`, v poli `Account` vyberte účet `Sales`, do poľa `Qty` zadajte 1 a do poľa `Unit price` 1,500.
5. Kliknite na `Create`.

Teraz vidíte faktúru tak, ako ju uvidí zákazník. Odošlite ju pomocou tlačidla `Print`, `PDF` alebo `Email`.

Skontrolujte kartu `Summary`: riadok `Accounts receivable` má hodnotu 1,500.00 a riadok `Sales` tiež 1,500.00. Máte zisk 700.00 a zostatok v banke sa nezmenil. Predaj sa počíta od dátumu faktúry bez ohľadu na to, či ste už dostali zaplatené.

V zozname `Sales Invoices` má faktúra v stĺpci `Balance due` hodnotu 1,500.00.

## 6. Prijmite úhradu

1. Otvorte faktúru tlačidlom `View`.
2. Kliknite na `Copy to` a potom na `New Receipt`.
3. Manager vyplní zákazníka, účet `Accounts receivable`, faktúru a sumu, ktorá ešte zostáva uhradiť. V poli `Received in` vyberte bankový účet a nastavte pole `Date`.
4. Kliknite na `Create`.

Faktúra má teraz stav `Paid in full`. Na karte `Summary` je riadok `Accounts receivable` späť na nule a v banke je 5,700.00. Zisk je stále 700.00, pretože úhrada len premenila jedno aktívum (dlh voči vám) na iné (peniaze).

## 7. Prečítajte si výsledok

Vaša karta `Summary` by mala ukazovať:

| Súvaha | | Výkaz ziskov a strát | |
|---|--:|---|--:|
| Hotovosť a ekvivalenty hotovosti | 5,700.00 | Predaj | 1,500.00 |
| Kapitálové účty | 5,000.00 | Nájom | 800.00 |
| Zadržané zisky | 700.00 | Čistý zisk (strata) | 700.00 |

`Retained earnings` je názov, ktorým Manager označuje zisk, ktorý si firma ponechala. Vždy sa rovná celému doterajšiemu zisku, takže súvaha je vyrovnaná: 5,700 aktív, 5,000 od vlastníka plus 700 zarobených.

Kliknite na ktorékoľvek z čísel. Každé otvorí transakcie, ktoré sú za ním.

## Čo ste sa naučili

- Prijaté peniaze sú **príjem**. Vydané peniaze sú **platba**. Každý z nich potrebuje bankový alebo hotovostný účet a účet, ktorý hovorí, za čo to bolo.
- **Predajná faktúra** zaznamená výnos v deň, keď fakturujete, a dlh, ktorý vám zákazník dlhuje. **Príjem** zaúčtovaný na účet `Accounts receivable` tento dlh vyrovná.
- Niektoré účty vytvára Manager. Výnosové a nákladové účty vytvárate vy.
- Karta `Summary` vždy ukazuje aktuálny stav. Nič netreba zaúčtovať dodatočne ani uzatvárať.

## Kam ďalej

- [Ostré nastavenie](/start/setup-checklist/)
- [Bankové a hotovostné účty](/banking/bank-accounts/)
- [Predajné faktúry](/sales/sales-invoices/)
- [Účtovníctvo za desať minút](/concepts/the-big-picture/), ak boli slová vyššie pre vás nové
