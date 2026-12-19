+++
title = "FreeBSD 15.2-RELEASE 勘误"
template = "page.html"
weight = 9
date = 2026-12-17T11:16:43+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/FreeBSD-relnotes-CN/edit/main/15.2R/errata.md"
nav_key = "relnotes/15.2R/errata"
edit_path = "15.2R/errata.md"
updated = "2026-12-17T11:16:43+08:00"
prev = { title = "FreeBSD 15.2-RELEASE 自述文件", path = "@/relnotes/15.2R/_index.md" }
next = { title = "FreeBSD 15.2-RELEASE 签名校验文件", path = "@/relnotes/15.2R/signatures.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 257]
critical_text = "FreeBSD 15.2-RELEASE 勘误\nFreeBSD 15.2 RELEASE 勘误 { freebsd 15 2 release 勘误} 摘要 { 摘要} 本文档列出 FreeBSD 15.2 RELEASE 的勘误条目，其中包含在发行之后或在发行周期末期才发现的、无法以其他方式纳入发行文档的重要信息。这些信息包括安全公告，以及涉及软件或文档、可能影响其运行或可用性的消息。在安装此版本 FreeBSD 之前，应始终查阅本文档的最新版本。 FreeBSD 15.2 RELEASE 的勘误文档将一直维护到 FreeBSD 15.3 RELEASE 发布为止。 引言 { 引言} 本勘误文档包含有关 FreeBSD 15.2 RELEASE 的“最新消息”。在安装此版本之前，务必查阅本文档，以了解发行后发现的、可能已经发现并修复的问题。 随发行版实际分发的任何勘误文档副本（例如 CDROM 发行介质上的副本）按定义都会过时，但其他副本会在互联网上持续更新，应作为本发行版的“当前勘误”查阅。这些勘误副本位于 ，以及该位置的所有最新镜像站点。 FreeBSD 15 STABLE 的源码和二进制快照也包含本文档的最新副本（以快照生成时间为准）。 有关 FreeBSD CERT 安全公告的完整列表，请参阅 。 安全公告 { 安全公告} 公告 日期 主题 无公告。 勘误通知 { 勘误通知} 勘误 日期 主题 无勘误通知。 未决问题 {\nFreeBSD 15.2-RELEASE 勘误 {#freebsd-15-2-release-勘误}\n摘要 {#摘要}\n引言 {#引言}\n安全公告 {#安全公告}\n勘误通知 {#勘误通知}\n未决问题 {#未决问题}\n最新消息 {#最新消息}\nFreeBSD 发行说明\n编辑日志\n目录\nFreeBSD 15.2-RELEASE 发行说明\nFreeBSD 15.2-RELEASE 发行公告\nFreeBSD 15.2-RELEASE 升级说明\nFreeBSD 15.2-RELEASE 硬件兼容列表\nFreeBSD 15.2-RELEASE 自述文件\nFreeBSD 15.2-RELEASE 勘误\nFreeBSD 15.2-RELEASE 签名校验文件\nFreeBSD 15.2-RELEASE 发布计划\nFreeBSD 15.2-RELEASE EC2 修补版 AMI\nFreeBSD 15.2-RELEASE EC2 AMI\nFreeBSD 15.1-RELEASE 发行说明\nFreeBSD 15.1-RELEASE 发行公告\nFreeBSD 15.1-RELEASE 升级说明\nFreeBSD 15.1-RELEASE 硬件兼容列表\nFreeBSD 15.1-RELEASE 自述文件\nFreeBSD 15.1-RELEASE 勘误\nFreeBSD 15.1-RELEASE 签名校验文件"
+++
# FreeBSD 15.2-RELEASE 勘误 {#freebsd-15-2-release-勘误}

## 摘要 {#摘要}

本文档列出 FreeBSD 15.2-RELEASE 的勘误条目，其中包含在发行之后或在发行周期末期才发现的、无法以其他方式纳入发行文档的重要信息。这些信息包括安全公告，以及涉及软件或文档、可能影响其运行或可用性的消息。在安装此版本 FreeBSD 之前，应始终查阅本文档的最新版本。

FreeBSD 15.2-RELEASE 的勘误文档将一直维护到 FreeBSD 15.3-RELEASE 发布为止。

## 引言 {#引言}

本勘误文档包含有关 FreeBSD 15.2-RELEASE 的“最新消息”。在安装此版本之前，务必查阅本文档，以了解发行后发现的、可能已经发现并修复的问题。

随发行版实际分发的任何勘误文档副本（例如 CDROM 发行介质上的副本）按定义都会过时，但其他副本会在互联网上持续更新，应作为本发行版的“当前勘误”查阅。这些勘误副本位于 <https://www.FreeBSD.org/releases/>，以及该位置的所有最新镜像站点。

FreeBSD 15-STABLE 的源码和二进制快照也包含本文档的最新副本（以快照生成时间为准）。

有关 FreeBSD CERT 安全公告的完整列表，请参阅 <https://www.FreeBSD.org/security/>。

## 安全公告 {#安全公告}

| 公告 | 日期 | 主题 |
| :--: | :--: | :--: |
| 无公告。 | | |

## 勘误通知 {#勘误通知}

| 勘误 | 日期 | 主题 |
| :--: | :--: | :--: |
| 无勘误通知。 | | |

## 未决问题 {#未决问题}

1. 如果时钟不够准确，通过 **pkgbase（基本系统软件包）** 全新安装会失败。
**解决方法**：配置网络后，退出到 root shell 设置时间，或使用 `ntpd -gq` 从网络设置时间。
**状态**：未解决

## 最新消息 {#最新消息}

暂无最新消息。
