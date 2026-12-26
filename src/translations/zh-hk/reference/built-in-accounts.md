---
title: "內置賬目"
description: "參考資料：Manager 自行建立的每個賬目、它所在的位置、甚麼情況下會出現，以及它的用途。"
sourceHash: "1efad2ad0ded"
---
當你開始使用各項功能時，Manager 會在你的[賬目表](/accountants/chart-of-accounts/)中加入相應的賬目。你可以為它們改名、加上編碼，以及把它們移到另一個群組。只要需要它們的功能仍在使用，你就不能刪除它們。當該功能不再使用時，它們便會消失。

## 資產負債表：資產

| 賬目 | 何時出現 | 內容 |
|---|---|---|
| `Cash & cash equivalents` | 你新增銀行或現金賬戶時 | 所有銀行及現金賬戶的總額 |
| `Accounts receivable` | 你新增客戶時 | 客戶欠你的款項 |
| `Inventory on hand` | 你新增存貨項目時 | 你擁有的存貨的成本 |
| `Negative inventory clearing` | 你新增存貨項目時 | 擁有數量為零或負數的項目所附帶的成本。通常是空的 |
| `Fixed assets, at cost` | 你新增固定資產時 | 你購買固定資產所付的金額 |
| `Fixed assets, accumulated depreciation` | 你新增固定資產時 | 至今已計提的折舊（負數金額） |
| `Intangible assets, at cost` | 你新增無形資產時 | 你購買無形資產所付的金額 |
| `Intangible assets, accumulated amortization` | 你新增無形資產時 | 至今已計提的攤銷 |
| `Investments` | 你新增投資時 | 按市值計算的投資 |
| `Special Accounts` | 你新增特別賬戶時 | 預設統制賬目下所有特別賬戶的總額 |
| `Billable time` | 你記錄計費時間時 | 已完成但尚未開立發票的工作 |
| `Billable expenses` | 你啟用計費開支時 | 將會轉收客戶的成本 |
| `Withholding tax receivable` | 你在`Settings` → `Withholding tax`中啟用時 | 客戶已預扣、尚待取得證明書的稅款 |
| `Withholding tax` | 你記錄預扣稅收據時 | 已獲證明、你可以申索的預扣稅 |

## 資產負債表：負債

| 賬目 | 何時出現 | 內容 |
|---|---|---|
| `Accounts payable` | 你新增供應商時 | 你欠供應商的款項 |
| `Tax payable` | 你新增設有稅率並使用預設賬目的稅務編碼時 | 已收稅款減已付稅款：你欠稅務機關的金額 |
| `Employee clearing account` | 你新增員工時 | 你欠員工的款項，或員工欠你的款項 |
| `Expense claims` | 你新增開支付款人時 | 你欠代墊業務開支的人的款項 |
| `Withholding tax payable` | 你在`Settings` → `Withholding tax`中啟用時 | 你從供應商預扣、須繳交稅務機關的稅款 |
| `Interdivisional loan` | 你新增部門時 | 各部門之間互相拖欠的款項。就整個企業而言，淨額為零 |

## 資產負債表：權益

| 賬目 | 何時出現 | 內容 |
|---|---|---|
| `Retained earnings` | 一直存在 | 至今的全部盈虧，加上開始結餘的對應金額及直接過賬的金額 |
| `Capital Accounts` | 你新增資本賬戶時 | 東主的權益 |
| `Inter Account Transfers` | 你新增銀行或現金賬戶時 | 結算賬目，用於以獨立的付款和收款記錄的轉賬。應為零 |
| `Suspense` | 一直存在，但只在有結餘時才顯示 | Manager 無法歸類的金額。應為零 |

## 收益表：收入

| 賬目 | 何時出現 | 內容 |
|---|---|---|
| `Inventory - sales` | 你新增存貨項目時 | 存貨項目的銷售額 |
| `Billable time - invoiced` | 你記錄計費時間時 | 已開立發票的時間 |
| `Billable time - movement` | 你記錄計費時間時 | 已記錄的時間減已開立發票或已銷賬的時間 |
| `Billable expenses - invoiced` | 你啟用計費開支時 | 已轉收客戶的開支 |
| `Late payment fees` | 你記錄過期付款手續費時 | 向客戶收取的費用 |
| `Investment gains (losses)` | 你新增投資時 | 投資市值的變動 |

## 收益表：開支

| 賬目 | 何時出現 | 內容 |
|---|---|---|
| `Inventory - cost` | 你新增存貨項目時 | 已售存貨項目的成本 |
| 存貨銷賬 | 你記錄存貨銷賬時 | 已銷賬存貨的成本 |
| `Billable expenses - cost` | 你啟用計費開支時 | 已轉收客戶的開支的成本 |
| `Fixed assets - depreciation` | 你新增固定資產時 | 本期的折舊 |
| `Fixed assets - loss on disposal` | 你處置固定資產時 | 已處置資產的賬面值減出售所得 |
| `Intangible assets - amortization` | 你新增無形資產時 | 本期的攤銷 |
| `Intangible assets - loss on disposal` | 你處置無形資產時 | 已處置無形資產的賬面值減出售所得 |
| `Foreign exchange gains (losses)` | 你新增外幣時 | 已實現及未實現的匯兌損益 |
| `Rounding expense` | 你在銷售發票上使用`Rounding`時 | 捨入差額 |

## 統制賬目及其自訂版本

上面許多資產負債表賬目都是統制賬目：以一行顯示一個明細分類賬的總額。你可以在`Settings` → `Control Accounts`下為每一類建立更多統制賬目，並把記錄指派給它們。一旦再沒有記錄使用預設的統制賬目，它便會消失。請參閱[統制賬目](/accountants/control-accounts/)。

## 你自行建立的賬目

其餘的一切：服務的銷售賬目、各項日常開支、貸款、股本、應計項目及預付款項。請參閱[賬目表](/accountants/chart-of-accounts/)。
