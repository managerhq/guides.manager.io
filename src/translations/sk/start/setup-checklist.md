---
title: "Ostré nastavenie"
navTitle: "Kontrolný zoznam nastavenia"
description: "Kontrolný zoznam na nastavenie skutočnej firmy v Manageri, v poradí, pri ktorom budete najmenej prerábať."
sourceHash: "f716d3b98d47"
---
Prejdite tento zoznam raz. Väčšina krokov trvá minútu. Pri každom je odkaz na návod, ktorý ho vysvetľuje.

## Skôr než čokoľvek zadáte

| Krok | Kde | Návod |
|---|---|---|
| Zadajte názov firmy, adresu a logo | `Settings` → `Business Details` | [Inštalácia a vytvorenie firmy](/start/install/) |
| Nastavte domácu menu | `Settings` → `Currencies` → `Base Currency` | [Nastavenie mien](/currencies/setup/) |
| Nastavte formát dátumov a čísel | `Settings` → `Date & Number Format` | |
| Zapnite karty, ktoré potrebujete | `Customize` | [Vyberte si karty](/start/tabs/) |
| Nainštalujte daňové nastavenie pre svoju krajinu, ak existuje | `Extensions` na hornej lište | [Rozšírenia](/customize/extensions/) |

## Vybudujte kostru

| Krok | Kde | Návod |
|---|---|---|
| Vytvorte výnosové a nákladové účty | `Settings` → `Chart of Accounts` | [Rozvrh účtov](/accountants/chart-of-accounts/) |
| Vytvorte daňové kódy, ak daň účtujete alebo si ju uplatňujete | `Settings` → `Tax Codes` | [Daňové kódy](/tax/tax-codes/) |
| Pridajte bankové a hotovostné účty | `Bank and Cash Accounts` | [Bankové a hotovostné účty](/banking/bank-accounts/) |
| Pridajte vlastníkov | `Capital Accounts` | [Kapitálové účty](/assets/capital-accounts/) |
| Pridajte zákazníkov a dodávateľov | `Customers`, `Suppliers` | [Zákazníci](/sales/customers/), [Dodávatelia](/purchases/suppliers/) |
| Pridajte skladové položky, ak máte zásoby | `Inventory Items` | [Základy skladových položiek](/inventory/basics/) |
| Pridajte zamestnancov a položky na výplatných páskach, ak máte zamestnancov | `Employees`, `Settings` → `Payslip Items` | [Zamestnanci](/payroll/employees/) |
| Pridajte dlhodobý majetok | `Fixed Assets` | [Dlhodobý majetok](/assets/fixed-assets/) |

## Preneste svoj počiatočný stav

Ak je firma úplne nová, túto časť preskočte.

Zvoľte si dátum začiatku, zvyčajne prvý deň účtovného roka alebo mesiaca. Potom zadajte, čo firma mala a čo dlhovala v deň pred ním.

| Krok | Kde |
|---|---|
| Zostatky v banke | `Settings` → `Starting Balances` → `Bank and Cash Accounts` |
| Neuhradené faktúry zákazníkov | Každú zadajte na karte `Sales Invoices` s jej pôvodným dátumom |
| Neuhradené faktúry dodávateľov | Každú zadajte na karte `Purchase Invoices` s jej pôvodným dátumom |
| Množstvá a obstarávacia cena zásob | `Settings` → `Starting Balances` → `Inventory Items` |
| Dlhodobý majetok: obstarávacia cena a doterajšie odpisy | `Settings` → `Starting Balances` → `Fixed Assets` |
| Pôžičky, zostatky vlastníkov a ďalšie súvahové účty | `Settings` → `Starting Balances` |

Úplný postup je v návode [Počiatočné zostatky](/accountants/starting-balances/).

## Upravte vzhľad dokladov

| Krok | Kde | Návod |
|---|---|---|
| Zapnite automatické číslovanie faktúr a predvolené platobné podmienky | `Form Defaults` na karte `Sales Invoices` | [Zoznamy a hromadné nástroje](/customize/lists-and-bulk-tools/) |
| Pridajte na faktúry platobné pokyny | `Settings` → `Footers` | [Témy a päty](/customize/themes-and-footers/) |
| Nastavte e-mail | `Settings` → `Email Settings` | [E-mail](/customize/email/) |

## Chráňte svoju prácu

| Krok | Návod |
|---|---|
| Vytvorte zálohu a rozhodnite sa, ako často ju budete robiť | [Zálohovanie a obnova](/admin/backup/) |
| V serverovej alebo cloudovej verzii pridajte používateľov a nastavte, čo ktorý smie robiť | [Používatelia a povolenia](/admin/users-and-permissions/) |

## Skontrolujte to

Otvorte kartu `Summary`.

- Rovná sa riadok `Cash & cash equivalents` súčtu vašich skutočných zostatkov v banke k dátumu začiatku, plus alebo mínus to, čo ste odvtedy zadali?
- Zodpovedajú riadky `Accounts receivable` a `Accounts payable` tomu, čo vám dlhujú zákazníci a čo dlhujete dodávateľom vy?
- Je tam riadok `Suspense`? Ak áno, kliknite naň a opravte, čo v ňom je. Pozrite si [Dočasný účet](/accountants/suspense/).
