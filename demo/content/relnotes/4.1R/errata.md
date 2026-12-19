+++
title = "FreeBSD 4.1-RELEASE 勘误"
template = "page.html"
weight = 779
date = 2026-12-16T21:23:31+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/FreeBSD-relnotes-CN/edit/main/4.1R/errata.md"
nav_key = "relnotes/4.1R/errata"
edit_path = "4.1R/errata.md"
updated = "2026-12-16T21:23:31+08:00"
prev = { title = "FreeBSD 4.1-RELEASE 发行公告", path = "@/relnotes/4.1R/announce.md" }
next = { title = "FreeBSD 4.0-RELEASE 发行说明", path = "@/relnotes/4.0R/notes.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 257]
critical_text = "FreeBSD 4.1-RELEASE 勘误\nFreeBSD 4.1 RELEASE 勘误 { freebsd 4 1 release 勘误} 在安装此版本 FreeBSD 之前，如果你不打算阅读其他任何文档，至少无论如何都应该 阅读勘误 ，以免遇到已经发现并修复的问题。顾名思义，这个 文件显然已经过时，但其他副本会在网络上持续更新，应作为你所用发行版的“当前勘误”查阅。这些勘误副本位于： 1. 2. ftp://ftp.FreeBSD.org/pub/FreeBSD/releases/ /ERRATA.TXT （以及任何保持该位置最新镜像的站点）。 对此文件的任何更改也会自动通过电子邮件发送到： 有关所有 FreeBSD 安全公告，请参阅： 以获取最新的安全事件信息。 安全公告 { 安全公告} 当前有效的安全公告：无 系统更新信息 { 系统更新信息} FreeBSD 引导管理器（boot0）有一个错误，会导致机器在引导时挂起且屏幕没有任何输出。 修复方法： 通过引导软盘或 CD ROM 将机器引导进入 FreeBSD，然后从以下位置下载新的 boot0 二进制文件： 下载新的二进制文件后，使用 boot0cfg 命令将其安装到硬盘上。例如，如果你的 boot0 位于磁盘 ad0 上，可运行以下命令： 你也可以使用 cvsup 更新源代码树，然后从源代码构建新的 boot0 二进制文件。你需要 src/sys/boot/i38\nFreeBSD 4.1-RELEASE 勘误 {#freebsd-4-1-release-勘误}\n安全公告 {#安全公告}\n系统更新信息 {#系统更新信息}\nFreeBSD 发行说明\n编辑日志\n目录\nFreeBSD 15.2-RELEASE 发行说明\nFreeBSD 15.2-RELEASE 发行公告\nFreeBSD 15.2-RELEASE 升级说明\nFreeBSD 15.2-RELEASE 硬件兼容列表\nFreeBSD 15.2-RELEASE 自述文件\nFreeBSD 15.2-RELEASE 勘误\nFreeBSD 15.2-RELEASE 签名校验文件\nFreeBSD 15.2-RELEASE 发布计划\nFreeBSD 15.2-RELEASE EC2 修补版 AMI\nFreeBSD 15.2-RELEASE EC2 AMI\nFreeBSD 15.1-RELEASE 发行说明\nFreeBSD 15.1-RELEASE 发行公告\nFreeBSD 15.1-RELEASE 升级说明\nFreeBSD 15.1-RELEASE 硬件兼容列表\nFreeBSD 15.1-RELEASE 自述文件\nFreeBSD 15.1-RELEASE 勘误\nFreeBSD 15.1-RELEASE 签名校验文件"
+++
# FreeBSD 4.1-RELEASE 勘误 {#freebsd-4-1-release-勘误}

在安装此版本 FreeBSD 之前，如果你不打算阅读其他任何文档，至少无论如何都应该**阅读勘误**，以免遇到已经发现并修复的问题。顾名思义，这个 `ERRATA.TXT` 文件显然已经过时，但其他副本会在网络上持续更新，应作为你所用发行版的“当前勘误”查阅。这些勘误副本位于：

1. <http://www.FreeBSD.org/releases/>
2. **ftp://ftp.FreeBSD.org/pub/FreeBSD/releases/<your-release>/ERRATA.TXT**（以及任何保持该位置最新镜像的站点）。

对此文件的任何更改也会自动通过电子邮件发送到：

<freebsd-current@FreeBSD.org>

有关所有 FreeBSD 安全公告，请参阅：

<http://www.FreeBSD.org/security/>

以获取最新的安全事件信息。

## 安全公告 {#安全公告}

当前有效的安全公告：无

## 系统更新信息 {#系统更新信息}

FreeBSD 引导管理器（boot0）有一个错误，会导致机器在引导时挂起且屏幕没有任何输出。

**修复方法：** 通过引导软盘或 CD-ROM 将机器引导进入 FreeBSD，然后从以下位置下载新的 boot0 二进制文件：

<http://people.FreeBSD.org/~jhb/4.1R/i386/boot0>

下载新的二进制文件后，使用 boot0cfg 命令将其安装到硬盘上。例如，如果你的 boot0 位于磁盘 ad0 上，可运行以下命令：

```sh,label=sh
/usr/sbin/boot0cfg -B -b /path/to/downloaded/boot0 ad0
```

你也可以使用 cvsup 更新源代码树，然后从源代码构建新的 boot0 二进制文件。你需要 **src/sys/boot/i386/boot0/boot0.s** 的 1.14.2.3 版或更新版本。

此文件的 MD5 校验和为：

```sh,label=sh
MD5 (boot0) = 8770a386dba44f0aa06b15db72c1f624
```

要验证所下载副本的校验和，请执行以下命令：

```sh,label=sh
/sbin/md5 /path/to/downloaded/boot0
```

并与上面的值比较。

[发行版首页](https://www.freebsd.org/releases/)
