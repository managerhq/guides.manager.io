---
title: "用户与权限"
description: "在服务器版和云端版上，为每个人提供各自的登录账户，并决定他们能看到什么、能做什么。"
sourceHash: "51271923cc98"
---
桌面版只有一个用户，这个用户什么都能做，而且无需登录。桌面版中的`Users`标签页只是告诉您，多用户访问需要服务器版或云端版。

在**服务器版和云端版**上，每个人都有自己的用户名和密码，由您决定每个人可以看到什么。

## 两种角色

| 角色 | 可以 |
|---|---|
| `Administrator` | 查看所有企业。添加和移除企业。添加、修改和删除用户 |
| `Restricted user` | 只能查看您分配的企业，并且在每个企业内只能看到您允许的内容 |

管理员的人数要尽量少。

用户名为“administrator”的用户是内置的。它始终存在，并且始终是管理员。您自己添加的其他管理员拥有同样的权力。

::: warning 管理员能看到所有企业
如果您在同一台服务器或同一个云端账户上为多个互不相关的客户记账，不要把客户的员工设为管理员：他们会看到您的其他客户。请把负责某个企业的人设为`Restricted user`，只分配该企业，并授予对它的`Full access`。
:::

## 添加用户

1. 点击顶部栏上的`Users`。
2. 点击`New User`。

| 字段 | 填写内容 |
|---|---|
| `Name` | 此人的姓名 |
| `Email address` | 通过电子邮件重置密码时需要 |
| `Username` | 登录时输入的名称。以小写形式保存 |
| `Password` | 初始密码。用户可以自行更改 |
| `Role` | `Administrator`或`Restricted user` |
| `Businesses` | 针对受限用户：可以打开哪些企业 |
| `Enforce multi-factor authentication` | 登录时要求输入身份验证器应用生成的验证码 |

3. 点击`Create`。

已分配企业的受限用户可以打开该企业，但在您设置其权限之前，在里面什么也看不到。

一个用户不一定对应一个人。职责共担的团队可以共用一个登录账户，但这样`History`就无法告诉您是其中哪一位做的更改。

## 设置权限

在`Users`界面上，点击用户名称下方的某个企业。或者在企业内部转到`Settings` → `User Permissions`。

选择`Access type`：

| 访问类型 | 授予 |
|---|---|
| `Full access` | 该企业中的一切，包括`Backup`、`History`、`Rename`和`Customize` |
| `Custom access` | 仅限您勾选的内容 |

使用`Custom access`时，您可以逐个勾选**标签页**、**报表**和**设置**。对每个标签页，您要选择一个级别：

| 级别 | 用户可以 |
|---|---|
| `View` | 查看 |
| `View, Create` | 查看和添加 |
| `View, Create, Update` | 查看、添加和修改 |
| `View, Create, Update, Delete` | 该标签页上的一切操作 |

如果您授予了对`Bank and Cash Accounts`的访问权限，还可以把用户限制在特定的账户上。

### 谁可以设置权限

管理员，以及对该企业拥有`Full access`的任何受限用户。这样的用户可以全面管理该企业，包括在`Settings` → `User Permissions`下管理其他用户的权限：点击`New User Permissions`，并准确输入对方的`Username`。他们不能做的是创建用户或向用户分配企业。这只有管理员能做。

权限保存在企业内部，与用户名对应。您可以在用户获得该企业之前就把权限准备好。管理员分配企业时，权限即告生效。

拥有`Custom access`的用户无法打开`User Permissions`。如果拥有完全访问权限的用户把自己的访问类型改为`Custom access`，就无法自行改回来，必须由管理员来改。

### 示例

| 人员 | 权限 |
|---|---|
| 开具发票的销售助理 | `Customers`：查看、创建、更新。`Sales Invoices`和`Sales Quotes`：查看、创建、更新。其他一概没有 |
| 仓库工作人员 | `Inventory Items`：查看。`Delivery Notes`、`Goods Receipts`、`Inventory Transfers`：查看、创建 |
| 生产经理 | `Inventory Items`：查看。`Production Orders`：查看、创建 |
| 负责催款的信用控制专员 | `Customers`和`Sales Invoices`：查看。`Receipts`：查看、创建。`Credit Notes`和`Late Payment Fees`：查看、创建、更新。应收账款账龄报表。没有`Summary` |
| 负责管理员工档案的人 | 仅`Employees` |
| 记账员 | 大多数标签页：查看、创建、更新、删除。报表。没有`Settings` → `Lock Date` |
| 您的会计师 | `Full access` |
| 只想查看的企业主 | `Summary`和报表：查看 |

`View, Create` 而不含`Update`，适合录入后不应再改动的记录，例如收据：此人可以添加收据，但要更正时必须请别人来做。敏感的标签页，例如`Capital Accounts`和`Payslips`，可以只留给企业主。

无权访问某个标签页的人看不到该标签页。无权访问`Summary`和报表的人看不到您的利润。

## 检查用户能看到什么

在`Users`界面上，`Impersonate`会让您以该用户的身份登录，这样您就能确切地看到对方所看到的内容。退出登录即可回到您自己的账户。

## 登录

用户访问您的服务器或云端账户的地址，输入用户名，点击`Next`，然后输入密码并点击`Login`。

### 多因素认证

勾选`Enforce multi-factor authentication`后，用户下次登录时会看到一个二维码。用户用手机上的身份验证器应用扫描它。从此以后，登录时还需要输入该应用生成的六位数验证码。

至少要为管理员启用它。

### 密码

- 用户点击顶部栏上自己的名字，即可更改自己的密码。
- 管理员可以在`Users`界面上为任何人设置新密码。
- 在服务器版上，如果服务器已设置为可以发送电子邮件，登录界面上会出现 `Forgot password?` 链接。参见[服务器版](/admin/server-edition/)。

## 有人离职时

在`Users`界面上删除其用户，或者更改其密码。此人录入的内容会保留，`History`中仍会显示其名字。

## 谁做了什么

`History`位于每个企业的右上角，记录每一次创建、修改和删除，以及用户的名字和时间。参见[历史、更新与维护](/admin/history-and-updates/)。

## 登录界面上的徽标

在`Users`界面上，`New User`旁边的图片按钮可以让您上传显示在登录页面上的徽标。文件必须是小于 1 MB 的 PNG。

整套安装只有一个登录徽标。每个企业的每位用户都会看到它，因此为客户托管账务的会计师事务所可以在那里展示自己的徽标。它与打印在企业单据上的徽标无关，后者在`Settings` → `Business Details`下设置。

## 客户查看自己的发票

那是另一项功能：客户门户。参见[客户](/sales/customers/)。
