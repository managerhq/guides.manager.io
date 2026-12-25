---
title: "すべてのタブ"
description: "リファレンス：すべてのタブを表示順に並べ、それぞれの用途、必要なもの、説明しているガイドを示します。"
sourceHash: "befda6fa3c38"
---
タブは、タブ一覧の下にある`Customize`でオンとオフを切り替えます。4つのタブは常にオンです。レコードが入っているタブは、チェックを外しても表示されたままになります。[タブを選ぶ](/start/tabs/)を参照してください。

| タブ | 記録するもの | 勘定への影響 | 必要なもの | ガイド |
|---|---|---|---|---|
| `Summary` | – | – | 常にオン | [要約タブ](/reports/summary/) |
| `Bank and Cash Accounts` | 銀行口座、レジの現金、カード | – | | [銀行口座と現金口座](/banking/bank-accounts/) |
| `Receipts` | 受け取ったお金 | あり | `Bank and Cash Accounts` | [入金と支払い](/banking/receipts-and-payments/) |
| `Payments` | 支払ったお金 | あり | `Bank and Cash Accounts` | [入金と支払い](/banking/receipts-and-payments/) |
| `Inter Account Transfers` | 自分の口座間で移したお金 | あり | `Bank and Cash Accounts` | [口座間送金](/banking/transfers/) |
| `Bank Reconciliations` | 照合の対象とする明細書の残高 | なし | `Bank and Cash Accounts` | [銀行調整](/banking/reconciliation/) |
| `Expense Claims` | 誰かが個人で立て替えた費用 | あり | | [経費精算](/purchases/expense-claims/) |
| `Customers` | 掛けで販売する相手 | – | | [顧客](/sales/customers/) |
| `Sales Quotes` | 顧客への見積もり | なし | `Customers` | [見積もりと注文](/sales/quotes-and-orders/) |
| `Sales Orders` | 顧客からの注文 | なし | `Customers` | [見積もりと注文](/sales/quotes-and-orders/) |
| `Sales Invoices` | 顧客への請求書 | あり | `Customers` | [販売請求書](/sales/sales-invoices/) |
| `Credit Notes` | 顧客の債務の減額 | あり | `Sales Invoices` | [クレジットノートと返金](/sales/credit-notes/) |
| `Late Payment Fees` | 支払期日を過ぎた請求書に対する手数料 | あり | `Sales Invoices` | [遅延手数料と早期支払割引](/sales/late-fees-and-discounts/) |
| `Delivery Notes` | 顧客に引き渡した商品 | なし | `Customers` | [納品書](/sales/delivery-notes/) |
| `Billable Time` | 請求する予定の時間 | あり | `Sales Invoices` | [請求可能な時間と経費](/sales/billable-time/) |
| `Withholding Tax Receipts` | 顧客から受け取った納税証明書 | あり | `Sales Invoices` | [源泉徴収税](/tax/withholding-tax/) |
| `Suppliers` | 掛けで購入する相手 | – | | [供給業者](/purchases/suppliers/) |
| `Purchase Quotes` | 供給業者からの見積もり | なし | `Suppliers` | [注文と商品受領](/purchases/purchase-orders/) |
| `Purchase Orders` | 供給業者への注文 | なし | `Suppliers` | [注文と商品受領](/purchases/purchase-orders/) |
| `Purchase Invoices` | 供給業者からの請求書 | あり | `Suppliers` | [購入請求書](/purchases/purchase-invoices/) |
| `Debit Notes` | あなたが支払うべき金額の減額 | あり | `Purchase Invoices` | [借方通知書](/purchases/debit-notes/) |
| `Goods Receipts` | 届いた商品 | なし | `Suppliers` | [注文と商品受領](/purchases/purchase-orders/) |
| `Inventory Items` | 在庫として持つ商品 | – | | [在庫の基本](/inventory/basics/) |
| `Inventory Transfers` | 場所の間で移した在庫 | なし | `Inventory Items` | [場所、振替、除却](/inventory/locations-and-write-offs/) |
| `Inventory Write-offs` | 失われた在庫、または使用した在庫 | あり | `Inventory Items` | [場所、振替、除却](/inventory/locations-and-write-offs/) |
| `Production Orders` | 製造した商品 | あり | `Inventory Items` | [キットと生産指示](/inventory/kits-and-production/) |
| `Projects` | 利益を把握したい仕事 | – | | [部門とプロジェクト](/accountants/divisions-and-projects/) |
| `Employees` | 給与を支払う相手 | – | | [従業員](/payroll/employees/) |
| `Payslips` | ある期間の給与 | あり | `Employees` | [給与明細書](/payroll/payslips/) |
| `Investments` | 保有している有価証券 | – | | [投資](/assets/investments/) |
| `Fixed Assets` | 設備、車両、建物 | – | | [固定資産](/assets/fixed-assets/) |
| `Depreciation Entries` | 計上した減価償却費 | あり | `Fixed Assets` | [固定資産](/assets/fixed-assets/) |
| `Intangible Assets` | ソフトウェア、ライセンス、のれん | – | | [無形資産](/assets/intangible-assets/) |
| `Amortization Entries` | 計上した償却費 | あり | `Intangible Assets` | [無形資産](/assets/intangible-assets/) |
| `Capital Accounts` | 所有者の持分 | – | | [資本勘定](/assets/capital-accounts/) |
| `Special Accounts` | 借入金、預り金など | – | | [特別なアカウント](/assets/special-accounts/) |
| `Journal Entries` | 手入力の借方と貸方 | あり | 常にオン | [仕訳](/accountants/journal-entries/) |
| `Folders` | 特定の取引に属さないファイルを添付する場所 | なし | | [一覧と一括ツール](/customize/lists-and-bulk-tools/) |
| `Reports` | 保存したレポート | – | 常にオン | [すべてのレポート](/reports/all-reports/) |
| `Settings` | 各種設定 | – | 常にオン | [すべての設定](/reference/settings/) |

「勘定への影響」は、そのタブのレコードが財務諸表の残高を変えるかどうかを示します。「–」のタブは、取引ではなくマスターレコード（顧客、品目、資産）や画面を扱います。

## タブではないもの

タブだと思って探されがちなものの中には、実際には設定や勘定科目であるものがあります。

| 探しているもの | 実際は |
|---|---|
| 請求可能な経費 | 勘定科目。`Settings` → `Billable Expenses`でオンにします |
| 非在庫品目、在庫キット | `Settings` |
| 定期的な取引 | `Settings` → `Recurring Transactions` |
| 税コード、通貨、勘定科目一覧 | `Settings` |
| 銀行ルール | `Settings` → `Bank Rules` |
| ユーザー | 上部のバー。サーバー版とクラウド版の場合 |
