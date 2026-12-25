---
title: "Vaše první transakce"
description: "Půlhodinový průvodce. Přidáte bankovní účet, zaznamenáte platbu a příjem, vystavíte zákazníkovi fakturu, přijmete úhradu a výsledek si přečtete na kartě Souhrn."
sourceHash: "a1d2e2c4a81c"
---
Tento průvodce provede novou, prázdnou firmu tím, co většina firem dělá každý týden. Chcete-li, použijte zkušební firmu: na obrazovce `Businesses` vytvořte firmu s názvem „Cvičná“ a potom ji odstraňte. Viz [Cvičte ve zkušební firmě](/start/practice-business/).

## 1. Zapněte karty

Klikněte na `Customize` a zaškrtněte `Bank and Cash Accounts`, `Receipts`, `Payments`, `Customers` a `Sales Invoices`. Klikněte na `Update`.

## 2. Přidejte bankovní účet

1. Otevřete kartu `Bank and Cash Accounts` a klikněte na `New Bank or Cash Account`.
2. Do pole `Name` napište, jak účtu říkáte, například „Firemní běžný účet“.
3. Klikněte na `Create`.

Účet začíná na nule. Pokud na vašem skutečném účtu už peníze jsou, sdělíte to Manageru v části `Settings` → `Starting Balances`. Viz [Počáteční zůstatky](/accountants/starting-balances/). Pro účely tohoto průvodce nechte účet na nule.

Podívejte se teď na kartu `Summary`. Pod nadpisem `Assets` přibyl nový řádek: `Cash & cash equivalents`. Tento účet za vás přidal Manager.

## 3. Zaznamenejte peníze, které vložil vlastník

Z prázdného účtu nelze utrácet, proto nejprve zaznamenejte peníze vlastníka.

1. Pomocí `Customize` zapněte kartu `Capital Accounts`, otevřete ji, klikněte na `New Capital Account`, zadejte jméno vlastníka a klikněte na `Create`.
2. Otevřete kartu `Receipts` a klikněte na `New Receipt`.
3. Nastavte pole `Date`. V poli `Received in` vyberte svůj bankovní účet.
4. Na prvním řádku vyberte v poli `Account` položku `Capital Accounts` a potom vyberte vlastníka.
5. Jako částku zadejte 5,000. Klikněte na `Create`.

Na kartě `Summary` má účet `Cash & cash equivalents` hodnotu 5,000.00 a stejnou hodnotu má i řádek `Capital Accounts` v části `Equity`. Zisk je stále nulový: peníze vlastníka nejsou výnos.

## 4. Vytvořte nákladový účet a zaplaťte účet za nájem

Manager neobsahuje žádný hotový seznam výnosových a nákladových účtů. Vytvoříte si ty, které vaše firma potřebuje.

1. Přejděte na `Settings` → `Chart of Accounts`.
2. Na straně `Profit and Loss Statement` klikněte na `New Account`.
3. Pojmenujte účet „Nájem“ a klikněte na `Create`. Stejně vytvořte účty „Prodej“ a „Kancelářské potřeby“.

Nyní zaplaťte nájem:

1. Otevřete kartu `Payments` a klikněte na `New Payment`.
2. Nastavte pole `Date` a v poli `Paid from` vyberte bankovní účet.
3. V poli `Payee` vyberte `Other` a napište jméno pronajímatele.
4. Na řádku vyberte v poli `Account` účet `Rent` a zadejte 800.
5. Klikněte na `Create`.

Karta `Summary` teď mezi náklady ukazuje účet `Rent` s částkou 800.00, čistou ztrátu 800.00 a 4,200.00 v bance.

## 5. Vystavte zákazníkovi fakturu

1. Otevřete kartu `Customers`, klikněte na `New Customer`, zadejte jméno a klikněte na `Create`.
2. Otevřete kartu `Sales Invoices` a klikněte na `New Sales Invoice`.
3. Nastavte pole `Issue date` a vyberte zákazníka v poli `Customer`.
4. Na řádku vyplňte pole `Description`, v poli `Account` vyberte účet `Sales`, do pole `Qty` zadejte 1 a do pole `Unit price` zadejte 1,500.
5. Klikněte na `Create`.

Nyní vidíte fakturu tak, jak ji uvidí zákazník. K jejímu odeslání použijte tlačítko `Print`, `PDF` nebo `Email`.

Zkontrolujte kartu `Summary`: účet `Accounts receivable` má hodnotu 1,500.00 a účet `Sales` také 1,500.00. Máte zisk 700.00 a zůstatek v bance se nezměnil. Prodej se počítá od data faktury bez ohledu na to, zda jste už dostali zaplaceno.

V seznamu na kartě `Sales Invoices` je u faktury ve sloupci `Balance due` částka 1,500.00.

## 6. Přijměte úhradu

1. Otevřete fakturu tlačítkem `View`.
2. Klikněte na `Copy to` a potom na `New Receipt`.
3. Manager vyplní zákazníka, účet `Accounts receivable`, fakturu a částku, která ještě zbývá uhradit. V poli `Received in` vyberte bankovní účet a nastavte pole `Date`.
4. Klikněte na `Create`.

Faktura má nyní stav `Paid in full`. Na kartě `Summary` je účet `Accounts receivable` zpět na nule a v bance je 5,700.00. Zisk je stále 700.00, protože úhrada pouze proměnila jedno aktivum (dluh zákazníka vůči vám) v jiné (peníze).

## 7. Přečtěte si výsledek

Na kartě `Summary` byste měli vidět:

| Rozvaha | | Výkaz zisku a ztráty | |
|---|--:|---|--:|
| Hotovost a ekvivalenty hotovosti | 5,700.00 | Prodej | 1,500.00 |
| Kapitálové účty | 5,000.00 | Nájem | 800.00 |
| Zadržený zisk | 700.00 | Čistý zisk (ztráta) | 700.00 |

`Retained earnings` je název, kterým Manager označuje zisk, který si firma ponechala. Vždy se rovná veškerému dosavadnímu zisku, takže rozvaha je vyrovnaná: 5,700 aktiv, z toho 5,000 od vlastníka a 700 vydělaných.

Klikněte na kteroukoli z částek. Každá otevře transakce, ze kterých se skládá.

## Co jste se naučili

- Přijaté peníze jsou **příjem**. Vydané peníze jsou **platba**. Každý z nich potřebuje bankovní nebo hotovostní účet a účet, který říká, za co peníze byly.
- **Prodejní faktura** zaznamená výnos v den, kdy fakturujete, a dluh, který vám zákazník má zaplatit. **Příjem** proti účtu `Accounts receivable` tento dluh vyrovná.
- Některé účty vytváří Manager. Výnosové a nákladové účty vytváříte vy.
- Karta `Summary` vždy ukazuje aktuální stav. Nic není třeba zaúčtovávat ani uzavírat.

## Kam dál

- [Nastavení naostro](/start/setup-checklist/)
- [Bankovní a hotovostní účty](/banking/bank-accounts/)
- [Prodejní faktury](/sales/sales-invoices/)
- [Účetnictví za deset minut](/concepts/the-big-picture/), pokud pro vás výše uvedené pojmy byly nové
