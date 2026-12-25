---
title: "Nastavenie jednočlennej firmy poskytujúcej služby"
navTitle: "Jednočlenná firma poskytujúca služby"
description: "Nastavenie pre ľudí na voľnej nohe, konzultantov, remeselníkov a ďalšie samostatne zárobkovo činné osoby, ktoré predávajú svoj čas. Ktoré karty zapnúť, ktoré účty vytvoriť a čo vynechať."
sourceHash: "dbb04d141310"
---
Toto nastavenie je pre vás vhodné, ak pracujete sami na seba a predávate služby: účtovník, právnik, konzultant, inštalatér, tesár, opravár, dizajnér, vývojár. Nemáte zásoby ani zamestnancov, za veci zvyčajne platíte hneď pri nákupe a nemáte spoločníkov.

Chcete posielať ponuky, fakturovať, zaznamenávať čas a náklady ku každej zákazke, účtovať daň, ak musíte, a vidieť, koľko ste zarobili. Všetko, čo nasleduje, zaberie asi pol hodiny.

## 1. Vytvorte firmu

Vytvorte ju a zadajte svoje údaje a logo: pozrite si [Inštalácia a vytvorenie firmy](/start/install/).

## 2. Zapnite karty

Kliknite na `Customize` a zaškrtnite tieto karty.

| Karta | Prečo |
|---|---|
| `Bank and Cash Accounts` | Každá firma potrebuje aspoň jedno miesto, kde sú peniaze, aj keby to bolo vaše vlastné vrecko |
| `Receipts`, `Payments` | Prijaté a vydané peniaze |
| `Customers`, `Sales Invoices` | Aby ste mohli klientom fakturovať a videli, kto vám ešte dlhuje |
| `Capital Accounts` | Na zaznamenanie peňazí, ktoré do firmy vkladáte a ktoré si z nej vyberáte |

Tieto pridajte, len ak sa vás týkajú.

| Karta alebo nastavenie | Pridajte, ak |
|---|---|
| `Sales Quotes` | Klienti pred začatím práce očakávajú ponuku, odhad ceny alebo návrh |
| `Billable Time` | Účtujete si od hodiny. Pozrite si [Fakturovateľný čas a fakturovateľné výdavky](/sales/billable-time/) |
| `Settings` → `Billable Expenses` | Platíte za klienta materiál alebo iné náklady a potom mu ich prefakturujete |
| `Expense Claims` | Firemné náklady často platíte súkromnými peniazmi. Pozrite si [Nároky na výdavky](/purchases/expense-claims/) |
| `Inter Account Transfers` | Máte viac bankových alebo hotovostných účtov a presúvate medzi nimi peniaze |
| `Fixed Assets` | Vlastníte zariadenie, náradie alebo vozidlo, ktoré odpisujete. Pozrite si [Dlhodobý majetok](/assets/fixed-assets/) |
| `Suppliers`, `Purchase Invoices` | Nakupujete na faktúru a faktúry dodávateľov platíte neskôr |

Ak si niektorou kartou nie ste istí, nechajte ju vypnutú. Môžete ju pridať v deň, keď ju budete potrebovať.

## 3. Pridajte svoj bankový účet

Pridajte každý účet, ktorý firma používa: pozrite si [Bankové a hotovostné účty](/banking/bank-accounts/). Firemná kreditná karta a pokladnička s drobnou hotovosťou sa pridávajú rovnako.

## 4. Vytvorte svoje účty

Prejdite na `Settings` → `Chart of Accounts` a vytvorte výnosové a nákladové účty, ktoré potrebujete. Zoznam nechajte krátky.

| Druh | Príklady |
|---|---|
| Výnosy | „Honoráre“, prípadne „Hodinová práca“ a „Práca za pevnú cenu“, ak ich chcete vidieť oddelene. „Ostatné výnosy“ pre občasné položky |
| Náklady | „Nájom“, „Telefón a internet“, „Cestovné“, „Náradie a vybavenie“, „Poistenie“, „Odborné služby“, „Bankové poplatky“ |

