+++
title = "FreeBSD 8.1-RELEASE 勘误"
template = "page.html"
weight = 310
date = 2026-12-16T21:23:31+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/FreeBSD-relnotes-CN/edit/main/8.1R/errata.md"
nav_key = "relnotes/8.1R/errata"
edit_path = "8.1R/errata.md"
updated = "2026-12-16T21:23:31+08:00"
prev = { title = "FreeBSD 8.1-RELEASE 自述文件", path = "@/relnotes/8.1R/_index.md" }
next = { title = "FreeBSD 8.1-RELEASE 发布计划", path = "@/relnotes/8.1R/schedule.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 257]
critical_text = "FreeBSD 8.1-RELEASE 勘误\nFreeBSD 8.1 RELEASE 勘误 { freebsd 8 1 release 勘误} FreeBSD 项目 版权 © 2010 FreeBSD 文档项目 FreeBSD 是 FreeBSD 基金会的注册商标。 Intel、Celeron、EtherExpress、i386、i486、Itanium、Pentium 和 Xeon 是 Intel Corporation 或其子公司在美国及其他国家的商标或注册商标。 SPARC、SPARC64、SPARCengine 和 UltraSPARC 是 SPARC 国际公司在美国及其他国家的商标。SPARC 国际公司拥有所有 SPARC 商标，并根据许可协议允许其成员适当使用这些商标。 许多制造商和销售商用于区分其产品的标识被声明为商标。本文档中出现这些标识时，如果 FreeBSD 项目已知该商标声明，这些标识后面会加上“™”或“®”符号。 摘要 { 摘要} 本文列出 FreeBSD 8.1 RELEASE 的勘误项，包含发行后或在发行周期后期发现的、否则无法纳入发行版文档的重要信息。这些信息包括安全公告，以及可能影响软件或文档运行或可用性的相关消息。在安装本版本 FreeBSD 之前，应始终查阅本文档的最新版本。 FreeBSD 8.1 RELEASE 的勘误文档将维护至 FreeBSD 8.2 RELEASE 发布。 1 引言\nFreeBSD 8.1-RELEASE 勘误 {#freebsd-8-1-release-勘误}\n摘要 {#摘要}\n1 引言 {#_1-引言}\n2 安全公告 {#_2-安全公告}\n3 待解决问题 {#_3-待解决问题}\n4 最新消息和修正 {#_4-最新消息和修正}\nFreeBSD 发行说明\n编辑日志\n目录\nFreeBSD 15.2-RELEASE 发行说明\nFreeBSD 15.2-RELEASE 发行公告\nFreeBSD 15.2-RELEASE 升级说明\nFreeBSD 15.2-RELEASE 硬件兼容列表\nFreeBSD 15.2-RELEASE 自述文件\nFreeBSD 15.2-RELEASE 勘误\nFreeBSD 15.2-RELEASE 签名校验文件\nFreeBSD 15.2-RELEASE 发布计划\nFreeBSD 15.2-RELEASE EC2 修补版 AMI\nFreeBSD 15.2-RELEASE EC2 AMI\nFreeBSD 15.1-RELEASE 发行说明\nFreeBSD 15.1-RELEASE 发行公告\nFreeBSD 15.1-RELEASE 升级说明\nFreeBSD 15.1-RELEASE 硬件兼容列表\nFreeBSD 15.1-RELEASE 自述文件\nFreeBSD 15.1-RELEASE 勘误\nFreeBSD 15.1-RELEASE 签名校验文件"
+++
# FreeBSD 8.1-RELEASE 勘误 {#freebsd-8-1-release-勘误}

**FreeBSD 项目**

版权 © 2010 FreeBSD 文档项目

```ini,label=ini
$FreeBSD: stable/8/release/doc/en_US.ISO8859-1/errata/article.sgml 210450 2010-07-24 18:05:10Z hrs $
```

FreeBSD 是 FreeBSD 基金会的注册商标。

Intel、Celeron、EtherExpress、i386、i486、Itanium、Pentium 和 Xeon 是 Intel Corporation 或其子公司在美国及其他国家的商标或注册商标。

SPARC、SPARC64、SPARCengine 和 UltraSPARC 是 SPARC 国际公司在美国及其他国家的商标。SPARC 国际公司拥有所有 SPARC 商标，并根据许可协议允许其成员适当使用这些商标。

许多制造商和销售商用于区分其产品的标识被声明为商标。本文档中出现这些标识时，如果 FreeBSD 项目已知该商标声明，这些标识后面会加上“™”或“®”符号。

## 摘要 {#摘要}

本文列出 FreeBSD 8.1-RELEASE 的勘误项，包含发行后或在发行周期后期发现的、否则无法纳入发行版文档的重要信息。这些信息包括安全公告，以及可能影响软件或文档运行或可用性的相关消息。在安装本版本 FreeBSD 之前，应始终查阅本文档的最新版本。

FreeBSD 8.1-RELEASE 的勘误文档将维护至 FreeBSD 8.2-RELEASE 发布。

## 1 引言 {#_1-引言}

本勘误文档包含关于 FreeBSD 8.1-RELEASE 的“最新消息”。在安装本版本之前，务必查阅本文档，以了解发布后可能已经发现并修复的问题。

随发行版实际分发的任何勘误文档副本（例如 CDROM 发行版上的副本）按定义均已过时，但其他副本在互联网上保持更新，应作为本发行版的“当前勘误”查阅。这些其他勘误副本位于 <http://www.FreeBSD.org/releases/>，以及任何保持该位置最新镜像的站点。

FreeBSD 8-STABLE 的源代码和二进制快照也包含本文档的最新副本（截至快照生成时）。

所有 FreeBSD CERT 安全公告的列表，请参阅 <http://www.FreeBSD.org/security/> 或 <ftp://ftp.FreeBSD.org/pub/FreeBSD/CERT/>。

## 2 安全公告 {#_2-安全公告}

无公告。

## 3 待解决问题 {#_3-待解决问题}

无待解决问题。

## 4 最新消息和修正 {#_4-最新消息和修正}

在启用 QUOTA 的 UFS 中，由于锁顺序反转，可能发生死锁。此问题已在 [r209367 (HEAD)](http://svn.freebsd.org/changeset/base/209367) 中修复。计划发布 8.1-RELEASE 的勘误通知。

[ata(4)](https://man.freebsd.org/cgi/man.cgi?query=ata&sektion=4&format=html) 中的传统设备检测在某些情况下可能失败。具体而言，Marvell 88SX6141 控制器可能导致附加失败或 panic。此问题已在 [r210168 (HEAD)](http://svn.freebsd.org/changeset/base/210168) 中修复。计划发布 8.1-RELEASE 的勘误通知。

---

此文件及其他版本相关文档可从 [ftp://ftp.FreeBSD.org/](ftp://ftp.FreeBSD.org/) 下载。

关于 FreeBSD 的问题，请在联系 <questions@FreeBSD.org> 之前阅读[文档](http://www.FreeBSD.org/docs.html)。

关于此文档的问题，请发送电子邮件至 <doc@FreeBSD.org>。
