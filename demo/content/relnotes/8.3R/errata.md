+++
title = "FreeBSD 8.3-RELEASE 勘误"
template = "page.html"
weight = 296
date = 2026-12-16T21:23:31+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/FreeBSD-relnotes-CN/edit/main/8.3R/errata.md"
nav_key = "relnotes/8.3R/errata"
edit_path = "8.3R/errata.md"
updated = "2026-12-16T21:23:31+08:00"
prev = { title = "FreeBSD 8.3-RELEASE 自述文件", path = "@/relnotes/8.3R/_index.md" }
next = { title = "FreeBSD 8.3-RELEASE 发布计划", path = "@/relnotes/8.3R/schedule.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 257]
critical_text = "FreeBSD 8.3-RELEASE 勘误\nFreeBSD 8.3 RELEASE 勘误 { freebsd 8 3 release 勘误} FreeBSD 项目 版权 © 2012 FreeBSD 文档项目 FreeBSD 是 FreeBSD 基金会的注册商标。 Intel、Celeron、EtherExpress、i386、i486、Itanium、Pentium 和 Xeon 是 Intel Corporation 或其子公司在美国和其他国家的商标或注册商标。 SPARC、SPARC64、SPARCengine 和 UltraSPARC 是 SPARC 国际公司在美国及其他国家的商标。SPARC 国际公司拥有所有 SPARC 商标，并根据许可协议允许其成员适当使用这些商标。 许多制造商和销售商用于区分其产品的标识被声明为商标。本文档中出现这些标识时，如果 FreeBSD 项目已知该商标声明，这些标识后面会加上“™”或“®”符号。 摘要 { 摘要} 本文档列出 FreeBSD 8.3 RELEASE 的勘误条目，其中包含发布之后或发布周期过晚而无法纳入发行文档的重要信息。这些信息包括安全公告，以及可能影响软件或文档运行或可用性的相关消息。在安装此版本的 FreeBSD 之前，应始终查阅本文档的最新版本。 本 FreeBSD 8.3 RELEASE 勘误文档将一直维护到 FreeBSD 8.4 RELEASE 发布。 1 \nFreeBSD 8.3-RELEASE 勘误 {#freebsd-8-3-release-勘误}\n摘要 {#摘要}\n1 引言 {#_1-引言}\n2 安全公告 {#_2-安全公告}\n3 待解决问题 {#_3-待解决问题}\n4 最新消息和修正 {#_4-最新消息和修正}\nFreeBSD 发行说明\n编辑日志\n目录\nFreeBSD 15.2-RELEASE 发行说明\nFreeBSD 15.2-RELEASE 发行公告\nFreeBSD 15.2-RELEASE 升级说明\nFreeBSD 15.2-RELEASE 硬件兼容列表\nFreeBSD 15.2-RELEASE 自述文件\nFreeBSD 15.2-RELEASE 勘误\nFreeBSD 15.2-RELEASE 签名校验文件\nFreeBSD 15.2-RELEASE 发布计划\nFreeBSD 15.2-RELEASE EC2 修补版 AMI\nFreeBSD 15.2-RELEASE EC2 AMI\nFreeBSD 15.1-RELEASE 发行说明\nFreeBSD 15.1-RELEASE 发行公告\nFreeBSD 15.1-RELEASE 升级说明\nFreeBSD 15.1-RELEASE 硬件兼容列表\nFreeBSD 15.1-RELEASE 自述文件\nFreeBSD 15.1-RELEASE 勘误\nFreeBSD 15.1-RELEASE 签名校验文件"
+++
# FreeBSD 8.3-RELEASE 勘误 {#freebsd-8-3-release-勘误}

**FreeBSD 项目**

版权 © 2012 FreeBSD 文档项目

```ini,label=ini
$FreeBSD: releng/8.3/release/doc/en_US.ISO8859-1/errata/article.sgml 233115 2012-03-18 12:07:00Z hrs $
```

FreeBSD 是 FreeBSD 基金会的注册商标。

Intel、Celeron、EtherExpress、i386、i486、Itanium、Pentium 和 Xeon 是 Intel Corporation 或其子公司在美国和其他国家的商标或注册商标。

SPARC、SPARC64、SPARCengine 和 UltraSPARC 是 SPARC 国际公司在美国及其他国家的商标。SPARC 国际公司拥有所有 SPARC 商标，并根据许可协议允许其成员适当使用这些商标。

许多制造商和销售商用于区分其产品的标识被声明为商标。本文档中出现这些标识时，如果 FreeBSD 项目已知该商标声明，这些标识后面会加上“™”或“®”符号。

## 摘要 {#摘要}

本文档列出 FreeBSD 8.3-RELEASE 的勘误条目，其中包含发布之后或发布周期过晚而无法纳入发行文档的重要信息。这些信息包括安全公告，以及可能影响软件或文档运行或可用性的相关消息。在安装此版本的 FreeBSD 之前，应始终查阅本文档的最新版本。

本 FreeBSD 8.3-RELEASE 勘误文档将一直维护到 FreeBSD 8.4-RELEASE 发布。

## 1 引言 {#_1-引言}

本勘误文档包含有关 FreeBSD 8.3-RELEASE 的“最新消息”。在安装此版本之前，请务必查阅本文档，了解发布后发现的任何情况或可能已经发现并修复的问题。

随发行版实际分发的任何版本的勘误文档（例如 CDROM 发行版中的版本）按定义都会过时，但其他副本会在互联网上保持更新，应作为本发行版的“当前勘误”查阅。这些勘误副本位于 <http://www.FreeBSD.org/releases/>，以及任何对该位置保持最新镜像的站点。

FreeBSD 8.2-STABLE 的源代码和二进制快照也包含本文档的最新副本（截至快照生成时）。

有关所有 FreeBSD CERT 安全公告的列表，请参阅 <http://www.FreeBSD.org/security/> 或 <ftp://ftp.FreeBSD.org/pub/FreeBSD/CERT/>。

## 2 安全公告 {#_2-安全公告}

无公告。

## 3 待解决问题 {#_3-待解决问题}

无待解决问题。

## 4 最新消息和修正 {#_4-最新消息和修正}

无最新消息。

---

本文档及其他与发行相关的文档可从 <ftp://ftp.FreeBSD.org/> 下载。

关于 FreeBSD 的问题，请在联系 <questions@FreeBSD.org> 之前先阅读[文档](http://www.FreeBSD.org/docs.html)。

如有关于本文档的疑问，请发送电子邮件至 <doc@FreeBSD.org>。
