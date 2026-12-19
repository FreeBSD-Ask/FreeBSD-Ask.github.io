+++
title = "如何安装和配置 Galene 视频会议服务器"
template = "page.html"
weight = 40
date = 2026-12-17T23:27:05+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/Translated-articles/edit/main/2025-01/Video-Meeting.md"
nav_key = "articles/2025-01/Video-Meeting"
edit_path = "2025-01/Video-Meeting.md"
updated = "2026-12-17T23:27:05+08:00"
prev = { title = "FreeBSD Periodic 系统简介", path = "@/articles/2025-01/Periodic.md" }
next = { title = "FreeBSD 基金会欢迎董事会新成员：John Baldwin", path = "@/articles/2025-01/John.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 257]
critical_text = "如何安装和配置 Galene 视频会议服务器\n如何安装和配置 Galene 视频会议服务器 { 如何安装和配置 galene 视频会议服务器} 原文：How To Install and Configure the Galene Video Meeting Server 2025 年 7 月 7 日 作者：Benedict Reuschling 一点背景 { 一点背景} 以下内容摘自 Galene 官网： Galene（或 Galène）是一款视频会议服务器（“SFU”），易于部署，对服务器资源需求非常适中。它最初是为讲座、会议和学生辅导而设计，后来人们发现它同样适用于传统会议。Galene 已在两所主要大学（巴黎大学和索邦大学）的生产环境中使用，涵盖讲座、实验课、研讨会和员工会议。 要求 { 要求} 较新的 FreeBSD 系统（本文写作时为版本 14.3） 可以不用 ZFS，但强烈建议使用 FreeBSD 基础设置 { freebsd 基础设置} 首先，确保已经安装了最新的 FreeBSD 系统更新。以 root 身份运行以下命令（行首的 表示 root）： 接着，将 pkg 仓库更新为 分支。编辑 ，把字符串 改成 。然后运行以下命令更新 pkg 数据库： 安装 Galene { 安装 galene} 在从软件包安装 Galene 之前，我们先在 下添加几个 ZFS 数据集来保存视频会议数据。这一步是可选的，Galene\n如何安装和配置 Galene 视频会议服务器 {#如何安装和配置-galene-视频会议服务器}\n一点背景 {#一点背景}\n要求 {#要求}\nFreeBSD 基础设置 {#freebsd-基础设置}\nfreebsd-update fetch install\npkg update\n安装 Galene {#安装-galene}\n为 Galene 创建 ZFS 数据集 {#为-galene-创建-zfs-数据集}\nzfs create -p videostar/var/db/galene/data\nzfs create videostar/var/db/galene/groups\nzfs create videostar/var/db/galene/recordings\n包安装 {#包安装}\npkg install galene\nGalene 配置文件 {#galene-配置文件}\n添加有效的 SSL 证书 {#添加有效的-ssl-证书}\nGalene 启动配置 {#galene-启动配置}\nservice galene enable\nservice galene start\nservice galene status\n测试 Galene {#测试-galene}\nsockstat -l|grep galene\nFreeBSD 网络文章集锦\n目录\nFreeBSD 特色开发项目（滚动更新）\nzfs 速查手册\nFreeBSD 16.0 开发计划\nFreeBSD Jail 的安全性\nFreeBSD Jail 是容器吗？\nFrankenPad T25 上的 FreeBSD 14.3\nFreeBSD Jail 容器中的 Minecraft 服务器\nFreeBSD 15.0 开发计划\nZFS 启动环境中的其他 FreeBSD 版本\nZFS 启动环境详解\n使用 ZFS 启动环境更新 FreeBSD\nRealtek RTL8188CUS – USB 802.11n 无线网卡评测\n为什么是 FreeBSD？\n使用 Pacemaker 与 Corosync 构建 FreeBSD 集群\n在 FreeBSD 上以 lsblk(8) 风格列出块设备\n新型 ZFS 启动环境工具\nFreeBSD 企业级 1 PB 存储\n在 FreeBSD 容器上运行 RabbitMQ 集群"
+++
# 如何安装和配置 Galene 视频会议服务器 {#如何安装和配置-galene-视频会议服务器}

- 原文：[How To Install and Configure the Galene Video Meeting Server](https://freebsdfoundation.org/blog/how-to-install-and-configure-the-galene-video-meeting-server-on-freebsd/)
- 2025 年 7 月 7 日
- 作者：Benedict Reuschling

## 一点背景 {#一点背景}

以下内容摘自 [Galene 官网](https://galene.org/)：

> Galene（或 Galène）是一款视频会议服务器（“SFU”），易于部署，对服务器资源需求非常适中。它最初是为讲座、会议和学生辅导而设计，后来人们发现它同样适用于传统会议。Galene 已在两所主要大学（巴黎大学和索邦大学）的生产环境中使用，涵盖讲座、实验课、研讨会和员工会议。

## 要求 {#要求}

- 较新的 FreeBSD 系统（本文写作时为版本 14.3）
- 可以不用 ZFS，但强烈建议使用

## FreeBSD 基础设置 {#freebsd-基础设置}

首先，确保已经安装了最新的 FreeBSD 系统更新。以 root 身份运行以下命令（行首的 `#` 表示 root）：

```sh,label=sh
# freebsd-update fetch install
```

接着，将 pkg 仓库更新为 `latest` 分支。编辑 `/etc/pkg/Freebsd.conf`，把字符串 `quarterly` 改成 `latest`。然后运行以下命令更新 pkg 数据库：

```sh,label=sh
# pkg update
```

## 安装 Galene {#安装-galene}

在从软件包安装 Galene 之前，我们先在 `/var/db/galene` 下添加几个 ZFS 数据集来保存视频会议数据。这一步是可选的，Galene 在 UFS2 上同样能正常工作。这里之所以用 ZFS，是因为它提供了一些额外功能，在生产环境中可能派得上用场。

假设我们的池叫做 `videostar`。我们在 `/var/db` 下为 Galene 创建数据集。

### 为 Galene 创建 ZFS 数据集 {#为-galene-创建-zfs-数据集}

```sh,label=sh
# zfs create -p videostar/var/db/galene/data
# zfs create videostar/var/db/galene/groups
# zfs create videostar/var/db/galene/recordings
```

这些命令把 `galene` 子目录创建为一个独立数据集，并在其下再建三个数据集：`recordings`、`data` 和 `groups`。稍后我们会往里面填充内容。

### 包安装 {#包安装}

FreeBSD 的软件包体系简单易用，其中已有现成的 Galene 包。接下来安装它：

```sh,label=sh
# pkg install galene
```

安装程序原本会在 `/var/db` 下创建 `/var/db/galene` 的各目录。既然我们提前用 ZFS 数据集建好了它们，管理起来就更灵活了。例如，我们可以为 `recordings` 数据集设置配额。长时间的视频会议往往会让录制文件变得很大。设置配额能防止 Galene 占满池中剩余的磁盘空间。

### Galene 配置文件 {#galene-配置文件}

在首次启动 Galene 前，我们需要定义有哪些 group（群组）。这些群组就是视频会议房间，允许多个用户加入同一个房间，或在不同房间举行会议而互不干扰。同时还要定义用户的权限和密码。

`/var/db/galene/groups` 下的基础示例文件如下：

```ini,label=ini
{
    "users":
    {
        "bob":
        {
            "password": "secret",
            "permissions": "op"
        }
    }
}
```

这里我们定义了一个名为 `bob` 的用户、一个密码以及房间中的操作员权限。房间本身叫做 `videostar`。

## 添加有效的 SSL 证书 {#添加有效的-ssl-证书}

虽然我们没有将其加入 [Ansible playbook](https://github.com/FreeBSDFoundation/blog/tree/main/how-to-install-and-configure-the-galene-video-meeting-server-on-freebsd)，但添加一份来自 `letsencrypt.org` 的有效 SSL 证书相对简单。这部分就留给亲爱的读者作为练习了。简要步骤如下：

```sh,label=sh
pkg install py311-certbot
certbot certonly -d YOURHOSTSFQDN --standalone
cp /usr/local/etc/letsencrypt/live/meet.fortasse.cloud/fullchain.pem /var/db/galene/data/cert.pem
cp /usr/local/etc/letsencrypt/live/meet.fortasse.cloud/privkey.pem /var/db/galene/data/key.pem
chown galene:galene /var/db/galene/data/*
service galene restart
```

## Galene 启动配置 {#galene-启动配置}

Galene 包在安装二进制文件的同时也安装了启动脚本，位于 `/usr/local/etc/rc.d`。要让 Galene 随系统启动，可使用 `service` 向 `/etc/rc.conf` 写入以下内容：

```sh,label=sh
# service galene enable
```

之后启动服务：

```sh,label=sh
# service galene start
```

检查服务是否在运行：

```sh,label=sh
# service galene status
```

若显示 Galene 正在运行并附带进程 ID（PID），说明启动成功。如果没有，请重新检查上面的步骤，并查看 `/var/log/messages` 获取更多提示。

## 测试 Galene {#测试-galene}

我们可以在 `sockstat -l`（监听套接字列表）的输出中找到正在运行的 Galene 进程 PID：

```sh,label=sh
# sockstat -l|grep galene
```

在同一行里，还能看到 Galene 用于接收连接的默认监听端口 8443。假设我们的主机名是 `videostar.example`，在浏览器地址栏中输入：

```sh,label=sh
https://videostar.example:8443
```

此时会打开一个网页，询问你要加入哪个 group。输入 `videostar`（我们在配置文件中定义的那个），点击 `Join` 按钮。在下一页输入配置文件中的用户名和密码，选择允许使用的设备（摄像头、麦克风），然后点击 `Connect` 按钮。如果一切顺利，你就进入了拥有完整权限的视频会议房间。之后只需在 `videostar.json` 文件中添加更多用户并重启 galene 进程，就能把这个网址分享给他人。祝贺你，视频会议愉快！

![](https://freebsdfoundation.org/wp-content/uploads/2025/07/Galene-1024x790.webp "Galene")
