---
title: "用戶與權限"
description: "在伺服器版和雲端版，讓每個人有自己的登入帳號，並決定他們可以看到和做到甚麼。"
---
桌面版只有一個用戶，這個用戶甚麼都可以做，亦無須登入。那裏的 `Users` 標籤只會告訴你，多用戶存取需要伺服器版或雲端版。

在**伺服器版和雲端版**，每個人都有自己的用戶名稱和密碼，由你決定各人可以看到甚麼。

## 兩種角色

| 角色 | 可以 |
|---|---|
| `Administrator` | 看到每一個業務。新增和移除業務。新增、更改和移除用戶 |
| `Restricted user` | 只看到你指派的業務，而在每個業務內只看到你准許的部分 |

管理員的人數應盡量少。

用戶名稱為「administrator」的用戶是內置的。它永遠存在，而且永遠是管理員。你自行新增的其他管理員擁有相同的權力。

::: warning 管理員可以看到每一個業務
如果你在同一部伺服器或同一個雲端帳戶上，為多個互不相關的客戶記賬，不要把客戶的員工設為管理員：他們會看到你的其他客戶。請把負責某個業務的人設為 `Restricted user`，只指派該業務，並給予該業務的 `Full access`。
:::

## 新增用戶

1. 按頂部列上的 `Users`。
2. 按 `New User`。

| 欄位 | 輸入甚麼 |
|---|---|
| `Name` | 該人的姓名 |
| `Email address` | 以電郵重設密碼時需要 |
| `Username` | 登入時輸入的名稱。系統會以小寫儲存 |
| `Password` | 首個密碼。用戶可以自行更改 |
| `Role` | `Administrator` 或 `Restricted user` |
| `Businesses` | 適用於限制用戶：他們可以開啟哪些業務 |
| `Enforce multi-factor authentication` | 登入時須輸入驗證器應用程式產生的驗證碼 |

3. 按 `Create`。

已獲指派業務的限制用戶可以開啟該業務，但在你設定其權限之前，在裏面甚麼都看不到。

一個用戶不一定是一個人。共同分擔職務的團隊可以共用一個登入帳號，但這樣 `History` 便無法告訴你更改是其中哪一位作出的。

## 設定權限

在 `Users` 畫面，按用戶名稱下的某個業務。或者在業務之內，前往 `Settings` → `User Permissions`。

選擇 `Access type`：

| 取存類別 | 給予 |
|---|---|
| `Full access` | 該業務內的一切，包括 `Backup`、`History`、`Rename` 和 `Customize` |
| `Custom access` | 只有你剔選的項目 |

使用 `Custom access` 時，你可以逐一剔選個別的**標籤**、個別的**報告**和個別的**設定**。每個標籤都要選擇一個級別：

| 級別 | 用戶可以 |
|---|---|
| `View` | 查看 |
| `View, Create` | 查看和新增 |
| `View, Create, Update` | 查看、新增和更改 |
| `View, Create, Update, Delete` | 在該標籤上做任何事 |

如果你給予 `Bank and Cash Accounts` 的存取權，還可以限制用戶只能使用指定的賬戶。

### 誰可以設定權限

管理員，以及任何對該業務擁有 `Full access` 的限制用戶。這類用戶可以全面管理該業務，包括在 `Settings` → `User Permissions` 之下管理該業務其他用戶的權限：按 `New User Permissions`，然後準確輸入該人的 `Username`。他們不能做的，是建立用戶或向用戶指派業務。這只有管理員才可以做。

權限儲存在業務之內，按用戶名稱記錄。你可以在用戶獲指派業務之前預先設定好權限。管理員指派業務後，權限便會生效。

擁有 `Custom access` 的用戶不能開啟 `User Permissions`。如果擁有完全存取權限的用戶把自己的存取權改為 `Custom access`，便無法自行改回來，必須由管理員更改。

### 例子

| 人員 | 權限 |
|---|---|
| 負責開立發票的銷售助理 | `Customers`：顯示、建立、更新。`Sales Invoices` 和 `Sales Quotes`：顯示、建立、更新。其他一概沒有 |
| 倉務員 | `Inventory Items`：顯示。`Delivery Notes`、`Goods Receipts`、`Inventory Transfers`：顯示、建立 |
| 生產經理 | `Inventory Items`：顯示。`Production Orders`：顯示、建立 |
| 負責追收款項的信貸管理員 | `Customers` 和 `Sales Invoices`：顯示。`Receipts`：顯示、建立。`Credit Notes` 和 `Late Payment Fees`：顯示、建立、更新。應收賬賬齡分析表。不給 `Summary` |
| 負責管理員工記錄的人 | 只有 `Employees` |
| 簿記員 | 大部分標籤給予顯示、建立、更新、刪除。報告。不給 `Settings` → `Lock Date` |
| 你的會計師 | `Full access` |
| 只想查看的東主 | `Summary` 和報告：顯示 |

`View, Create` 而不給 `Update`，適合輸入後不應再改動的記錄，例如收款：該人可以新增記錄，但要更正時必須找其他人。敏感的標籤，例如 `Capital Accounts` 和 `Payslips`，可以只留給東主。

沒有某個標籤存取權的人，不會看到該標籤。沒有 `Summary` 和報告存取權的人，無法看到你的盈利。

## 檢查用戶看到甚麼

在 `Users` 畫面，`Impersonate` 會讓你以該用戶的身份登入，你便可以確切看到他們所看到的內容。登出即可返回自己的帳號。

## 登入

用戶前往你的伺服器或雲端帳戶的網址，輸入用戶名稱，按 `Next`，然後輸入密碼並按 `Login`。

### 多重驗證

剔選 `Enforce multi-factor authentication` 後，用戶下次登入時會看到一個 QR 碼。他們用手機上的驗證器應用程式掃描它。自此以後，登入時還需要輸入應用程式顯示的六位數驗證碼。

最少要為管理員啟用。

### 密碼

- 用戶按頂部列上自己的名稱，便可以更改自己的密碼。
- 管理員可以在 `Users` 畫面為任何人設定新密碼。
- 在伺服器版，如果伺服器已設定為可以發送電郵，登入畫面會出現 `Forgot password?` 連結。請參閱[伺服器版](/admin/server-edition/)。

## 有人離職時

在 `Users` 畫面刪除其用戶，或更改其密碼。他們輸入過的資料會保留，`History` 仍會在這些記錄旁顯示其名稱。

## 誰做了甚麼

`History` 位於每個業務的右上角，記錄每次建立、更改和刪除，並附有用戶名稱和時間。請參閱[歷史、更新與維護](/admin/history-and-updates/)。

## 在登入畫面顯示你的標誌

在 `Users` 畫面，`New User` 旁邊的圖像按鈕可讓你上載標誌，顯示在登入頁面上。檔案必須是小於 1 MB 的 PNG。

整套安裝只有一個登入標誌。每個業務的每個用戶都會看到它，因此代客戶寄存賬目的會計師事務所可以在那裏顯示自己的標誌。它與印在業務單據上的標誌無關，後者在 `Settings` → `Business Details` 之下設定。

## 客戶查看自己的發票

那是另一項功能：客戶平台。請參閱[客戶](/sales/customers/)。
