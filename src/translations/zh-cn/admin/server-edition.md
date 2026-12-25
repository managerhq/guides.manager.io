---
title: "服务器版"
description: "在您自己的电脑上运行 Manager，让整个团队都能通过浏览器使用。安装、选项和日常维护。"
sourceHash: "6dc7d03bb100"
---
服务器版就是把 Manager 作为一个私有网站，运行在由您掌控的电脑上。团队中的每个人都在网页浏览器中打开它，同时在相同的企业中工作。

如果您不想自己运行服务器，[云端版](https://www.manager.cloud)是同样的产品，由服务方为您托管。

## 您需要什么

- 一台在大家需要访问期间保持开机的电脑：Windows、macOS 或 Linux。
- 每个人的设备上有一个网页浏览器。

不需要数据库或其他软件。

## 安装并启动

1. 从 [www.manager.io](https://www.manager.io/server-edition/) 下载适用于您系统的服务器版并解压。
2. 启动它：
   - Windows：双击 `ManagerServer.exe`。
   - macOS 或 Linux：在终端中运行 `./ManagerServer`。
3. 出现一个窗口，表明服务器正在运行。请让它保持打开。关闭窗口会停止服务器。
4. 在同一台电脑上打开浏览器，访问 `http://localhost:5000`。

第一次使用时，用户名 `administrator` 已经填好，由您为它设置密码。

## 让其他人连接

您网络中的其他人访问的地址是 `http://` 加上服务器电脑的名称或地址，再加上 `:5000`，例如 `http://office-pc:5000`。

- 在服务器电脑的防火墙中允许该端口的传入连接。
- 为每个人创建一个用户：参见[用户与权限](/admin/users-and-permissions/)。

## 选项

启动服务器时加上选项，可以改变它的运行方式。

| 选项 | 作用 | 示例 |
|---|---|---|
| `--urls` | 设置监听的地址和端口 | `--urls http://*:8080` |
| `--path` | 设置数据文件夹 | `--path /srv/manager-data` |
| `--smtp` | 让用户可以通过电子邮件重置忘记的密码 | `--smtp smtp://user:password@mail.example.com:587?from=noreply@example.com` |

```
./ManagerServer --urls http://*:8080 --path /srv/manager-data
```

## Docker

提供容器镜像。

```
docker run -d -p 5000:8080 -v manager-data:/data public.ecr.aws/manager/manager
```

数据位于容器内的 `/data`：请像上面那样把它放在卷上，这样更新后数据仍然保留。在容器内，服务器监听 8080 端口。

## 从办公室之外访问

Manager 本身不对连接进行加密。在让它可以从互联网访问之前，请把它放在提供 HTTPS 的反向代理之后，或者通过 VPN 访问。如果您看不懂这句话，请改用云端版：这件事做错了，您的账目就会暴露在外。

另外，请为每个用户启用多因素认证。

## 数据在哪里

在数据文件夹中，服务器启动时会显示它的位置。默认情况下，它是运行服务器的账户的“文档”文件夹里的 `Manager.io`。里面有什么，参见[迁移企业](/admin/moving-data/)。

## 备份

请定期备份**整个数据文件夹**：企业、附件和用户。把它复制到另一台机器或云存储上。也可以在浏览器中用`Backup`备份单个企业。参见[备份与恢复](/admin/backup/)。

## 更新

1. 备份数据文件夹。
2. 停止服务器。
3. 用新版本替换程序文件。使用 Docker 时，拉取新镜像并重新创建容器。
4. 启动服务器。

您的数据文件夹与程序是分开的，不会被触及。企业在第一次打开时升级。此后无法退回旧版本，这就是要先备份的原因。

## 忘记管理员密码

1. 停止服务器。
2. 在数据文件夹中打开 ``Users`` 文件夹，删除名为 `administrator` 的文件。
3. 启动服务器。系统会要求您创建新的管理员密码。

服务器每次启动时都会显示这套步骤。

## 从桌面版迁移到服务器版

对每个企业：在桌面版上使用`Backup`，然后在服务器上使用`Add Business` → `Import Business`。参见[迁移企业](/admin/moving-data/)。
