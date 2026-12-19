+++
title = "FreeBSD 9.1-RELEASE 勘误"
template = "page.html"
weight = 272
date = 2026-12-16T21:23:31+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/FreeBSD-relnotes-CN/edit/main/9.1R/errata.md"
nav_key = "relnotes/9.1R/errata"
edit_path = "9.1R/errata.md"
updated = "2026-12-16T21:23:31+08:00"
prev = { title = "FreeBSD 9.1-RELEASE 自述文件", path = "@/relnotes/9.1R/_index.md" }
next = { title = "FreeBSD 9.1-RELEASE 发布计划", path = "@/relnotes/9.1R/schedule.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 257]
critical_text = "FreeBSD 9.1-RELEASE 勘误\nFreeBSD 9.1 RELEASE 勘误 { freebsd 9 1 release 勘误} 摘要 { 摘要} 本文列出 FreeBSD 9.1 RELEASE 的勘误项，包含发行后或在发行周期后期发现的、未能纳入发行版文档的重要信息。这些信息包括安全公告，以及与软件或文档相关、可能影响其运行或可用性的消息。在安装本版本 FreeBSD 之前，应始终查阅本文档的最新版本。 FreeBSD 9.1 RELEASE 的勘误文档将维护至 FreeBSD 9.2 RELEASE 发行。 引言 { 引言} 本勘误文档包含关于 FreeBSD 9.1 RELEASE 的“最新消息”。在安装本版本之前，务必查阅本文档，以了解可能在发布后已经发现并修复的问题。 随发行版实际分发的任何勘误文档副本（例如在 CDROM 发行版上）按定义均已过时，但其他副本在互联网上保持更新，应作为本发行版的“当前勘误”查阅。这些其他勘误副本位于 ，以及任何保持该位置最新镜像的站点。 FreeBSD 9.1 STABLE 的源代码和二进制快照也包含本文档的最新副本（截至快照生成时）。 所有 FreeBSD CERT 安全公告列表，请参阅 或 。 安全公告 { 安全公告} 以下安全公告中描述的问题已在 9.1 RELEASE 中修复。更多信息，请参阅可从 获取的各个公告。 公告 日期 主题 SA 12:01.open\nFreeBSD 9.1-RELEASE 勘误 {#freebsd-9-1-release-勘误}\n摘要 {#摘要}\n引言 {#引言}\n安全公告 {#安全公告}\n最新消息 {#最新消息}\nFreeBSD 发行说明\n编辑日志\n目录\nFreeBSD 15.2-RELEASE 发行说明\nFreeBSD 15.2-RELEASE 发行公告\nFreeBSD 15.2-RELEASE 升级说明\nFreeBSD 15.2-RELEASE 硬件兼容列表\nFreeBSD 15.2-RELEASE 自述文件\nFreeBSD 15.2-RELEASE 勘误\nFreeBSD 15.2-RELEASE 签名校验文件\nFreeBSD 15.2-RELEASE 发布计划\nFreeBSD 15.2-RELEASE EC2 修补版 AMI\nFreeBSD 15.2-RELEASE EC2 AMI\nFreeBSD 15.1-RELEASE 发行说明\nFreeBSD 15.1-RELEASE 发行公告\nFreeBSD 15.1-RELEASE 升级说明\nFreeBSD 15.1-RELEASE 硬件兼容列表\nFreeBSD 15.1-RELEASE 自述文件\nFreeBSD 15.1-RELEASE 勘误\nFreeBSD 15.1-RELEASE 签名校验文件"
+++
# FreeBSD 9.1-RELEASE 勘误 {#freebsd-9-1-release-勘误}

## 摘要 {#摘要}

本文列出 FreeBSD 9.1-RELEASE 的勘误项，包含发行后或在发行周期后期发现的、未能纳入发行版文档的重要信息。这些信息包括安全公告，以及与软件或文档相关、可能影响其运行或可用性的消息。在安装本版本 FreeBSD 之前，应始终查阅本文档的最新版本。

FreeBSD 9.1-RELEASE 的勘误文档将维护至 FreeBSD 9.2-RELEASE 发行。

## 引言 {#引言}

本勘误文档包含关于 FreeBSD 9.1-RELEASE 的“最新消息”。在安装本版本之前，务必查阅本文档，以了解可能在发布后已经发现并修复的问题。

随发行版实际分发的任何勘误文档副本（例如在 CDROM 发行版上）按定义均已过时，但其他副本在互联网上保持更新，应作为本发行版的“当前勘误”查阅。这些其他勘误副本位于 <http://www.FreeBSD.org/releases/>，以及任何保持该位置最新镜像的站点。

FreeBSD 9.1-STABLE 的源代码和二进制快照也包含本文档的最新副本（截至快照生成时）。

所有 FreeBSD CERT 安全公告列表，请参阅 <http://www.FreeBSD.org/security/> 或 `ftp://ftp.FreeBSD.org/pub/FreeBSD/CERT/`。

## 安全公告 {#安全公告}

以下安全公告中描述的问题已在 9.1-RELEASE 中修复。更多信息，请参阅可从 <http://security.FreeBSD.org/> 获取的各个公告。

| 公告 | 日期 | 主题 |
| :--- | :--- | :--- |
| [SA-12:01.openssl](http://security.freebsd.org/advisories/FreeBSD-SA-12:01.openssl.asc) | 2012 年 5 月 3 日 | OpenSSL 多个漏洞 |
| [SA-12:02.crypt](http://security.freebsd.org/advisories/FreeBSD-SA-12:02.crypt.asc) | 2012 年 5 月 30 日 | 错误的 `crypt()` 哈希处理 |
| [SA-12:03.bind](http://security.freebsd.org/advisories/FreeBSD-SA-12:03.bind.asc) | 2012 年 6 月 12 日 | [named(8)](https://man.freebsd.org/cgi/man.cgi?query=named&sektion=8&format=html) 中零长度 RDATA 字段的错误处理 |
| [SA-12:04.sysret](http://security.freebsd.org/advisories/FreeBSD-SA-12:04.sysret.asc) | 2012 年 6 月 12 日 | 从内核返回时的特权提升 |
| [SA-12:05.bind](http://security.freebsd.org/advisories/FreeBSD-SA-12:05.bind.asc) | 2012 年 8 月 6 日 | [named(8)](https://man.freebsd.org/cgi/man.cgi?query=named&sektion=8&format=html) DNSSEC 验证拒绝服务 |
| [SA-12:06.bind](http://security.freebsd.org/advisories/FreeBSD-SA-12:06.bind.asc) | 2012 年 11 月 22 日 | 多个 [named(8)](https://man.freebsd.org/cgi/man.cgi?query=named&sektion=8&format=html) 拒绝服务漏洞 |
| [SA-12:07.hostapd](http://security.freebsd.org/advisories/FreeBSD-SA-12:07.hostapd.asc) | 2012 年 11 月 22 日 | EAP-TLS 消息的消息长度验证不足 |
| [SA-12:08.linux](http://security.freebsd.org/advisories/FreeBSD-SA-12:08.linux.asc) | 2012 年 11 月 22 日 | Linux 兼容层输入验证错误 |

## 最新消息 {#最新消息}

[2012 年 11 月 2 日] 当前的 [mfi(4)](https://man.freebsd.org/cgi/man.cgi?query=mfi&sektion=4&format=html) 驱动程序在处理 SYSPD 卷（又称 JBOD）中大于 2^32 个扇区的磁盘时存在溢出错误，会导致数据损坏。此错误已在 FreeBSD-CURRENT 上修复，但为时已晚，未能纳入本发行版。计划为 9.1-RELEASE 发布勘误通知。

[2012 年 12 月 25 日] 安装说明中有关升级过程的信息有误。所有错误均已在在线版本中修复。

- “发行说明中的升级部分”的链接 URL、即将应用安全公告或勘误通知的分支名称，以及 [freebsd-update(8)](https://man.freebsd.org/cgi/man.cgi?query=freebsd-update&sektion=8&format=html) 的命令行参数均为 9.0-RELEASE 的，而非 9.1-RELEASE 的。
- [freebsd-update(8)](https://man.freebsd.org/cgi/man.cgi?query=freebsd-update&sektion=8&format=html) 工具支持的版本列表有误。对于 9.X，支持以下版本：`9.0-RELEASE`、`9.1-BETA1` 和 `9.1-RC[123]`。
