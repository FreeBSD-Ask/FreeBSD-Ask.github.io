+++
title = "FreeBSD 14.1-RELEASE 安装说明"
template = "page.html"
weight = 68
date = 2026-12-17T11:16:43+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/FreeBSD-relnotes-CN/edit/main/14.1R/installation.md"
nav_key = "relnotes/14.1R/installation"
edit_path = "14.1R/installation.md"
updated = "2026-12-17T11:16:43+08:00"
prev = { title = "FreeBSD 14.1-RELEASE 发行公告", path = "@/relnotes/14.1R/announce.md" }
next = { title = "FreeBSD 14.1-RELEASE 硬件兼容列表", path = "@/relnotes/14.1R/hardware.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 257]
critical_text = "FreeBSD 14.1-RELEASE 安装说明\nFreeBSD 14.1 RELEASE 安装说明 { freebsd 14 1 release 安装说明} 摘要 { 摘要} 本文简要说明如何安装 FreeBSD 14.1 RELEASE，以及如何升级运行早期版本的系统。 安装 FreeBSD { 安装 freebsd} FreeBSD 手册中的 安装 FreeBSD 一章提供了关于安装程序本身的更详细资料，包括带截图的引导式操作说明。 升级 FreeBSD { 升级 freebsd} 如果要从之前的 FreeBSD 版本升级，请仔细阅读发行说明中的升级章节，了解值得注意的不兼容性问题。 从源代码升级 { 从源代码升级} 基于源代码更新的步骤见从源代码更新 FreeBSD。 使用 Git 时请使用 分支，后续的安全公告或勘误通知都将应用于该分支。 使用“FreeBSD Update”升级 { 使用 freebsd update 升级} freebsd update(8) 工具支持二进制升级运行早期 FreeBSD 版本的 amd64、arm64 和 i386 系统。运行 13.3 RELEASE 或 14.0 RELEASE 的系统可按如下方式升级： 现在 freebsd update(8) 工具可以获取属于 14.1 RELEASE 的内容。在此过程中，freebsd update(8) 会请求协助合并配置文件。 系统现在必须\nFreeBSD 14.1-RELEASE 安装说明 {#freebsd-14-1-release-安装说明}\n摘要 {#摘要}\n安装 FreeBSD {#安装-freebsd}\n升级 FreeBSD {#升级-freebsd}\n从源代码升级 {#从源代码升级}\n使用“FreeBSD Update”升级 {#使用-freebsd-update-升级}\nfreebsd-update fetch\nfreebsd-update install\nfreebsd-update upgrade -r 14.1-RELEASE\nfreebsd-update install\nshutdown -r now\nfreebsd-update install\nfreebsd-update install\nshutdown -r now\nFreeBSD 发行说明\n编辑日志\n目录\nFreeBSD 15.2-RELEASE 发行说明\nFreeBSD 15.2-RELEASE 发行公告\nFreeBSD 15.2-RELEASE 升级说明\nFreeBSD 15.2-RELEASE 硬件兼容列表\nFreeBSD 15.2-RELEASE 自述文件\nFreeBSD 15.2-RELEASE 勘误\nFreeBSD 15.2-RELEASE 签名校验文件\nFreeBSD 15.2-RELEASE 发布计划\nFreeBSD 15.2-RELEASE EC2 修补版 AMI\nFreeBSD 15.2-RELEASE EC2 AMI\nFreeBSD 15.1-RELEASE 发行说明\nFreeBSD 15.1-RELEASE 发行公告\nFreeBSD 15.1-RELEASE 升级说明\nFreeBSD 15.1-RELEASE 硬件兼容列表\nFreeBSD 15.1-RELEASE 自述文件\nFreeBSD 15.1-RELEASE 勘误\nFreeBSD 15.1-RELEASE 签名校验文件"
+++
# FreeBSD 14.1-RELEASE 安装说明 {#freebsd-14-1-release-安装说明}

## 摘要 {#摘要}

本文简要说明如何安装 FreeBSD 14.1-RELEASE，以及如何升级运行早期版本的系统。

## 安装 FreeBSD {#安装-freebsd}

FreeBSD 手册中的 [安装 FreeBSD](https://docs.freebsd.org/en/books/handbook/bsdinstall/) 一章提供了关于安装程序本身的更详细资料，包括带截图的引导式操作说明。

## 升级 FreeBSD {#升级-freebsd}

如果要从之前的 FreeBSD 版本升级，请仔细阅读[发行说明](@/relnotes/14.1R/relnotes.md)中的升级章节，了解值得注意的不兼容性问题。

## 从源代码升级 {#从源代码升级}

基于源代码更新的步骤见[从源代码更新 FreeBSD](https://docs.freebsd.org/en/books/handbook/cutting-edge/#makeworld)。

使用 Git 时请使用 `releng/14.1` 分支，后续的安全公告或勘误通知都将应用于该分支。

## 使用“FreeBSD Update”升级 {#使用-freebsd-update-升级}

[freebsd-update(8)](https://man.freebsd.org/cgi/man.cgi?query=freebsd-update&sektion=8&format=html) 工具支持二进制升级运行早期 FreeBSD 版本的 amd64、arm64 和 i386 系统。运行 13.3-RELEASE 或 14.0-RELEASE 的系统可按如下方式升级：

```sh,label=sh
# freebsd-update fetch
# freebsd-update install
```

现在 [freebsd-update(8)](https://man.freebsd.org/cgi/man.cgi?query=freebsd-update&sektion=8&format=html) 工具可以获取属于 14.1-RELEASE 的内容。在此过程中，[freebsd-update(8)](https://man.freebsd.org/cgi/man.cgi?query=freebsd-update&sektion=8&format=html) 会请求协助合并配置文件。

```sh,label=sh
# freebsd-update upgrade -r 14.1-RELEASE
# freebsd-update install
```

系统现在必须使用新安装的内核重新启动，之后才能更新非内核组件。

```sh,label=sh
# shutdown -r now
```

重新启动后，需要再次运行 [freebsd-update(8)](https://man.freebsd.org/cgi/man.cgi?query=freebsd-update&sektion=8&format=html) 以安装新的用户空间组件：

```sh,label=sh
# freebsd-update install
```

此时，由于系统库的更新，从早期 FreeBSD 版本升级的系统用户会被 [freebsd-update(8)](https://man.freebsd.org/cgi/man.cgi?query=freebsd-update&sektion=8&format=html) 提示重新构建或重新安装所有第三方应用程序（例如从 Ports 树安装的 Port 或由 [pkg(8)](https://man.freebsd.org/cgi/man.cgi?query=pkg&sektion=8&format=html) 安装的软件包）。

更新已安装的第三方应用程序后（同样，仅当 [freebsd-update(8)](https://man.freebsd.org/cgi/man.cgi?query=freebsd-update&sektion=8&format=html) 打印了表明需要这样做的消息时），再次运行 [freebsd-update(8)](https://man.freebsd.org/cgi/man.cgi?query=freebsd-update&sektion=8&format=html)，以便删除旧的（不再使用的）系统库：

```sh,label=sh
# freebsd-update install
```

最后，重新启动进入 14.1-RELEASE：

```sh,label=sh
# shutdown -r now
```
