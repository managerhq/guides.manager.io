---
title: "タブを選ぶ"
description: "新しいビジネスには4つのタブがあります。ほかのタブは必要になったときにオンにします。よくある業種ごとのおすすめも紹介します。"
sourceHash: "6e2cf40a48ff"
---
Managerには多くの機能がありますが、ほとんどの事業に必要なのはその一部だけです。そのため、新しいビジネスには、常に表示される4つのタブだけがあります。

- `Summary`：財政状態と利益がひと目でわかります。
- `Journal Entries`：会計上の修正に使います。
- `Reports`：すべてのレポートがあります。
- `Settings`：ビジネスの設定を行います。

それ以外はすべて`Customize`でオンにします。

## タブのオンとオフを切り替える

1. 左側のタブの下にある`Customize`をクリックします。
2. 使いたいタブにチェックを入れます。
3. `Update`をクリックします。

タブによっては、前提となるタブにチェックを入れてはじめて一覧に現れます。`Receipts`と`Payments`には`Bank and Cash Accounts`が必要です。`Sales Invoices`には`Customers`が必要です。`Credit Notes`には`Sales Invoices`が必要です。

タブをオフにしても、何かが削除されることは決してありません。レコードのあるタブは、チェックを外しても表示されたままです。

## 業種別のおすすめ

| あなたの事業 | 最初にオンにするタブ |
|---|---|
| フリーランスまたはコンサルタント | `Bank and Cash Accounts`、`Receipts`、`Payments`、`Customers`、`Sales Invoices`。[1人で営むサービス業](/start/service-business/)をご覧ください |
| 現金で販売する店舗 | `Bank and Cash Accounts`、`Receipts`、`Payments`、`Inventory Items`、`Suppliers`、`Purchase Invoices` |
| 商社または卸売業 | 上記に加えて`Customers`、`Sales Invoices`、`Sales Orders`、`Purchase Orders`、`Delivery Notes`、`Goods Receipts` |
| 従業員のいる事業 | `Employees`と`Payslips`を追加します |
| 設備や車両を持つ事業 | `Fixed Assets`と`Depreciation Entries`を追加します |
| 共同経営、または資金を出し入れする単独の所有者 | `Capital Accounts`を追加します |

小さく始めてください。タブはいつでも追加でき、それまでのレコードに影響はありません。

タブが少なければ、プログラムのほかの部分もすっきりします。タブに関連する勘定科目、レポート、設定、フォームのフィールドは、そのタブをオンにしてはじめて表示されます。

## 必要ないかもしれないタブ

| タブ | こういう場合は不要です |
|---|---|
| `Customers`、`Sales Invoices` | 全員がその場で支払ってくれる場合。入金を記録し、買い手の名前を入力します |
| `Suppliers`、`Purchase Invoices` | 売り手から請求書を渡されるとしても、買うときにすべて支払う場合。支払いを記録します |
| `Sales Quotes`、`Sales Orders`、`Purchase Quotes`、`Purchase Orders` | こうした書類が必要ない場合。どれも勘定には影響しません |
| `Inter Account Transfers` | 銀行口座または現金口座が1つしかない場合 |
| `Inventory Transfers` | 在庫がすべて1か所にある場合 |
| `Production Orders` | 販売するものをすべて完成品として仕入れている場合 |
| `Employees`、`Payslips` | 給与計算をほかの人に任せていて、合計だけを記録する場合 |
| `Capital Accounts` | 事業が株主のいる会社である場合。[資本勘定](/assets/capital-accounts/)をご覧ください |

## すべてのタブ

| タブ | 用途 | 必要なタブ |
|---|---|---|
| `Summary` | 貸借対照表と損益計算書を1つの画面に表示 | 常にオン |
| `Bank and Cash Accounts` | 銀行口座、レジの現金、クレジットカード | |
| `Receipts` | 受け取ったお金 | `Bank and Cash Accounts` |
| `Payments` | 支払ったお金 | `Bank and Cash Accounts` |
| `Inter Account Transfers` | 自分の口座間で移したお金 | `Bank and Cash Accounts` |
| `Bank Reconciliations` | 自分の記録と銀行取引明細書の照合 | `Bank and Cash Accounts` |
| `Expense Claims` | 誰かが自腹で立て替えた事業の費用 | |
| `Customers` | 掛けで販売する相手の個人や企業 | |
| `Sales Quotes` | 顧客に送る見積もり | `Customers` |
| `Sales Orders` | 顧客から受けた注文 | `Customers` |
| `Sales Invoices` | 顧客に送る請求書 | `Customers` |
| `Credit Notes` | 顧客への請求額の減額 | `Sales Invoices` |
| `Late Payment Fees` | 支払期日を過ぎた請求書に課す手数料 | `Sales Invoices` |
| `Delivery Notes` | 顧客に引き渡した商品 | `Customers` |
| `Billable Time` | 顧客のために働いた時間。あとで請求します | `Sales Invoices` |
| `Withholding Tax Receipts` | 顧客が支払いから源泉徴収した税金の証明書 | `Sales Invoices` |
| `Suppliers` | 掛けで仕入れる相手の個人や企業 | |
| `Purchase Quotes` | 供給業者から受け取る、または依頼する見積もり | `Suppliers` |
| `Purchase Orders` | 供給業者に出す注文 | `Suppliers` |
| `Purchase Invoices` | 供給業者から受け取る請求書 | `Suppliers` |
| `Debit Notes` | 供給業者への支払額の減額 | `Purchase Invoices` |
| `Goods Receipts` | 供給業者から届いた商品 | `Suppliers` |
| `Inventory Items` | 仕入れ、製造し、販売する商品 | |
| `Inventory Transfers` | 保管場所の間で移した在庫 | `Inventory Items` |
| `Inventory Write-offs` | 紛失、破損、または使用した在庫 | `Inventory Items` |
| `Production Orders` | 材料から完成品への加工 | `Inventory Items` |
| `Projects` | 個々の案件の収益と費用 | |
| `Employees` | 給与を支払う相手 | |
| `Payslips` | 各従業員が給与期間に稼いだ金額 | `Employees` |
| `Investments` | 事業が保有する株式などの有価証券 | |
| `Fixed Assets` | 設備、車両、建物 | |
| `Depreciation Entries` | 固定資産の毎年の価値の減少 | `Fixed Assets` |
| `Intangible Assets` | ソフトウェア、ライセンス、特許 | |
| `Amortization Entries` | 無形資産の毎年の費用化 | `Intangible Assets` |
| `Capital Accounts` | 各所有者の事業に対する持分 | |
| `Special Accounts` | 借入金、預り金など、数多く必要になる勘定 | |
| `Journal Entries` | 借方と貸方の手入力 | 常にオン |
| `Folders` | 関連するレコードのグループ化 | |
| `Reports` | すべてのレポート | 常にオン |
| `Settings` | 設定 | 常にオン |

各タブは、それぞれのガイドで説明しています。リンクは[すべてのタブ](/reference/tabs/)をご覧ください。
