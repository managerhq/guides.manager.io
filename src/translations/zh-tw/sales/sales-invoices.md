---
title: "銷售帳單"
description: "建立帳單，了解表單上的每一個選項，並看懂帳單狀態。"
sourceHash: "dc61139d94e2"
---
銷售帳單告訴客戶欠您多少錢、何時要付。在您的帳簿中，它在發行日期當天做兩件事：記錄收益，並記錄客戶欠您款項。

::: note 當場付款？您不需要帳單
帳單是給稍後付款的客戶使用的。如果客戶在銷售當下付款，請改為記錄一筆收款，並在該行選擇您的銷售帳戶或項目：請參閱[現金銷售](/banking/receipts-and-payments/#a-cash-sale)。例外情況是有預扣稅的銷售，即使當場付清，也必須使用帳單。
:::

請用`Customize`開啟`Customers`和`Sales Invoices`。

## 建立帳單

開啟`Sales Invoices`，按一下`New Sales Invoice`。

### 表單上方

| 欄位 | 輸入內容 |
|---|---|
| `Issue date` | 帳單的日期。收益從這一天起算 |
| `Due date` | `Immediate`（立即到期）、`Net`（發行日期後若干天），或`By`（指定的固定日期） |
| `Reference` | 帳單號碼。勾選`Automatic reference`，Manager 就會使用已用過的最大號碼的下一號。系統只讀取現有編號中的數字，所以使用自動編號時請避免 INV- 之類的前置字元：請參閱[清單與批次工具](/customize/lists-and-bulk-tools/#reference-numbers) |
| `Customer` | 開立帳單的對象。對方的付款條件和帳單地址會自動填入 |
| `Sales Quote`、`Sales Order` | 選填，連結到這張帳單所依據的報價單或訂單。選擇客戶之後才會顯示 |
| `Billing address` | 取自客戶資料。您可以只為這張帳單變更 |
| `Exchange rate` | 僅用於使用外幣的客戶 |
| `Description` | 選填，整張帳單的標題說明 |

### 明細行

| 欄 | 輸入內容 |
|---|---|
| `Item` | 庫存品項、非庫存項目或庫存組合。選擇後會填入說明、價格、帳戶和稅項 |
| `Account` | 該行的收益帳戶。如果選了項目，就會自動填入 |
| `Description` | 您收費的內容 |
| `Qty` | 數量 |
| `Unit price` | 一個單位的價格 |
| `Discount` | 開啟折扣欄之後才會顯示。可輸入百分比或金額 |
| `Tax Code` | 有了稅項之後才會顯示 |
| `Project`、`Division` | 有使用時才會顯示 |

行合計 = `Qty` × `Unit price` − `Discount`。按一下`Add line`可新增更多行。

在`Discount`欄輸入的折扣不會記入獨立的帳戶。它會讓該行金額變小，所以記錄的收益較少，就跟您直接輸入較低的價格完全一樣。如果您想在帳上看到給出去的折扣金額，請改為另外新增一行：選擇「銷貨折扣」之類的帳戶，說明這項折扣，並把它輸入為負數的`Unit price`。

您不一定要使用項目。業務單純的話，只要輸入說明、選擇銷售帳戶並輸入價格即可。重複銷售相同的東西時，項目可以省下打字的工夫：請參閱下文的[非庫存項目](#non-inventory-items)。

### 選項

明細行下方有一排核取方塊。每一個都會為這張帳單開啟一項功能。

| 選項 | 作用 |
|---|---|
| `Column` → `Line number`、`Description`、`Discount` | 顯示這些欄 |
| `Amounts are tax inclusive` | 您輸入的價格已經含稅。未勾選時，稅額會另外加上去 |
| `Rounding` | 把帳單總額四捨五入。差額記入`Rounding expense` |
| `Withholding tax` | 用於付款給您時必須預扣稅款的客戶。請參閱[預扣稅](/tax/withholding-tax/) |
| `Early payment discount` | 若在若干天內付款，就提供折扣 |
| `Late payment fees` | 逾期付款時按月收取一定的百分比。請參閱[逾期付款手續費與提前付款折扣](/sales/late-fees-and-discounts/) |
| `Total amount in base currency` | 用於外幣帳單，同時列印以您本國貨幣表示的總額 |
| `Custom title` | 取代頂端的「帳單」字樣，例如改為「稅務帳單」 |
| `Custom theme` | 使用不同的版面。請參閱[主題與頁尾](/customize/themes-and-footers/) |
| `Hide` → `Due date`、`Balance due` | 列印的帳單上不顯示這些資料 |
| `Show item images`、`Show tax amount column` | 把它們加到列印的帳單上 |
| `Also acts as delivery note` | 用於含有庫存品項的帳單：貨品隨這張帳單離開您的庫存。請參閱 [Manager 追蹤的各種數量](/inventory/quantities/) |
| `Footers` | 底部的文字，例如銀行資料 |
| `Closed invoice` | 用於現有的帳單。讓這張帳單不再出現在供您選擇帳單的清單中 |

按一下`Create`。您會看到完成的帳單。

::: tip 設定一次就好
如果您在每張帳單上都勾選相同的選項，請把它們設為預設值。在`Sales Invoices`清單上按一下`Form Defaults`，照著新帳單一開始應有的樣子填寫表單，然後按一下`Update`。常見的預設值有自動編號、付款條件和頁尾。請參閱[清單與批次工具](/customize/lists-and-bulk-tools/)。
:::

## 從現有的單據著手

您很少需要從頭輸入一張帳單。

| 起點 | 做法 |
|---|---|
| 先前內容相同的帳單 | 開啟它並按一下`Clone` |
| 報價單、訂單或出貨單 | 開啟它，選擇`Copy to` → `New Sales Invoice`。請參閱[報價單與訂單](/sales/quotes-and-orders/) |
| 您要轉售之貨品的採購帳單 | 開啟它，選擇`Copy to` → `New Sales Invoice`。明細行會以您的銷售價格帶過來。請選擇客戶 |
| 計費時間與開支 | 從`Customers`標籤的`Uninvoiced`欄著手。請參閱[計費時間與開支](/sales/billable-time/) |

::: tip 把舊價格更新成現行價格
複製而來的帳單會沿用原單據的價格。如果您在那之後變更過某個項目的價格，請清除該行的`Item`欄位，再重新選擇同一個項目。Manager 會填入該項目目前的價格，連同它平常的說明、數量和稅項，所以事後請檢查這些內容。每一種有項目的表單都可以這樣做。
:::

## 寄出帳單

在帳單的檢視畫面上：

- `Print`會列印帳單。
- `PDF` 會下載帳單。
- 設定好[電子郵件](/customize/email/)之後，`Email`會把帳單當作 PDF 附件寄出。

## 帳單對帳務的影響

一張金額 1,000 加 10% 稅的帳單：

| 帳戶 | 借方 | 貸方 |
|---|--:|--:|
| 應收帳款（該客戶） | 1,100.00 | |
| 銷售 | | 1,000.00 |
| 應付稅款 | | 100.00 |

如果明細行含有庫存品項，這些貨品的成本會在同一天從`Inventory on hand`轉到`Inventory - cost`。請參閱[庫存成本計算](/inventory/costing/)。

## 狀態

`Status`欄告訴您每張帳單目前的情況。

| 狀態 | 意義 |
|---|---|
| `Coming due` | 尚未付款，而且到期日還沒過 |
| `Overdue` | 尚未付款，而且到期日已過 |
| `Paid in full` | 已無待付金額 |
| `Overpaid` | 針對這張帳單收到的款項超過其總額 |

`Balance due`顯示尚未付清的金額。按一下可查看沖抵這張帳單的付款和折讓。`Days to Due Date`和`Days overdue`可協助您依緊急程度排序。

收款的記錄方式請參閱[收取款項](/sales/getting-paid/)。

## 變更或取消帳單

- **有錯誤，而客戶尚未據以處理**：按`Edit`編輯帳單並加以更正。
- **客戶已經收到帳單**：保留這張帳單，並開立[信用票據](/sales/credit-notes/)，讓您的記錄和客戶的記錄顯示相同的單據。
- **誤開的帳單**：先按`Edit`，再按`Delete`。已有付款沖抵的帳單，必須先變更該筆付款才能刪除。

如果帳單的日期落在已鎖定的期間內，請參閱[鎖定日期](/accountants/lock-date/)。

## 非庫存項目

如果您重複為相同的服務開立帳單，請在`Settings` → `Non-inventory Items`底下把它們建立一次。每個項目都有名稱、預設說明、銷售價格、收益帳戶和稅項。在明細行上選擇該項目，就會全部填入。

非庫存項目沒有庫存數量，也沒有成本。您存放在庫存中的貨品，請使用[庫存品項](/inventory/basics/)。

## 重複的帳單

對於每個月都收取相同金額的客戶，請在`Settings` → `Recurring Transactions`底下設定定期銷售帳單，或開啟現有的帳單並使用`Copy to` → `New Recurring Sales Invoice`。請參閱[定期交易](/customize/recurring-transactions/)。

## 實用的報表

| 報表 | 顯示內容 |
|---|---|
| `Aged Receivables` | 依帳齡列出的未付帳單 |
| `Sales Invoice Totals by Customer` | 某段期間內您對誰的銷售最多 |
| `Sales Invoice Totals by Item` | 您哪些東西賣得最多 |
| `Sales Invoice Totals by Custom Field` | 依您自訂的欄位（例如業務員）分組的銷售 |

這三份總額報表只計算銷售帳單。以收款記錄而沒有帳單的銷售不在其中，所以報表的合計可能低於您的銷售帳戶。

`Sales Invoice Totals by Custom Field`可以依帳單、帳單明細行、客戶、庫存品項或非庫存項目上的自訂欄位分組。這足以回答大多數問題：依業務員統計的銷售（帳單上的欄位）、依國家統計的銷售（客戶上的欄位）、依品牌統計的銷售（項目上的欄位）。該欄位為空白的銷售不會列入報表。請參閱[自訂欄位](/customize/custom-fields/)。
