---
title: "使用者與權限"
description: "在伺服器版和雲端版上，讓每個人都有自己的登入帳號，並決定他們能看到什麼、能做什麼。"
sourceHash: "51271923cc98"
---
桌面版只有一位使用者，這位使用者什麼都能做，也不需要登入。在桌面版裡，`Users`標籤只會告訴您，多人使用需要伺服器版或雲端版。

在**伺服器版和雲端版**上，每個人都有自己的使用者名稱和密碼，由您決定每個人可以看到什麼。

## 兩種角色

| 角色 | 可以 |
|---|---|
| `Administrator` | 看到每一家企業（Manager 的畫面上稱為「商業」）。新增和移除企業。新增、變更和移除使用者 |
| `Restricted user` | 只能看到您指派的企業，而且在每家企業裡只能看到您允許的內容 |

管理員的人數越少越好。

使用者名稱為「administrator」的使用者是內建的。它永遠存在，而且永遠是管理員。您自行新增的其他管理員擁有相同的權力。

::: warning 管理員看得到每一家企業
如果您在同一台伺服器或同一個雲端帳號上替好幾位互不相干的客戶記帳，請不要把客戶的員工設為管理員：他們會看到您的其他客戶。請把負責某家企業的人設為`Restricted user`，只指派那一家企業，並給予該企業的`Full access`。
:::

## 新增使用者

1. 按一下頂端列上的`Users`。
2. 按一下`New User`。

| 欄位 | 要輸入的內容 |
|---|---|
| `Name` | 此人的姓名 |
| `Email address` | 透過電子郵件重設密碼時需要 |
| `Username` | 他們登入時輸入的名稱。一律以小寫儲存 |
| `Password` | 他們的第一組密碼。他們可以自行變更 |
| `Role` | `Administrator`或`Restricted user` |
| `Businesses` | 適用於受限制的使用者：他們可以開啟哪些企業 |
| `Enforce multi-factor authentication` | 登入時必須輸入驗證器應用程式產生的驗證碼 |

3. 按一下`Create`。

已獲指派企業的受限制的使用者可以開啟該企業，但在您設定其權限之前，裡面什麼也看不到。

一個使用者帳號不一定只給一個人用。分擔職務的團隊可以共用一個登入帳號，但這樣一來，`History`就無法告訴您是其中哪一位做了變更。

## 設定權限

在`Users`畫面上，按一下使用者名稱下方的企業。或者在企業裡面前往`Settings` → `User Permissions`。

選擇`Access type`：

| 存取類型 | 給予 |
|---|---|
| `Full access` | 該企業的一切，包括`Backup`、`History`、`Rename`和`Customize` |
| `Custom access` | 只有您勾選的項目 |

選擇`Custom access`時，您可以逐一勾選各個**標籤**、各份**報表**和各項**設定**。每個標籤都要選擇一個等級：

| 等級 | 使用者可以 |
|---|---|
| `View` | 查看 |
| `View, Create` | 查看和新增 |
| `View, Create, Update` | 查看、新增和修改 |
| `View, Create, Update, Delete` | 在該標籤上做任何事 |

如果您開放`Bank and Cash Accounts`的存取權，還可以限制使用者只能使用特定的帳戶。

### 誰可以設定權限

管理員，以及對該企業擁有`Full access`的任何受限制的使用者。這樣的使用者可以完整管理該企業，包括企業裡其他使用者的權限，位置在`Settings` → `User Permissions`：按一下`New User Permissions`，並一字不差地輸入此人的`Username`。他們不能做的是建立使用者，或把企業指派給使用者。這只有管理員才能做。

權限儲存在企業裡面，對應到使用者名稱。您可以在使用者獲派該企業之前先把權限準備好。等管理員指派企業後，權限就會生效。

擁有`Custom access`的使用者無法開啟`User Permissions`。如果擁有完整存取權的使用者把自己的存取類型改成`Custom access`，就無法自行改回來，必須由管理員來改。

### 範例

| 人員 | 權限 |
|---|---|
| 開立帳單的業務助理 | `Customers`：檢視、建立、更新。`Sales Invoices`和`Sales Quotes`：檢視、建立、更新。其他一概不給 |
| 倉庫人員 | `Inventory Items`：檢視。`Delivery Notes`、`Goods Receipts`、`Inventory Transfers`：檢視、建立 |
| 生產主管 | `Inventory Items`：檢視。`Production Orders`：檢視、建立 |
| 負責催收帳款的信用管理人員 | `Customers`和`Sales Invoices`：檢視。`Receipts`：檢視、建立。`Credit Notes`和`Late Payment Fees`：檢視、建立、更新。應收帳款帳齡報表。不給`Summary` |
| 管理員工資料的人 | 只給`Employees` |
| 記帳人員 | 大多數標籤給檢視、建立、更新、刪除。報表。不給`Settings` → `Lock Date` |
| 您的會計師 | `Full access` |
| 只想查看的業主 | `Summary`和報表：檢視 |

`View, Create`而不含`Update`，適合輸入後就不應再更動的記錄，例如收款：此人可以新增一筆，但要更正時必須請別人處理。`Capital Accounts`和`Payslips`這類敏感的標籤，可以保留給業主。

對某個標籤沒有存取權的人，根本看不到那個標籤。對`Summary`和報表沒有存取權的人，看不到您的利潤。

## 檢查使用者看到什麼

在`Users`畫面上，`Impersonate`會讓您以該使用者的身分登入，這樣您就能確切看到他們所看到的畫面。登出即可回到您自己的帳號。

## 登入

使用者前往您的伺服器或雲端帳號的位址，輸入使用者名稱，按一下`Next`，再輸入密碼並按一下`Login`。

### 多因素認證

勾選`Enforce multi-factor authentication`之後，使用者下次登入時會看到一個 QR 碼。他們要用手機上的驗證器應用程式掃描它。從此以後，登入時還需要輸入該應用程式產生的六位數驗證碼。

至少要替管理員開啟這項功能。

### 密碼

- 使用者按一下頂端列上自己的名稱，即可變更自己的密碼。
- 管理員可以在`Users`畫面上替任何人設定新密碼。
- 在伺服器版上，如果伺服器已設定為可以寄送電子郵件，登入畫面上會出現 `Forgot password?` 連結。請參閱[伺服器版](/admin/server-edition/)。

## 有人離職時

在`Users`畫面上刪除他們的使用者帳號，或變更他們的密碼。他們輸入過的資料會保留下來，`History`仍會在這些資料旁顯示他們的名稱。

## 誰做了什麼

`History`位於每家企業畫面的右上角，記錄每一次建立、變更和刪除，並附上使用者名稱和時間。請參閱[歷史記錄、更新與維護](/admin/history-and-updates/)。

## 登入畫面上的標誌

在`Users`畫面上，`New User`旁邊的圖片按鈕可以讓您上傳顯示在登入頁面上的標誌。檔案必須是小於 1 MB 的 PNG。

整套安裝環境只有一個登入標誌。每家企業的每位使用者都會看到它，因此代管客戶帳務的會計事務所可以在那裡顯示自己的標誌。它與列印在企業單據上的標誌無關，後者是在`Settings` → `Business Details`底下設定的。

## 讓客戶查看自己的帳單

那是另一項功能：客戶入口網站。請參閱[客戶](/sales/customers/)。
