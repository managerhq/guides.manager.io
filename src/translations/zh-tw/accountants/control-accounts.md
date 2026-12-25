---
title: "統制帳戶"
description: "資產負債表上用來彙總客戶、供應商、銀行帳戶和其他明細分類帳的項目，以及如何拆分它們。"
sourceHash: "9ddcd3f29660"
---
統制帳戶（Manager 的設定畫面上稱為「控管帳戶」）是資產負債表上的一行，代表許多筆個別的餘額。

::: owner
資產負債表上的`Accounts receivable`告訴您，客戶一共欠您 12,400。它沒有說是誰欠的。`Customers`標籤會告訴您：每位客戶各有自己的餘額，這些餘額加起來就是 12,400。資產負債表上的那一行就是統制帳戶。它背後的客戶清單稱為明細分類帳。
:::

## Manager 建立的統制帳戶

| 明細分類帳（標籤） | 預設的統制帳戶 | 所在位置 |
|---|---|---|
| `Bank and Cash Accounts` | `Cash & cash equivalents` | 資產 |
| `Customers` | `Accounts receivable` | 資產 |
| `Suppliers` | `Accounts payable` | 負債 |
| `Inventory Items` | `Inventory on hand` | 資產 |
| `Fixed Assets` | `Fixed assets, at cost`和`Fixed assets, accumulated depreciation` | 資產 |
| `Intangible Assets` | `Intangible assets, at cost`和`Intangible assets, accumulated amortization` | 資產 |
| `Investments` | `Investments` | 資產 |
| `Employees` | `Employee clearing account` | 負債 |
| `Capital Accounts` | `Capital Accounts` | 權益 |
| `Special Accounts` | `Special Accounts` | 資產 |

每一個都在您於對應的標籤上新增第一筆記錄時出現。

## 在交易中使用統制帳戶

當您在明細行上選了統制帳戶，Manager 會問您指的是哪一個明細帳戶：

- `Accounts receivable`會要求選擇`Customer`，也可以再選擇`Invoice`。
- `Accounts payable`會要求選擇`Supplier`，也可以再選擇`Invoice`。
- `Fixed assets, at cost`會要求選擇`Fixed asset`。
- `Capital Accounts`會要求選擇資本帳戶。
- `Employee clearing account`會要求選擇`Employee`。

如果您把明細帳戶留空，Manager 無從得知該變動誰的餘額，就會把金額過帳到`Suspense`。

## 為什麼您可能需要不只一個

預設的做法是每個明細分類帳只有一行。有時候這樣並不夠：

| 情況 | 要建立的自訂統制帳戶 |
|---|---|
| 信用卡是債務，不是資產 | 為銀行帳戶建立一個負債類的統制帳戶「信用卡」 |
| 您希望每家銀行各自顯示一行 | 每家銀行一個統制帳戶 |
| 與關係人之間的借貸款項，以特別帳戶記錄 | 資產之下的「應收借款」和負債之下的「應付借款」 |
| 車輛和機器分開顯示 | 「車輛，成本」、「機器，成本」，以及對應的累積折舊帳戶 |
| 原料和製成品分開顯示 | 兩個庫存統制帳戶 |
| 營業性與非營業性應收款項 | 兩個客戶統制帳戶 |
| 應付薪資和員工借款 | 兩個員工統制帳戶 |

## 建立自訂統制帳戶

1. 前往`Settings` → `Control Accounts`。
2. 選擇它所屬的明細分類帳種類。
3. 按一下`New Control Account`。
4. 輸入`Name`，視需要輸入`Code`，並選擇它在資產負債表上所屬的`Group`。按一下`Create`。

## 把記錄指派給它

某個明細分類帳只要有了至少一個自訂統制帳戶，該明細分類帳的每一筆記錄的表單上就會出現`Control account`欄位。

1. 用`Edit`開啟記錄：銀行帳戶、客戶、固定資產等等。
2. 在`Control account`中選擇統制帳戶。
3. 按一下`Update`。

欄位留空，記錄就留在預設的統制帳戶。固定資產有兩個欄位，一個用於成本，一個用於累積折舊。

該記錄的所有交易，不論過去或未來，都會立刻移到新的統制帳戶。如果再也沒有任何記錄使用預設的統制帳戶，它就會從會計科目表中消失。但它仍然是預設值：只要有一筆新記錄的`Control account`欄位留空，它就會再度出現。

::: example 按類別劃分固定資產
某企業希望土地及建築物、汽車和家具各自顯示一行，並各有自己的累積折舊。

1. 在`Settings` → `Control Accounts`之下，為固定資產的成本建立三個統制帳戶：「土地及建築物」、「汽車」和「家具」。
2. 再為累積折舊建立三個：「土地及建築物，累積折舊」，另外兩類也比照辦理。
3. 把這六個帳戶都放在資產負債表的同一個群組裡，讓每一行成本都與它的折舊排在一起。
4. 在`Fixed Assets`標籤上編輯每一項資產，並選擇它的兩個統制帳戶。
:::

::: example 信用卡
1. `Settings` → `Control Accounts`，種類選銀行帳戶，`New Control Account`，名稱「信用卡」，群組`Liabilities`。
2. `Bank and Cash Accounts` → `New Bank or Cash Account`，名稱「公司 Visa 卡」，`Control account`選「信用卡」。
3. 刷卡消費記為從「公司 Visa 卡」支出的付款。繳清卡費則記為從您的銀行帳戶轉到「公司 Visa 卡」的帳戶轉帳。

信用卡的餘額現在會顯示在負債之下。
:::

## 不再需要時

用`Edit`開啟統制帳戶，並勾選`Inactive`。它不會再出現在選單中，但會保留歷史記錄。只有您自己建立的統制帳戶可以停用，內建的不行。
