---
title: "內建帳戶"
description: "參考：Manager 自行建立的每一個帳戶，包括它的位置、出現的條件和用途。"
sourceHash: "1efad2ad0ded"
---
當您開始使用各項功能時，Manager 會把帳戶加入您的[會計科目表](/accountants/chart-of-accounts/)。您可以為這些帳戶重新命名、指定編碼，或把它們移到其他群組。只要需要該帳戶的功能仍在使用，就無法刪除它；功能不再使用時，帳戶會自行消失。

## 資產負債表：資產

| 帳戶 | 出現的條件 | 內容 |
|---|---|---|
| `Cash & cash equivalents` | 新增銀行或現金帳戶 | 所有銀行及現金帳戶的合計 |
| `Accounts receivable` | 新增客戶 | 客戶欠您的款項 |
| `Inventory on hand` | 新增庫存品項 | 您擁有的庫存的成本 |
| `Negative inventory clearing` | 新增庫存品項 | 持有數量為零或負數的品項所帶的成本。正常情況下為空 |
| `Fixed assets, at cost` | 新增固定資產 | 您為固定資產支付的金額 |
| `Fixed assets, accumulated depreciation` | 新增固定資產 | 截至目前已提列的折舊（負數金額） |
| `Intangible assets, at cost` | 新增無形資產 | 您為無形資產支付的金額 |
| `Intangible assets, accumulated amortization` | 新增無形資產 | 截至目前已提列的攤銷 |
| `Investments` | 新增投資 | 按市場價值計算的投資 |
| `Special Accounts` | 新增特別帳戶 | 使用預設統制帳戶的特別帳戶合計 |
| `Billable time` | 記錄計費時間 | 已完成但尚未開立帳單的工作 |
| `Billable expenses` | 啟用可收費開支 | 要轉向客戶收取的成本 |
| `Withholding tax receivable` | 在`Settings` → `Withholding tax`中啟用 | 客戶已預扣、尚待取得扣繳憑單的稅款 |
| `Withholding tax` | 記錄預扣稅收據 | 已取得憑證、可供您抵減的預扣稅 |

## 資產負債表：負債

| 帳戶 | 出現的條件 | 內容 |
|---|---|---|
| `Accounts payable` | 新增供應商 | 您欠供應商的款項 |
| `Tax payable` | 新增設有稅率且使用預設帳戶的稅項 | 代收的稅款減去已付的稅款：您欠稅務機關的金額 |
| `Employee clearing account` | 新增員工 | 您欠員工的款項，或員工欠您的款項 |
| `Expense claims` | 新增費用報銷支付人 | 您欠代墊營業成本的人的款項 |
| `Withholding tax payable` | 在`Settings` → `Withholding tax`中啟用 | 您向供應商預扣、應繳給稅務機關的稅款 |
| `Interdivisional loan` | 新增部門 | 各部門之間互欠的款項。就整個企業而言淨額為零 |

## 資產負債表：權益

| 帳戶 | 出現的條件 | 內容 |
|---|---|---|
| `Retained earnings` | 一律存在 | 截至目前的全部損益，加上起始餘額的對方金額和直接過帳的金額 |
| `Capital Accounts` | 新增資本帳戶 | 業主的權益 |
| `Inter Account Transfers` | 新增銀行或現金帳戶 | 過渡帳戶，用於以個別的付款和收款記錄的轉帳。餘額應為零 |
| `Suspense` | 一律存在，但只在有餘額時顯示 | Manager 無法歸類的金額。餘額應為零 |

## 損益表：收益

| 帳戶 | 出現的條件 | 內容 |
|---|---|---|
| `Inventory - sales` | 新增庫存品項 | 庫存品項的銷售額 |
| `Billable time - invoiced` | 記錄計費時間 | 已開立帳單的時間 |
| `Billable time - movement` | 記錄計費時間 | 已記錄的時間減去已開立帳單或已沖銷的時間 |
| `Billable expenses - invoiced` | 啟用可收費開支 | 已轉向客戶收取的開支 |
| `Late payment fees` | 記錄逾期付款手續費 | 向客戶收取的手續費 |
| `Investment gains (losses)` | 新增投資 | 投資市場價值的變動 |

## 損益表：費用

| 帳戶 | 出現的條件 | 內容 |
|---|---|---|
| `Inventory - cost` | 新增庫存品項 | 已售出庫存品項的成本 |
| 庫存銷帳 | 記錄庫存銷帳 | 已銷帳庫存的成本 |
| `Billable expenses - cost` | 啟用可收費開支 | 已轉向客戶收取的開支的成本 |
| `Fixed assets - depreciation` | 新增固定資產 | 當期的折舊 |
| `Fixed assets - loss on disposal` | 處分固定資產 | 已處分資產的帳面價值減去處分所得 |
| `Intangible assets - amortization` | 新增無形資產 | 當期的攤銷 |
| `Intangible assets - loss on disposal` | 處分無形資產 | 已處分無形資產的帳面價值減去處分所得 |
| `Foreign exchange gains (losses)` | 新增外幣 | 已實現和未實現的匯兌損益 |
| `Rounding expense` | 在銷售帳單上使用`Rounding` | 捨入差額 |

## 統制帳戶及其自訂版本

上面的資產負債表帳戶中，有許多是統制帳戶：用一行彙總一本明細分類帳。您可以在`Settings` → `Control Accounts`下為每一種再建立更多統制帳戶，並把記錄指派給它們。一旦預設的統制帳戶不再被任何記錄使用，它就會消失。請參閱[統制帳戶](/accountants/control-accounts/)。

## 您自己建立的帳戶

其餘的一切：服務的銷售帳戶、所有一般費用、借款、股本、應計項目和預付款項。請參閱[會計科目表](/accountants/chart-of-accounts/)。
