---
title: "Nastavení naostro"
navTitle: "Kontrolní seznam nastavení"
description: "Kontrolní seznam pro nastavení skutečné firmy v Manageru, v pořadí, které vyžaduje nejméně předělávání."
sourceHash: "f716d3b98d47"
---
Tento seznam projděte jednou. Většina kroků zabere minutu. U každého je odkaz na návod, který ho vysvětluje.

## Než cokoli zadáte

| Krok | Kde | Návod |
|---|---|---|
| Zadejte název firmy, adresu a logo | `Settings` → `Business Details` | [Instalace a vytvoření firmy](/start/install/) |
| Nastavte základní měnu | `Settings` → `Currencies` → `Base Currency` | [Nastavení měn](/currencies/setup/) |
| Nastavte formát data a čísel | `Settings` → `Date & Number Format` | |
| Zapněte karty, které potřebujete | `Customize` | [Vyberte si karty](/start/tabs/) |
| Nainstalujte daňové nastavení pro svou zemi, pokud existuje | `Extensions` v horní liště | [Rozšíření](/customize/extensions/) |

## Vybudujte základ

| Krok | Kde | Návod |
|---|---|---|
| Vytvořte výnosové a nákladové účty | `Settings` → `Chart of Accounts` | [Rozvrh účtů](/accountants/chart-of-accounts/) |
| Vytvořte daňové kódy, pokud daň účtujete nebo uplatňujete | `Settings` → `Tax Codes` | [Daňové kódy](/tax/tax-codes/) |
| Přidejte bankovní a hotovostní účty | `Bank and Cash Accounts` | [Bankovní a hotovostní účty](/banking/bank-accounts/) |
| Přidejte vlastníky | `Capital Accounts` | [Kapitálové účty](/assets/capital-accounts/) |
| Přidejte zákazníky a dodavatele | `Customers`, `Suppliers` | [Zákazníci](/sales/customers/), [Dodavatelé](/purchases/suppliers/) |
| Přidejte skladové položky, pokud máte zásoby | `Inventory Items` | [Základy skladových zásob](/inventory/basics/) |
| Přidejte zaměstnance a položky výplatní pásky, pokud máte personál | `Employees`, `Settings` → `Payslip Items` | [Zaměstnanci](/payroll/employees/) |
| Přidejte dlouhodobý majetek | `Fixed Assets` | [Dlouhodobý majetek](/assets/fixed-assets/) |

## Převeďte svůj výchozí stav

Tuto část přeskočte, pokud je firma úplně nová.

Zvolte počáteční datum, obvykle první den účetního období nebo měsíce. Potom zadejte, co firma měla a co dlužila k předchozímu dni.

| Krok | Kde |
|---|---|
| Zůstatky v bance | `Settings` → `Starting Balances` → `Bank and Cash Accounts` |
| Neuhrazené faktury zákazníkům | Zadejte každou na kartě `Sales Invoices` s jejím původním datem |
| Neuhrazené faktury od dodavatelů | Zadejte každou na kartě `Purchase Invoices` s jejím původním datem |
| Množství a pořizovací cena zásob | `Settings` → `Starting Balances` → `Inventory Items` |
| Dlouhodobý majetek: pořizovací cena a dosavadní odpisy | `Settings` → `Starting Balances` → `Fixed Assets` |
| Úvěry, zůstatky vlastníků a další rozvahové účty | `Settings` → `Starting Balances` |

Úplný postup najdete v návodu [Počáteční zůstatky](/accountants/starting-balances/).

## Upravte vzhled dokladů

| Krok | Kde | Návod |
|---|---|---|
| Zapněte automatické číslování faktur a výchozí platební podmínky | `Form Defaults` na kartě `Sales Invoices` | [Seznamy a hromadné nástroje](/customize/lists-and-bulk-tools/) |
| Přidejte na faktury platební pokyny | `Settings` → `Footers` | [Témata a patičky](/customize/themes-and-footers/) |
| Nastavte e-mail | `Settings` → `Email Settings` | [E-mail](/customize/email/) |

## Chraňte svou práci

| Krok | Návod |
|---|---|
| Vytvořte zálohu a rozhodněte se, jak často ji budete dělat | [Zálohování a obnova](/admin/backup/) |
| V serverové nebo cloudové edici přidejte uživatele a nastavte, co který smí dělat | [Uživatelé a oprávnění](/admin/users-and-permissions/) |

## Zkontrolujte to

Otevřete kartu `Summary`.

- Rovná se řádek `Cash & cash equivalents` součtu vašich skutečných zůstatků v bance k počátečnímu datu, zvýšenému nebo sníženému o to, co jste od té doby zadali?
- Odpovídají řádky `Accounts receivable` a `Accounts payable` tomu, co vám dluží zákazníci a co vy dlužíte dodavatelům?
- Je tam řádek `Suspense`? Pokud ano, klikněte na něj a opravte, co v něm je. Viz [Dočasný účet](/accountants/suspense/).
