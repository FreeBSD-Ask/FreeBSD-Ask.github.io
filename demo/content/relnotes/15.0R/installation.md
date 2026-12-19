+++
title = "FreeBSD 15.0-RELEASE 安装说明"
template = "page.html"
weight = 42
date = 2026-12-17T11:16:43+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/FreeBSD-relnotes-CN/edit/main/15.0R/installation.md"
nav_key = "relnotes/15.0R/installation"
edit_path = "15.0R/installation.md"
updated = "2026-12-17T11:16:43+08:00"
prev = { title = "FreeBSD 15.0-RELEASE 发行公告", path = "@/relnotes/15.0R/announce.md" }
next = { title = "FreeBSD 15.0-RELEASE 硬件兼容列表", path = "@/relnotes/15.0R/hardware.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 257]
critical_text = "FreeBSD 15.0-RELEASE 安装说明\nFreeBSD 15.0 RELEASE 安装说明 { freebsd 15 0 release 安装说明} 摘要 { 摘要} 本文简要说明如何安装 FreeBSD 15.0 RELEASE，以及如何升级运行旧版本的系统。 安装 FreeBSD { 安装 freebsd} FreeBSD 手册的 安装 FreeBSD 章节提供了关于安装程序本身的更详细信息，包括带截图的引导式演练。 升级 FreeBSD { 升级 freebsd} 如果要从旧版 FreeBSD 升级，请仔细阅读发行说明中的升级部分，了解值得注意的不兼容性。 从源码升级 { 从源码升级} 基于源代码的更新步骤请参阅 从源码更新 FreeBSD。 使用 Git 时请使用 分支，后续的安全公告或勘误通知都将应用在该分支上。 使用 FreeBSD Update 升级 { 使用 freebsd update 升级} freebsd update(8) 工具支持对运行旧版 FreeBSD 的 amd64 和 arm64 系统做二进制升级。运行 14.3 RELEASE 的系统可按以下步骤升级： 重要 此步骤至关重要：如果未应用 FreeBSD EN 25:18.freebsd update 勘误更新就升级到 15.0 RELEASE，系统将无法运行！ 现在，freebsd update(8) 工具可以获取属于 15.0 REL\nFreeBSD 15.0-RELEASE 安装说明 {#freebsd-15-0-release-安装说明}\n摘要 {#摘要}\n安装 FreeBSD {#安装-freebsd}\n升级 FreeBSD {#升级-freebsd}\n从源码升级 {#从源码升级}\n使用 FreeBSD Update 升级 {#使用-freebsd-update-升级}\nfreebsd-update fetch\nfreebsd-update install\nfreebsd-update upgrade -r 15.0-RELEASE\nfreebsd-update install\nshutdown -r now\nfreebsd-update install\nfreebsd-update install\nshutdown -r now\nFreeBSD 发行说明\n编辑日志\n目录\nFreeBSD 15.2-RELEASE 发行说明\nFreeBSD 15.2-RELEASE 发行公告\nFreeBSD 15.2-RELEASE 升级说明\nFreeBSD 15.2-RELEASE 硬件兼容列表\nFreeBSD 15.2-RELEASE 自述文件\nFreeBSD 15.2-RELEASE 勘误\nFreeBSD 15.2-RELEASE 签名校验文件\nFreeBSD 15.2-RELEASE 发布计划\nFreeBSD 15.2-RELEASE EC2 修补版 AMI\nFreeBSD 15.2-RELEASE EC2 AMI\nFreeBSD 15.1-RELEASE 发行说明\nFreeBSD 15.1-RELEASE 发行公告\nFreeBSD 15.1-RELEASE 升级说明\nFreeBSD 15.1-RELEASE 硬件兼容列表\nFreeBSD 15.1-RELEASE 自述文件\nFreeBSD 15.1-RELEASE 勘误\nFreeBSD 15.1-RELEASE 签名校验文件"
+++
# FreeBSD 15.0-RELEASE 安装说明 {#freebsd-15-0-release-安装说明}

## 摘要 {#摘要}

本文简要说明如何安装 FreeBSD 15.0-RELEASE，以及如何升级运行旧版本的系统。

## 安装 FreeBSD {#安装-freebsd}

FreeBSD 手册的 [安装 FreeBSD](https://docs.freebsd.org/en/books/handbook/bsdinstall/) 章节提供了关于安装程序本身的更详细信息，包括带截图的引导式演练。

## 升级 FreeBSD {#升级-freebsd}

如果要从旧版 FreeBSD 升级，请仔细阅读[发行说明](@/relnotes/15.0R/relnotes.md)中的升级部分，了解值得注意的不兼容性。

## 从源码升级 {#从源码升级}

基于源代码的更新步骤请参阅 [从源码更新 FreeBSD](https://docs.freebsd.org/en/books/handbook/cutting-edge/#makeworld)。

使用 Git 时请使用 `releng/15.0` 分支，后续的安全公告或勘误通知都将应用在该分支上。

## 使用 FreeBSD Update 升级 {#使用-freebsd-update-升级}

[freebsd-update(8)](https://man.freebsd.org/cgi/man.cgi?query=freebsd-update&sektion=8&format=html) 工具支持对运行旧版 FreeBSD 的 amd64 和 arm64 系统做二进制升级。运行 14.3-RELEASE 的系统可按以下步骤升级：

```sh,label=sh
# freebsd-update fetch
# freebsd-update install
```

> **重要**
>
> 此步骤至关重要：如果未应用 FreeBSD-EN-25:18.freebsd-update 勘误更新就升级到 15.0-RELEASE，系统将无法运行！

现在，[freebsd-update(8)](https://man.freebsd.org/cgi/man.cgi?query=freebsd-update&sektion=8&format=html) 工具可以获取属于 15.0-RELEASE 的文件。在此过程中，[freebsd-update(8)](https://man.freebsd.org/cgi/man.cgi?query=freebsd-update&sektion=8&format=html) 会请求协助合并配置文件。

```sh,label=sh
# freebsd-update upgrade -r 15.0-RELEASE
# freebsd-update install
```

在更新非内核组件之前，必须重启系统以使用新安装的内核。

```sh,label=sh
# shutdown -r now
```

重启后，需要再次运行 [freebsd-update(8)](https://man.freebsd.org/cgi/man.cgi?query=freebsd-update&sektion=8&format=html) 以安装新的用户态组件：

```sh,label=sh
# freebsd-update install
```

此时，从旧版 FreeBSD 升级的系统用户会被 [freebsd-update(8)](https://man.freebsd.org/cgi/man.cgi?query=freebsd-update&sektion=8&format=html) 提示重新编译或重新安装所有第三方应用程序（例如从 Ports 树安装的 Port，或通过 [pkg(8)](https://man.freebsd.org/cgi/man.cgi?query=pkg&sektion=8&format=html) 安装的软件包），因为系统库已更新。

在更新已安装的第三方应用程序后（同样，仅在 [freebsd-update(8)](https://man.freebsd.org/cgi/man.cgi?query=freebsd-update&sektion=8&format=html) 输出消息表明需要这样做时），再次运行 [freebsd-update(8)](https://man.freebsd.org/cgi/man.cgi?query=freebsd-update&sektion=8&format=html)，以便删除旧的（不再使用的）系统库：

```sh,label=sh
# freebsd-update install
```

最后，重启进入完整的 15.0-RELEASE 系统：

```sh,label=sh
# shutdown -r now
```
