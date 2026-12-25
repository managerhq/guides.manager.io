---
title: "安装 Manager 并创建企业"
navTitle: "安装并创建企业"
description: "下载桌面版，完成安装，创建您的第一个企业并填写企业信息。"
sourceHash: "33e4dbfb909d"
---
本指南使用免费的桌面版。如果您使用云端版或服务器版，请直接跳到[创建企业](#create-a-business)：从那里开始，所有内容都相同。

## 下载并安装

1. 前往 [www.manager.io/download](https://www.manager.io/download/)。
2. 下载适合您电脑的文件并打开它。

| 系统 | 要求 | 文件 |
|---|---|---|
| Windows | Windows 10（64 位）或更新版本 | `Manager-x64.appx` |
| macOS | macOS 12 或更新版本 | Apple Silicon 使用 `Manager-arm64.dmg`，Intel 使用 `Manager-x64.dmg` |
| Linux | Ubuntu 20.04、Fedora 38 或更新版本（64 位） | `Manager-x86_64.AppImage` |

使用它不需要账号、许可证密钥或互联网连接。

## 创建企业

Manager 打开后，您会看到`Businesses`界面。它列出您在 Manager 中管理的所有企业。第一次打开时它是空的。

1. 点击`Add Business`，然后点击`Create New Business`。
2. 在`Business Name`中输入名称。
3. 点击`Create New Business`。

Manager 会打开新建的企业。左侧自上而下有四个标签页：`Summary`、`Journal Entries`、`Reports`和`Settings`。

::: tip 一个企业还是多个企业？
Manager 中的一个“企业”就是一套账。如果您经营两个相互独立的法律实体，请创建两个企业。如果您经营的是一个实体，下设多个分支机构或多项业务，请创建一个企业并使用[部门](/accountants/divisions-and-projects/)。
:::

## 填写企业信息

1. 进入`Settings`标签页。
2. 点击`Business Details`。
3. 输入名称和地址。它们会打印在发票和其他单据的顶部。
4. 要添加徽标，请使用`Image`字段。
5. 点击`Update`。

`Address`是一个文本框，您怎么输入，它就怎么打印。请把客户需要知道的信息都写进去：邮寄地址、电话号码、电子邮件地址。税号或公司注册号也可以写在这里，或者写在放置于`Business Details`的[自定义字段](/customize/custom-fields/)中。

::: note 两个名称
一个企业有两个名称。创建企业时输入的名称是其文件的名称，也是`Businesses`界面上显示的名称。`Business Details`下的`Business Name`则是打印在发票和报表上的名称。两者可以不同：列表中用简称，单据上用完整的商号。如果您将`Business Name`留空，单据上会显示第一个名称。
:::

## 设置货币和格式

仍然在`Settings`中：

- `Currencies` → `Base Currency`：输入代码（例如 USD）、名称和符号。基础货币就是报表所使用的货币。请在录入交易之前设置好。
- `Date & Number Format`：选择日期、时间和数字的显示方式，以及在选择日期的日历中一周从星期几开始。这些格式只属于当前企业，其他企业可以使用不同的格式。

如果您使用不止一种货币，请稍后阅读[多币种](/currencies/how-it-works/)。现在还用不到。

## 您的数据会随着操作自动保存

整个企业没有“保存”按钮。每次您在表单上点击`Create`或`Update`，更改就会写入磁盘。

每个企业是一个文件，以企业名称命名，扩展名为 `.manager`。在桌面版中，这些文件位于“文档”文件夹内名为 `Manager.io` 的文件夹中。为了保证它们的安全，请做好备份：请参阅[备份与恢复](/admin/backup/)。

## 下一步

- [熟悉界面](/start/tour/)
- [选择您的标签页](/start/tabs/)
- [您的第一批交易](/start/first-transactions/)
- [在测试企业中练习](/start/practice-business/)