::: tip Zosúlaďte účty s daňovým priznaním
Pozrite sa na kategórie výdavkov v daňovom priznaní, ktoré podávate ako samostatne zárobkovo činná osoba, a nákladové účty pomenujte podľa nich. Na konci roka potom čísla len prepíšete.
:::

Účty, ktoré potrebujú karty, pridá Manager, keď kartu prvýkrát použijete: účet `Accounts receivable` s vašou prvou faktúrou, účet `Billable time` s prvým záznamom času. Môžete ich premenovať, ale kým sa používajú, nemôžete ich vymazať. Pre jediného vlastníka znamená účet `Retained earnings` jednoducho zisk, ktorý ste vo firme nechali. Môžete ho premenovať napríklad na „Vlastný kapitál majiteľa“. Pozrite si [Rozvrh účtov](/accountants/chart-of-accounts/).

## 5. Pridajte seba ako vlastníka

Otvorte kartu `Capital Accounts` a pridajte jeden kapitálový účet na svoje meno. Peniaze, ktoré vložíte, sú príjem na tento účet. Peniaze, ktoré si vyberiete pre seba, sú platba z neho. Ani jedno nie je výnos ani náklad. Pozrite si [Kapitálové účty](/assets/capital-accounts/).

## 6. Daň, ak ju účtujete

Ak musíte na svoje služby účtovať daň z obratu, DPH alebo GST, vytvorte daňové kódy v časti `Settings` → `Tax Codes` ešte pred prvou faktúrou: pozrite si [Daňové kódy](/tax/tax-codes/). Najprv sa pozrite do časti `Extensions` na hornej lište, či neexistuje nastavenie pre vašu krajinu. Ak vaše služby dani nepodliehajú, tento krok preskočte a daňové polia vám nebudú zavadzať.

## 7. Upravte vzhľad faktúr

- Automatické číslovanie faktúr a obvyklé platobné podmienky nastavte cez `Form Defaults` na karte `Sales Invoices`.
- Bankové spojenie a platobné pokyny dajte do päty: pozrite si [Témy a päty](/customize/themes-and-footers/).
- Nastavte [e-mail](/customize/email/), aby ste mohli faktúry posielať priamo z Managera.

## Deň čo deň

| Čo sa stane | Čo zaznamenáte |
|---|---|
| Klient sa pýta na cenu | Predajnú ponuku. Keď ju prijme, vytvorte z nej faktúru tlačidlom `Copy to` |
| Pracujete od hodiny | Fakturovateľný čas, priebežne. Vyfakturujete ho, keď klientovi vystavujete faktúru |
| Dokončíte zákazku | Predajnú faktúru |
| Klient zaplatí | Príjem priradený k faktúre. Pozrite si [Prijímanie platieb](/sales/getting-paid/) |
| Kúpite niečo pre firmu z firemného účtu | Platbu na nákladový účet |
| Kúpite niečo pre firmu za vlastné peniaze | Nárok na výdavok, kde v poli `Paid by` uvediete seba |
| Kúpite materiál na zákazku jedného klienta | Platbu na účet `Billable expenses` s vybraným klientom |
| Vyberiete si peniaze pre seba | Platbu na svoj kapitálový účet |

## Aby to zostalo jednoduché

- Ak každý klient platí na mieste a nikto nepotrebuje faktúru, môžete karty `Customers` a `Sales Invoices` vynechať a každý predaj zaznamenať ako príjem.
- Ak začínate uprostred roka alebo prechádzate z iného programu, zadajte svoj počiatočný stav: pozrite si [Ostré nastavenie](/start/setup-checklist/).
- Nie ste si istí, ako sa niečo bude správať? Najprv to vyskúšajte v [skúšobnej firme](/start/practice-business/).
