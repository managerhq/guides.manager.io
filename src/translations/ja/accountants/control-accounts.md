---
title: "管理勘定"
description: "顧客、供給業者、銀行口座、その他の補助元帳を合計する貸借対照表の行と、その分け方を説明します。"
sourceHash: "9ddcd3f29660"
---
管理勘定とは、多数の個別残高を代表する、貸借対照表上の1行のことです。

::: owner
貸借対照表の`Accounts receivable`は、顧客からの未回収額が合計で12,400あることを示します。誰の分かは示しません。それを示すのが`Customers`タブです。顧客ごとに残高があり、その残高を合計すると12,400になります。貸借対照表の行が管理勘定です。その背後にある顧客の一覧を補助元帳といいます。
:::

## Managerが作成する管理勘定

| 補助元帳（タブ） | 既定の管理勘定 | 表示される区分 |
|---|---|---|
| `Bank and Cash Accounts` | `Cash & cash equivalents` | 資産 |
| `Customers` | `Accounts receivable` | 資産 |
| `Suppliers` | `Accounts payable` | 負債 |
| `Inventory Items` | `Inventory on hand` | 資産 |
| `Fixed Assets` | `Fixed assets, at cost`と`Fixed assets, accumulated depreciation` | 資産 |
| `Intangible Assets` | `Intangible assets, at cost`と`Intangible assets, accumulated amortization` | 資産 |
| `Investments` | `Investments` | 資産 |
| `Employees` | `Employee clearing account` | 負債 |
| `Capital Accounts` | `Capital Accounts` | 資本 |
| `Special Accounts` | `Special Accounts` | 資産 |

それぞれ、そのタブで最初のレコードを追加したときに現れます。

## 取引で管理勘定を使う

行で管理勘定を選ぶと、Managerはどの補助科目を指すのかを尋ねます。

- `Accounts receivable`では`Customer`を指定し、必要に応じて`Invoice`も指定します。
- `Accounts payable`では`Supplier`を指定し、必要に応じて`Invoice`も指定します。
- `Fixed assets, at cost`では`Fixed asset`を指定します。
- `Capital Accounts`では資本勘定を指定します。
- `Employee clearing account`では`Employee`を指定します。

補助科目を空のままにすると、Managerは誰の残高を変更すべきかわからないため、その金額を`Suspense`に計上します。

## 複数あると便利な場合

既定では、補助元帳ごとに1行になります。それでは足りない場合もあります。

| 状況 | 作成する独自の管理勘定 |
|---|---|
| クレジットカードは資産ではなく債務である | 銀行口座用の負債の管理勘定「クレジットカード」 |
| 銀行ごとに別の行で表示したい | 銀行ごとに管理勘定を1つ |
| 関連当事者との貸付金と借入金を特別なアカウントとして管理している | 資産の下に「貸付金」、負債の下に「借入金」 |
| 車両と機械を別々に表示したい | 「車両（取得原価）」、「機械（取得原価）」と、それぞれに対応する減価償却累計額の勘定 |
| 原材料と製品を別々に表示したい | 在庫の管理勘定を2つ |
| 営業債権とそれ以外の債権 | 顧客の管理勘定を2つ |
| 未払給与と従業員貸付金 | 従業員の管理勘定を2つ |

## 独自の管理勘定を作成する

1. `Settings` → `Control Accounts`に移動します。
2. どの種類の補助元帳のためのものかを選びます。
3. `New Control Account`をクリックします。
4. `Name`を入力し、必要なら`Code`も入力して、貸借対照表上で所属する`Group`を選びます。`Create`をクリックします。

## レコードを割り当てる

ある補助元帳に独自の管理勘定が1つでもあると、その補助元帳のすべてのレコードのフォームに`Control account`という項目が表示されます。

1. 銀行口座、顧客、固定資産などのレコードを`Edit`で開きます。
2. `Control account`で管理勘定を選びます。
3. `Update`をクリックします。

この項目を空のままにすると、レコードは既定の管理勘定に残ります。固定資産には、取得原価用と減価償却累計額用の2つの項目があります。

そのレコードの取引は、過去のものも今後のものも、すべて一度に新しい管理勘定へ移ります。既定の管理勘定を使うレコードが1つもなくなると、その勘定は勘定科目一覧から消えます。それでも既定であることに変わりはなく、`Control account`を空にした新しいレコードができると、再び現れます。

::: example 種類別の固定資産
ある会社が、土地・建物、車両、備品を別々の行に表示し、それぞれに減価償却累計額を付けたいと考えています。

1. `Settings` → `Control Accounts`で、固定資産の取得原価用に管理勘定を3つ作成します。「土地・建物」、「車両」、「備品」です。
2. 減価償却累計額用にさらに3つ作成します。「土地・建物 減価償却累計額」と、残りの2つについても同様のものです。
3. 6つすべてを貸借対照表の同じグループに入れ、取得原価の行がそれぞれの減価償却の行と並ぶようにします。
4. `Fixed Assets`タブで各資産を編集し、2つの管理勘定を選びます。
:::

::: example クレジットカード
1. `Settings` → `Control Accounts`で、種類は銀行口座、`New Control Account`、名前は「クレジットカード」、グループは`Liabilities`にします。
2. `Bank and Cash Accounts` → `New Bank or Cash Account`で、名前は「Company Visa」、`Control account`は「クレジットカード」にします。
3. カードでの購入は、「Company Visa」からの支払いとして記録します。カード代金の返済は、銀行口座から「Company Visa」への口座間送金として記録します。

これで、カードの残高が負債の下に表示されます。
:::

## 不要になったとき

管理勘定を`Edit`で開き、`Inactive`にチェックを入れます。選択リストには表示されなくなり、履歴は残ります。非アクティブにできるのは自分で作成した管理勘定だけで、組み込みのものはできません。
