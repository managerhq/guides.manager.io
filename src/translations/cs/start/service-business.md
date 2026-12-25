---
title: "Nastavení firmy jednoho člověka, který poskytuje služby"
navTitle: "Jednočlenná firma poskytující služby"
description: "Nastavení pro lidi na volné noze, konzultanty, řemeslníky a další osoby samostatně výdělečně činné, které prodávají svůj čas. Které karty zapnout, které účty vytvořit a co vynechat."
sourceHash: "dbb04d141310"
---
Toto nastavení se vám hodí, pokud pracujete sami na sebe a prodáváte služby: jste účetní, právník, konzultant, instalatér, truhlář, servisní technik, designér, vývojář. Nemáte žádné zásoby ani zaměstnance, za věci obvykle platíte hned při nákupu a nemáte společníky.

Chcete dávat nabídky, fakturovat, evidovat čas a náklady u každé zakázky, účtovat daň, pokud musíte, a vidět, kolik jste vydělali. Vše, co následuje, zabere asi půl hodiny.

## 1. Vytvořte firmu

Vytvořte ji a zadejte své údaje a logo: viz [Instalace a vytvoření firmy](/start/install/).

## 2. Zapněte karty

Klikněte na `Customize` a zaškrtněte tyto karty.

| Karta | Proč |
|---|---|
| `Bank and Cash Accounts` | Každá firma potřebuje alespoň jedno místo, kde jsou peníze, i kdyby to byla vaše vlastní kapsa |
| `Receipts`, `Payments` | Přijaté a vydané peníze |
| `Customers`, `Sales Invoices` | Abyste mohli klientům fakturovat a viděli, kdo vám ještě dluží |
| `Capital Accounts` | Abyste zaznamenali peníze, které do firmy vkládáte a které si z ní vybíráte |

Tyto přidejte, jen pokud se vás týkají.

| Karta nebo nastavení | Přidejte, pokud |
|---|---|
| `Sales Quotes` | Klienti před zahájením práce čekají nabídku, odhad ceny nebo návrh |
| `Billable Time` | Účtujete od hodiny. Viz [Fakturovatelný čas a fakturovatelné náklady](/sales/billable-time/) |
| `Settings` → `Billable Expenses` | Platíte za klienta materiál nebo jiné náklady a přeúčtováváte mu je |
| `Expense Claims` | Firemní náklady často platíte z osobních peněz. Viz [Nároky na výdaje](/purchases/expense-claims/) |
| `Inter Account Transfers` | Máte více bankovních nebo hotovostních účtů a převádíte mezi nimi peníze |
| `Fixed Assets` | Vlastníte vybavení, nářadí nebo vozidlo, které odepisujete. Viz [Dlouhodobý majetek](/assets/fixed-assets/) |
| `Suppliers`, `Purchase Invoices` | Nakupujete na fakturu a dodavatelům platíte později |

Pokud si u některé karty nejste jisti, nechte ji vypnutou. Můžete ji přidat v den, kdy ji budete potřebovat.

## 3. Přidejte svůj bankovní účet

Přidejte každý účet, který firma používá: viz [Bankovní a hotovostní účty](/banking/bank-accounts/). Firemní kreditní karta a příruční pokladna se přidávají stejně.

## 4. Vytvořte své účty

Přejděte na `Settings` → `Chart of Accounts` a vytvořte výnosové a nákladové účty, které potřebujete. Seznam udržujte krátký.

| Druh | Příklady |
|---|---|
| Výnosy | „Honoráře“, nebo „Hodinová práce“ a „Práce za pevnou cenu“, pokud je chcete vidět odděleně. „Ostatní výnosy“ pro občasné položky |
| Náklady | „Nájem“, „Telefon a internet“, „Cestovné“, „Nářadí a vybavení“, „Pojištění“, „Odborné služby“, „Bankovní poplatky“ |

::: tip Řiďte se daňovým přiznáním
Podívejte se, jaké kategorie výdajů obsahuje daňové přiznání, které podáváte jako osoba samostatně výdělečně činná, a pojmenujte podle nich své nákladové účty. Na konci roku pak čísla jen opíšete.
:::

Účty, které potřebují karty, přidá Manager, když kartu poprvé použijete: `Accounts receivable` s první fakturou, `Billable time` s prvním záznamem času. Můžete je přejmenovat, ale dokud se používají, nelze je smazat. Pro jediného vlastníka znamená `Retained earnings` jednoduše zisk, který jste ve firmě nechali. Můžete účet přejmenovat například na „Vlastní kapitál majitele“. Viz [Rozvrh účtů](/accountants/chart-of-accounts/).

## 5. Přidejte sebe jako vlastníka

Otevřete kartu `Capital Accounts` a přidejte jeden kapitálový účet na své jméno. Peníze, které vložíte, jsou příjem na tento účet. Peníze, které si vyberete pro sebe, jsou platba na tento účet. Ani jedno není výnos ani náklad. Viz [Kapitálové účty](/assets/capital-accounts/).

## 6. Daň, pokud ji účtujete

Pokud musíte ke svým službám účtovat daň z prodeje, DPH nebo GST, vytvořte před první fakturou daňové kódy v části `Settings` → `Tax Codes`: viz [Daňové kódy](/tax/tax-codes/). Nejprve se podívejte na `Extensions` v horní liště, zda neexistuje nastavení pro vaši zemi. Pokud vaše služby dani nepodléhají, tento krok přeskočte a daňová pole vám nebudou překážet.

## 7. Upravte vzhled faktur

- Pomocí `Form Defaults` na kartě `Sales Invoices` nastavte automatické číslování faktur a své obvyklé platební podmínky.
- Bankovní spojení a platební pokyny uveďte v patičce: viz [Témata a patičky](/customize/themes-and-footers/).
- Nastavte [e-mail](/customize/email/), abyste mohli faktury odesílat přímo z Manageru.

## Každodenní práce

| Co se stane | Co zaznamenáte |
|---|---|
| Klient se ptá na cenu | Prodejní nabídku. Až ji přijme, vytvořte z ní pomocí `Copy to` fakturu |
| Pracujete od hodiny | Fakturovatelný čas, průběžně. Vyfakturujte ho, až budete klientovi fakturovat |
| Dokončíte zakázku | Prodejní fakturu |
| Klient zaplatí | Příjem proti faktuře. Viz [Přijímání plateb](/sales/getting-paid/) |
| Koupíte něco pro firmu z firemního účtu | Platbu na nákladový účet |
| Koupíte něco pro firmu za vlastní peníze | Nárok na výdaje, kde v poli `Paid by` uvedete sebe |
| Koupíte materiál na zakázku jednoho klienta | Platbu na účet `Billable expenses` s vybraným klientem |
| Vyberete si peníze pro sebe | Platbu na svůj kapitálový účet |

## Jak to udržet jednoduché

- Pokud každý klient platí na místě a nikdo nepotřebuje fakturu, můžete karty `Customers` a `Sales Invoices` vynechat a každý prodej zaznamenat jako příjem.
- Pokud začínáte v průběhu roku nebo přecházíte z jiného softwaru, zadejte svůj výchozí stav: viz [Nastavení naostro](/start/setup-checklist/).
- Nejste si jisti, jak se něco bude chovat? Vyzkoušejte to nejprve ve [zkušební firmě](/start/practice-business/).
