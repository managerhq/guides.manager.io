---
title: "統制賬目"
description: "資產負債表上彙總客戶、供應商、銀行賬戶及其他明細分類賬的項目，以及如何把它們拆分。"
sourceHash: "9ddcd3f29660"
---
統制賬目是資產負債表上的一行，代表許多個別結餘。

::: owner
資產負債表上的`Accounts receivable`說明客戶合共欠你 12,400，卻沒有說明是誰欠的。`Customers`標籤頁則有：每位客戶各有自己的結餘，這些結餘加起來就是 12,400。資產負債表上的那一行是統制賬目，它背後的客戶清單稱為明細分類賬。
:::

## Manager 建立的統制賬目

| 明細分類賬（標籤頁） | 預設統制賬目 | 所在位置 |
|---|---|---|
| `Bank and Cash Accounts` | `Cash & cash equivalents` | 資產 |
| `Customers` | `Accounts receivable` | 資產 |
| `Suppliers` | `Accounts payable` | 負債 |
| `Inventory Items` | `Inventory on hand` | 資產 |
| `Fixed Assets` | `Fixed assets, at cost`和`Fixed assets, accumulated depreciation` | 資產 |
| `Intangible Assets` | `Intangible assets, at cost`和`Intangible assets, accumulated amortization` | 資產 |
| `Investments` | `Investments` | 資產 |
| `Employees` | `Employee clearing account` | 負債 |
| `Capital Accounts` | `Capital Accounts` | 股東權益 |
| `Special Accounts` | `Special Accounts` | 資產 |

當你在相應的標籤頁上加入第一筆記錄時，統制賬目就會出現。

## 在交易中使用統制賬目

當你在某一行選用統制賬目，Manager 會問你指的是哪個明細賬目：

- `Accounts receivable`要求選擇`Customer`，也可選擇`Invoice`。
- `Accounts payable`要求選擇`Supplier`，也可選擇`Invoice`。
- `Fixed assets, at cost`要求選擇`Fixed asset`。
- `Capital Accounts`要求選擇資本賬戶。
- `Employee clearing account`要求選擇`Employee`。

如果明細賬目留空，Manager 無從得知要更改誰的結餘，便會把金額記入`Suspense`。

## 為甚麼可能需要多於一個

預設情況下，每類明細分類賬只有一行。有時這並不足夠：

| 情況 | 要建立的自訂統制賬目 |
|---|---|
| 信用卡是債務，不是資產 | 為銀行賬戶建立一個屬於負債的統制賬目「信用卡」 |
| 你想每間銀行各佔一行 | 每間銀行一個統制賬目 |
| 與關連人士之間的借出和借入款項，以特別賬戶記錄 | 資產之下的「應收貸款」和負債之下的「應付貸款」 |
| 車輛和機器分開列示 | 「車輛，成本價」、「機器，成本價」，以及相應的累積折舊賬目 |
| 原材料和製成品分開列示 | 兩個存貨統制賬目 |
| 貿易和非貿易應收款項 | 兩個客戶統制賬目 |
| 應付工資和員工貸款 | 兩個員工統制賬目 |

## 建立自訂統制賬目

1. 前往`Settings` → `Control Accounts`。
2. 選擇它所屬的明細分類賬種類。
3. 按`New Control Account`。
4. 輸入`Name`，可選填`Code`，並選擇它在資產負債表上所屬的`Group`。按`Create`。

## 把記錄撥歸其下

某類明細分類賬只要有至少一個自訂統制賬目，該類的每筆記錄在表格上就會有`Control account`欄位。

1. 用`Edit`開啟記錄：銀行賬戶、客戶、固定資產等等。
2. 在`Control account`中選擇統制賬目。
3. 按`Update`。

欄位留空的話，記錄會留在預設統制賬目。固定資產有兩個欄位，一個用於成本，一個用於累積折舊。

該記錄的所有交易，不論過去還是將來的，都會即時轉到新的統制賬目。如果再沒有記錄使用預設統制賬目，它就會從賬目表中消失。但它仍然是預設賬目：只要有新記錄的`Control account`欄位留空，它就會重新出現。

::: example 按類別劃分固定資產
某企業想把土地及樓宇、汽車和傢俬分行列示，並各自附有累積折舊。

1. 在`Settings` → `Control Accounts`之下，為固定資產成本建立三個統制賬目：「土地及樓宇」、「汽車」和「傢俬」。
2. 再為累積折舊建立三個：「土地及樓宇，累積折舊」，其餘兩類照此辦理。
3. 把六個賬目全部放在資產負債表的同一個群組內，讓每一行成本與其折舊並列。
4. 在`Fixed Assets`標籤頁上編輯每項資產，並選擇它的兩個統制賬目。
:::

::: example 信用卡
1. `Settings` → `Control Accounts`，種類選銀行賬戶，`New Control Account`，名稱「信用卡」，群組`Liabilities`。
2. `Bank and Cash Accounts` → `New Bank or Cash Account`，名稱「公司 Visa」，`Control account`選「信用卡」。
3. 把信用卡購物記錄為由「公司 Visa」支付的付款。把償還卡數記錄為由你的銀行賬戶轉到「公司 Visa」的轉戶。

信用卡的結餘現在顯示在負債之下。
:::

## 不再需要時

用`Edit`開啟統制賬目，並剔選`Inactive`。它會從選擇清單中隱藏，但保留其過往記錄。只有你自己建立的統制賬目才可以停用，內置的不可以。
