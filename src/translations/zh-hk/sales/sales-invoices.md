---
title: "銷售發票"
description: "建立發票，了解表格上的每個選項，以及看懂發票的狀況。"
sourceHash: "dc61139d94e2"
---
銷售發票告訴客戶欠你多少款項，以及何時到期。在你的賬簿中，它在發放日期做兩件事：記錄收入，以及記錄客戶欠你款項。

::: note 即場付款？你不需要發票
發票用於稍後付款的客戶。如果客戶在銷售時付款，請改為記錄一筆收款，並在該行選擇你的銷售賬目或項目：參閱[現金銷售](/banking/receipts-and-payments/#a-cash-sale)。例外情況是涉及預扣稅的銷售，即使即場付清，也必須使用發票。
:::

用`Customize`開啟`Customers`和`Sales Invoices`。

## 建立發票

打開`Sales Invoices`，按`New Sales Invoice`。

### 表格頂部

| 欄位 | 輸入內容 |
|---|---|
| `Issue date` | 發票的日期。收入由這一天起計算 |
| `Due date` | `Immediate`、`Net`（發放日期後若干日），或`By`（指定日期） |
| `Reference` | 發票編號。剔選`Automatic reference`，Manager 便會採用已用過的最大編號之後的下一個號碼。系統只會讀取現有參考編號中的數字，所以使用自動編號時應避免 INV- 之類的前綴：參閱[清單及批次工具](/customize/lists-and-bulk-tools/#reference-numbers) |
| `Customer` | 你向誰開出發票。對方的付款條款和賬單地址會自動填入 |
| `Sales Quote`、`Sales Order` | 可選。連結到這張發票所源自的報價單或訂單。選擇客戶後才會顯示 |
| `Billing address` | 取自客戶記錄。你可以為這張發票更改 |
| `Exchange rate` | 只適用於使用外幣的客戶 |
| `Description` | 可選。整張發票的標題 |

### 各行

| 欄 | 輸入內容 |
|---|---|
| `Item` | 存貨項目、非存貨項目或存貨組合。選擇後會填入敘述、價格、賬目和稅務編碼 |
| `Account` | 該行的收入賬目。如果已選擇項目，便會自動填入 |
| `Description` | 你收費的內容 |
| `Qty` | 數量 |
| `Unit price` | 每一件的價格 |
| `Discount` | 開啟折扣欄後才會顯示。可輸入百分比或金額 |
| `Tax Code` | 設有稅務編碼後才會顯示 |
| `Project`、`Division` | 使用這些功能時才會顯示（前者指工作項目：Manager 把它和行上選擇貨品的欄同樣顯示為「項目」） |

行總額 = `Qty` × `Unit price` − `Discount`。按`Add line`可加入更多行。

在`Discount`欄輸入的折扣不會記入獨立的賬目。它會令該行的金額減少，記錄的收入因而較少，與你直接輸入較低的價格完全一樣。如果想在賬目中把給予的折扣顯示為一個數字，請改為另加一行：選擇「給予折扣」之類的賬目，描述該折扣，並以負數的`Unit price`輸入。

你不一定要使用項目。業務簡單的話，輸入敘述、選擇銷售賬目，再輸入價格便可。經常銷售相同的東西時，項目可以省卻輸入的工夫：參閱下文的[非存貨項目](#non-inventory-items)。

### 選項

各行下方是一列方格。每個方格為這張發票開啟一項功能。

| 選項 | 用途 |
|---|---|
| `Column` → `Line number`、`Description`、`Discount` | 顯示這些欄 |
| `Amounts are tax inclusive` | 你輸入的價格已包含稅款。不剔選的話，稅款會另外加上 |
| `Rounding` | 把發票總額四捨五入。差額記入`Rounding expense` |
| `Withholding tax` | 適用於付款給你時必須預扣稅款的客戶。參閱[預扣稅](/tax/withholding-tax/) |
| `Early payment discount` | 在若干日內付款可享折扣 |
| `Late payment fees` | 遲付款時按每月百分比收費。參閱[過期付款手續費及提前付款折扣](/sales/late-fees-and-discounts/) |
| `Total amount in base currency` | 適用於外幣發票，同時印出以你本身貨幣計算的總額 |
| `Custom title` | 取代頂部的「發票」一詞，例如改為「稅務發票」 |
| `Custom theme` | 使用另一種版面。參閱[主題及頁腳](/customize/themes-and-footers/) |
| `Hide` → `Due date`、`Balance due` | 不在列印的發票上顯示這些項目 |
| `Show item images`、`Show tax amount column` | 在列印的發票上加入這些內容 |
| `Also acts as delivery note` | 適用於包含存貨項目的發票：貨品會隨這張發票離開你的存貨。參閱[Manager 記錄的各種數量](/inventory/quantities/) |
| `Footers` | 底部的文字，例如銀行資料 |
| `Closed invoice` | 只在現有發票上出現。在供你選擇發票的清單中隱藏這張發票 |

按`Create`。你會看到完成的發票。

::: tip 一次設定
如果你在每張發票上都剔選相同的選項，請把它們設為預設值。在`Sales Invoices`清單上按`Form Defaults`，按新發票應有的初始狀態填寫表格，然後按`Update`。常見的預設值有自動編號、付款條款和頁腳。參閱[清單及批次工具](/customize/lists-and-bulk-tools/)。
:::

## 由現有文件開始

你很少需要從頭輸入一張發票。

| 起點 | 方法 |
|---|---|
| 內容相同的舊發票 | 打開它，按`Clone` |
| 報價單、訂單或送貨單 | 打開它，按`Copy to` → `New Sales Invoice`。參閱[報價單及訂單](/sales/quotes-and-orders/) |
| 你轉售的貨品的購貨發票 | 打開它，按`Copy to` → `New Sales Invoice`。各行會以你的銷售價格帶過來。請選擇客戶 |
| 計費時間與開支 | 由`Customers`標籤頁的`Uninvoiced`欄開始。參閱[計費時間及開支](/sales/billable-time/) |

::: tip 把舊價格更新
複製而來的發票會沿用來源文件的價格。如果你其後更改過某個項目的價格，請清除該行的`Item`欄位，再重新選擇同一個項目。Manager 會填入該項目現時的價格，以及它慣用的敘述、數量和稅務編碼，所以之後請檢查這些內容。這個方法適用於所有設有項目的表格。
:::

## 發出發票

在發票的檢視畫面上：

- `Print`會列印發票。
- `PDF`會下載發票。
- 設定好[電郵](/customize/email/)後，`Email`會把發票作為 PDF 附件發送。

## 發票對賬目的影響

一張金額為 1,000 另加 10% 稅的發票：

| 賬目 | 借方 | 貸方 |
|---|--:|--:|
| 應收賬款（該客戶） | 1,100.00 | |
| 銷售 | | 1,000.00 |
| 應付稅款 | | 100.00 |

如果各行包含存貨項目，這些貨品的成本會在同一天由`Inventory on hand`轉到`Inventory - cost`。參閱[存貨成本計算](/inventory/costing/)。

## 狀況

`Status`欄告訴你每張發票的現況。

| 狀況 | 含義 |
|---|---|
| `Coming due` | 未付款，而到期日尚未過去 |
| `Overdue` | 未付款，而到期日已過 |
| `Paid in full` | 已沒有款項待付 |
| `Overpaid` | 就該發票收到的款項多於其總額 |

`Balance due`顯示尚未支付的金額。按一下可查看用於該發票的付款和貸方金額。`Days to Due Date`和`Days overdue`有助你按緊急程度排序。

記錄付款的方法見[收取款項](/sales/getting-paid/)。

## 更改或取消發票

- **發票有錯，而客戶尚未據此行事**：按`Edit`修改發票。
- **客戶已經收到發票**：保留發票不變，並開出[應付折讓通知書](/sales/credit-notes/)（即發給客戶的貸項通知單），讓你和客戶的記錄顯示相同的文件。
- **誤開的發票**：先按`Edit`，再按`Delete`。已有付款記入的發票，要先更改該付款才可以刪除。

如果發票的日期在已鎖定的期間內，請參閱[鎖定日期](/accountants/lock-date/)。

## 非存貨項目

如果你經常就相同的服務收費，請在`Settings` → `Non-inventory Items`之下建立一次。每個項目都有名稱、預設敘述、銷售價格、收入賬目和稅務編碼。在行上選擇該項目，便會全部填入。

非存貨項目沒有存貨數量，也沒有成本。存放在貨倉的貨品請使用[存貨項目](/inventory/basics/)。

## 重複開出的發票

如果某位客戶每月都收取相同金額，請在`Settings` → `Recurring Transactions`之下設定重複的銷售發票，或打開一張現有發票，使用`Copy to` → `New Recurring Sales Invoice`。參閱[重覆交易](/customize/recurring-transactions/)。

## 有用的報告

| 報告 | 顯示內容 |
|---|---|
| `Aged Receivables` | 按賬齡列出未付款的發票 |
| `Sales Invoice Totals by Customer` | 某段期間內你向誰銷售得最多 |
| `Sales Invoice Totals by Item` | 你銷售得最多的是甚麼 |
| `Sales Invoice Totals by Custom Field` | 按你自訂的欄位（例如銷售員）分組的銷售額 |

這三份總額報告只計算銷售發票。只記錄為收款而沒有發票的銷售不在其中，因此它們的總額可能低於你的銷售賬目。

`Sales Invoice Totals by Custom Field`可以按發票、發票行、客戶、存貨項目或非存貨項目上的自定項目分組。這足以回答大部分問題：按銷售員劃分的銷售額（發票上的欄位）、按國家劃分（客戶上的欄位）、按品牌劃分（項目上的欄位）。欄位留空的銷售不會列入報告。參閱[自定項目](/customize/custom-fields/)（Manager 稱為「自定項目」）。
