---
title: "自定項目"
description: "在表格上加入你自己的欄位：發票上的購貨訂單編號、客戶的稅務編號、每一行的序號。"
sourceHash: "5227818c96b7"
---
Manager 的表格已備有每間企業都需要的欄位。自定項目讓你加入只有你的企業才需要的欄位。

例子：

- 銷售發票上的「購貨訂單編號」
- 客戶及供應商的「稅務編號」
- 銷售發票上的「銷售員」下拉選單，用來按銷售員編製銷售報告
- 發票每一行的「序號」
- 固定資產的「保養期屆滿日」
- 存貨項目的產品相片

## 建立自定項目

前往`Settings` → `Custom Fields`。自定項目按類型分組：

| 類型 | 內容 | 例子 |
|---|---|---|
| `Text Custom Fields` | 單行文字、一段文字，或從下拉選單中選取的一個選項 | 購貨訂單編號、備註、銷售員 |
| `Number Custom Fields` | 一個數字 | 重量、時數 |
| `Date Custom Fields` | 一個日期 | 保養期屆滿日 |
| `Checkbox Custom Fields` | 是或否 | 「已收到簽妥的合約」 |
| `Multiple Value Custom Fields` | 從清單中選取的多個選項 | 標記 |
| `Image Custom Fields` | 一張圖片 | 產品相片、簽名 |

打開所需的類型，然後按`New Custom Field`。

| 設定 | 作用 |
|---|---|
| `Name` | 表格上顯示的欄位名稱 |
| `Placement` | 這個項目會出現在哪些表格上。同一個項目可以放在多個表格上，例如「稅務編號」可同時放在客戶和供應商上 |
| `Position` | 一個數字。數字較小的項目排在前面 |
| `Description` | 顯示在欄位下方的說明文字 |
| `Show custom field on printed documents` | 在文件上列印這個項目 |
| `Show at the top of printed documents` | 列印在文件頂部附近，而不是底部 |
| `Exclude from copying or cloning` | 複製文件，或把文件複製到另一類文件時，不會帶上這個值 |
| `Inactive` | 隱藏這個項目，但已輸入的值不會遺失 |

文字項目還可以選擇種類（單行、段落、下拉選單）；如屬下拉選單，還要輸入各個選項，每行一個。

## 自定項目可以放在哪裏

可以放在業務詳情上；放在銀行賬戶、客戶、供應商、員工、存貨項目、非存貨項目、固定資產及無形資產、資本賬戶及特別賬戶、稅務編碼和資料夾上；也可以放在差不多每一類文件上。

至於報價單、訂單、發票、應付折讓通知書（即發給客戶的貸項通知單）、送貨單、應收折讓通知書（即發給供應商的借項通知單）、貨物收據和存貨轉移，你可以把項目放在整份文件上，也可以放在**每一行**上。

## 自定項目有甚麼用途

| 用途 | 做法 |
|---|---|
| 在清單中顯示為一欄 | 標籤頁上的`Edit columns` |
| 按它搜尋 | `Search`方格會搜尋它的內容 |
| 按它篩選及計算總數 | 使用[進階查詢](/reports/custom-reports/) |
| 列印在文件上 | 剔選`Show custom field on printed documents`，或把它放進[頁腳或主題](/customize/themes-and-footers/) |
| 給它設定預設值 | 標籤頁上的`Form Defaults` |
| 按它編製銷售報告 | `Reports` → `Sales Invoice Totals by Custom Field` |
| 一次過為多項記錄填寫 | `Batch Update`：參閱[清單及批次工具](/customize/lists-and-bulk-tools/) |

## 客戶的自定項目會帶到其文件上

放在客戶上的項目，例如客戶的稅務編號，可以透過頁腳或主題列印在該客戶的發票上，所以你只需輸入一次。

## 行上的數字項目

放在行上的數字自定項目，會在列印文件上該欄的底部顯示總數。如果總數沒有意義，例如「闊度」項目，請在該項目上剔選`Hide total amount`。

## 該用自定項目、項目、部門還是賬目？

| 你想 | 應使用 |
|---|---|
| 記錄額外資料，或許還要按它篩選 | 自定項目 |
| 查看某項工作的盈利 | [項目](/accountants/divisions-and-projects/) |
| 查看某間分店的收益表和資產負債表 | [部門](/accountants/divisions-and-projects/) |
| 在財務報表上看到一個總數 | 賬目 |

## 較舊的商業檔案

很久以前建立的商業檔案，其自定項目可能位於`Settings` → `Obsolete Features` → `Classic Custom Fields`之下。新的項目應在`Custom Fields`之下建立。
