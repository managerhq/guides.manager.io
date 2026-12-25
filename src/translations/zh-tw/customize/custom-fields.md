---
title: "自訂欄位"
description: "在表單上加入自己的欄位：帳單上的採購單號、客戶的統一編號、明細行上的序號。"
sourceHash: "5227818c96b7"
---
Manager 的表單已具備每家企業都需要的欄位。自訂欄位（Manager 畫面上稱為「自訂項目」）則讓您加上只有自己才需要的欄位。

例如：

- 銷售帳單上的「採購單號」
- 客戶和供應商的「統一編號」
- 銷售帳單上的「業務員」下拉選單，用來按人員統計銷售額
- 帳單每一行上的「序號」
- 固定資產的「保固到期日」
- 庫存品項的產品照片

## 建立自訂欄位

前往`Settings` → `Custom Fields`。欄位依種類分組：

| 種類 | 存放的內容 | 範例 |
|---|---|---|
| `Text Custom Fields` | 單行文字、一段文字，或從下拉清單中選出的一個選項 | 採購單號、備註、業務員 |
| `Number Custom Fields` | 數字 | 重量、時數 |
| `Date Custom Fields` | 日期 | 保固到期日 |
| `Checkbox Custom Fields` | 是或否 | 「已收到簽署的合約」 |
| `Multiple Value Custom Fields` | 從清單中選出的多個選項 | 標記 |
| `Image Custom Fields` | 圖片 | 產品照片、簽名 |

開啟所需的種類，然後按一下`New Custom Field`。

| 設定 | 作用 |
|---|---|
| `Name` | 表單上顯示的欄位名稱 |
| `Placement` | 欄位出現在哪些表單上。同一個欄位可以放在多個表單上：例如「統一編號」欄位同時放在客戶和供應商上 |
| `Position` | 一個數字。數字較小的欄位排在前面 |
| `Description` | 顯示在欄位下方的說明文字 |
| `Show custom field on printed documents` | 把欄位列印在單據上 |
| `Show at the top of printed documents` | 把欄位列印在靠近頂部的位置，而不是底部 |
| `Exclude from copying or cloning` | 複製單據或把單據複製成另一種類型時，不帶入這個欄位的值 |
| `Inactive` | 隱藏欄位，但不會遺失已輸入的值 |

文字欄位還可以選擇類型（單行、段落、下拉清單）；如果是下拉清單，還要輸入選項，每行一個。

## 欄位可以放在哪裡

可以放在企業資料上；放在銀行帳戶、客戶、供應商、員工、庫存品項、非庫存項目、固定資產和無形資產、資本帳戶和特別帳戶、稅項以及資料夾上；也可以放在幾乎所有種類的單據上。

對於報價單、銷售訂單、銷售帳單、客戶的信用票據、出貨單、給供應商的折讓單、貨品入庫單和庫存異動，欄位可以放在整張單據上，也可以放在**每一行**上。

## 自訂欄位的用途

| 用途 | 做法 |
|---|---|
| 在清單中顯示為一欄 | 使用標籤上的`Edit columns` |
| 依欄位內容搜尋 | `Search`方塊會搜尋欄位內容 |
| 依欄位篩選並加總 | 使用[進階查詢](/reports/custom-reports/) |
| 列印在單據上 | 勾選`Show custom field on printed documents`，或把欄位放進[頁尾或主題](/customize/themes-and-footers/) |
| 設定預設值 | 使用標籤上的`Form Defaults` |
| 依欄位統計銷售額 | `Reports` → `Sales Invoice Totals by Custom Field` |
| 一次為多筆記錄填入 | 使用`Batch Update`：請參閱[清單與批次工具](/customize/lists-and-bulk-tools/) |

## 客戶上的自訂欄位會帶到其單據上

客戶上的欄位（例如統一編號）可以透過頁尾或主題列印在該客戶的帳單上，因此只需輸入一次。

## 明細行上的數字欄位

放在明細行上的數字自訂欄位，會在列印單據時於該欄底部顯示合計。如果合計沒有意義，例如「寬度」欄位，請在該欄位上勾選`Hide total amount`。

## 該用自訂欄位、專案、部門還是帳戶？

| 您想要 | 請使用 |
|---|---|
| 記錄額外的資訊，或許還要依此篩選 | 自訂欄位 |
| 查看某項工作的利潤 | [專案](/accountants/divisions-and-projects/) |
| 查看某個分支機構的損益表和資產負債表 | [部門](/accountants/divisions-and-projects/) |
| 在財務報表上看到合計數 | 帳戶 |

## 較舊的企業

很久以前建立的企業，其欄位可能位於`Settings` → `Obsolete Features` → `Classic Custom Fields`之下。新欄位應在`Custom Fields`之下建立。
