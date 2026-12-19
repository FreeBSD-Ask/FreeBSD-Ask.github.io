+++
title = "FreeBSD 13.4-RELEASE 勘误"
template = "page.html"
weight = 95
date = 2026-12-16T21:23:31+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/FreeBSD-relnotes-CN/edit/main/13.4R/errata.md"
nav_key = "relnotes/13.4R/errata"
edit_path = "13.4R/errata.md"
updated = "2026-12-16T21:23:31+08:00"
prev = { title = "FreeBSD 13.4-RELEASE 自述文件", path = "@/relnotes/13.4R/_index.md" }
next = { title = "FreeBSD 13.4-RELEASE 签名校验文件", path = "@/relnotes/13.4R/signatures.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 257]
critical_text = "FreeBSD 13.4-RELEASE 勘误\nFreeBSD 13.4 RELEASE 勘误 { freebsd 13 4 release 勘误} 摘要 { 摘要} 本文列出 FreeBSD 13.4 RELEASE 的勘误项，包含发行后或在发行周期后期才发现、因而无法纳入发行文档的重要信息。这些信息包括安全公告，以及与软件或文档相关、可能影响其运行或可用性的消息。在安装本版本 FreeBSD 之前，应始终查阅本文档的最新版本。 FreeBSD 13.4 RELEASE 的勘误文档将维护至 FreeBSD 13.5 RELEASE 发布为止。 引言 { 引言} 本勘误文档包含关于 FreeBSD 13.4 RELEASE 的“最新消息”。在安装本版本之前，务必查阅本文档，以了解发行后的任何发现，或可能已经发现并修复的问题。 随发行版实际分发的任何勘误文档副本（例如 CDROM 发行版上的副本）按定义都会过时，但其他副本会在互联网上保持更新，应作为本发行版的“当前勘误”查阅。这些其他勘误副本位于 ，以及任何保持该位置最新镜像的站点。 FreeBSD 13 STABLE 的源代码和二进制快照也包含本文档的最新副本（截至快照生成时）。 如需查看所有 FreeBSD CERT 安全公告的列表，请参阅 。 安全公告 { 安全公告} 公告 日期 主题 FreeBSD SA 24:15.bhyve 2024 年 9 月 19 日 bhyve\nFreeBSD 13.4-RELEASE 勘误 {#freebsd-13-4-release-勘误}\n摘要 {#摘要}\n引言 {#引言}\n安全公告 {#安全公告}\n勘误通知 {#勘误通知}\n未解决问题 {#未解决问题}\n最新消息 {#最新消息}\nFreeBSD 发行说明\n编辑日志\n目录\nFreeBSD 15.2-RELEASE 发行说明\nFreeBSD 15.2-RELEASE 发行公告\nFreeBSD 15.2-RELEASE 升级说明\nFreeBSD 15.2-RELEASE 硬件兼容列表\nFreeBSD 15.2-RELEASE 自述文件\nFreeBSD 15.2-RELEASE 勘误\nFreeBSD 15.2-RELEASE 签名校验文件\nFreeBSD 15.2-RELEASE 发布计划\nFreeBSD 15.2-RELEASE EC2 修补版 AMI\nFreeBSD 15.2-RELEASE EC2 AMI\nFreeBSD 15.1-RELEASE 发行说明\nFreeBSD 15.1-RELEASE 发行公告\nFreeBSD 15.1-RELEASE 升级说明\nFreeBSD 15.1-RELEASE 硬件兼容列表\nFreeBSD 15.1-RELEASE 自述文件\nFreeBSD 15.1-RELEASE 勘误\nFreeBSD 15.1-RELEASE 签名校验文件"
+++
# FreeBSD 13.4-RELEASE 勘误 {#freebsd-13-4-release-勘误}

## 摘要 {#摘要}

本文列出 FreeBSD 13.4-RELEASE 的勘误项，包含发行后或在发行周期后期才发现、因而无法纳入发行文档的重要信息。这些信息包括安全公告，以及与软件或文档相关、可能影响其运行或可用性的消息。在安装本版本 FreeBSD 之前，应始终查阅本文档的最新版本。

FreeBSD 13.4-RELEASE 的勘误文档将维护至 FreeBSD 13.5-RELEASE 发布为止。

## 引言 {#引言}

本勘误文档包含关于 FreeBSD 13.4-RELEASE 的“最新消息”。在安装本版本之前，务必查阅本文档，以了解发行后的任何发现，或可能已经发现并修复的问题。

随发行版实际分发的任何勘误文档副本（例如 CDROM 发行版上的副本）按定义都会过时，但其他副本会在互联网上保持更新，应作为本发行版的“当前勘误”查阅。这些其他勘误副本位于 <https://www.FreeBSD.org/releases/>，以及任何保持该位置最新镜像的站点。

FreeBSD 13-STABLE 的源代码和二进制快照也包含本文档的最新副本（截至快照生成时）。

如需查看所有 FreeBSD CERT 安全公告的列表，请参阅 <https://www.FreeBSD.org/security/>。

## 安全公告 {#安全公告}

| 公告 | 日期 | 主题 |
| :--- | :--- | :--- |
| [FreeBSD-SA-24:15.bhyve](https://www.FreeBSD.org/security/advisories/FreeBSD-SA-24:15.bhyve.asc) | 2024 年 9 月 19 日 | [bhyve(8)](https://man.freebsd.org/cgi/man.cgi?query=bhyve&sektion=8&format=html) 通过 XHCI 模拟进行越界读取 |
| [FreeBSD-SA-24:16.libnv](https://www.FreeBSD.org/security/advisories/FreeBSD-SA-24:16.libnv.asc) | 2024 年 9 月 19 日 | libnv 中的整数溢出 |
| [FreeBSD-SA-24:17.bhyve](https://www.FreeBSD.org/security/advisories/FreeBSD-SA-24:17.bhyve.asc) | 2024 年 10 月 29 日 | bhyve hypervisor 存在多个问题 |
| [FreeBSD-SA-24:18.ctl](https://www.FreeBSD.org/security/advisories/FreeBSD-SA-24:18.ctl.asc) | 2024 年 10 月 29 日 | [ctl(4)](https://man.freebsd.org/cgi/man.cgi?query=ctl&sektion=4&format=html) CAM 目标层的无界分配 |
| [FreeBSD-SA-24:19.fetch](https://www.FreeBSD.org/security/advisories/FreeBSD-SA-24:19.fetch.asc) | 2024 年 10 月 29 日 | [fetch(1)](https://man.freebsd.org/cgi/man.cgi?query=fetch&sektion=1&format=html) 的证书吊销列表选项失效 |
| [FreeBSD-SA-25:02.fs](https://www.FreeBSD.org/security/advisories/FreeBSD-SA-25:02.fs.asc) | 2025 年 1 月 29 日 | 通过 NFS 在某些文件系统中触发缓冲区溢出 |
| [FreeBSD-SA-25:03.etcupdate](https://www.FreeBSD.org/security/advisories/FreeBSD-SA-25:03.etcupdate.asc) | 2025 年 1 月 29 日 | 对系统文件的非特权访问 |
| [FreeBSD-SA-25:05.openssh](https://www.FreeBSD.org/security/advisories/FreeBSD-SA-25:05.openssh.asc) | 2025 年 2 月 21 日 | OpenSSH 存在多个漏洞 |

## 勘误通知 {#勘误通知}

| 勘误 | 日期 | 主题 |
| :--- | :--- | :--- |
| [FreeBSD-EN-25:02.audit](https://www.FreeBSD.org/security/advisories/FreeBSD-EN-25:02.audit.asc) | 2025 年 1 月 29 日 | DTrace 导致系统调用审计被禁用 |
| [FreeBSD-EN-25:03.tzdata](https://www.FreeBSD.org/security/advisories/FreeBSD-EN-25:03.tzdata.asc) | 2025 年 1 月 29 日 | 时区数据库信息更新 |
| [FreeBSD-EN-25:04.tzdata](https://www.FreeBSD.org/security/advisories/FreeBSD-EN-25:04.tzdata.asc) | 2025 年 4 月 10 日 | 时区数据库信息更新 |
| [FreeBSD-EN-25:05.expat](https://www.FreeBSD.org/security/advisories/FreeBSD-EN-25:05.expat.asc) | 2025 年 4 月 10 日 | 将 expat 更新至 2.7.1 |
| [FreeBSD-EN-25:06.daemon](https://www.FreeBSD.org/security/advisories/FreeBSD-EN-25:06.daemon.asc) | 2025 年 4 月 10 日 | [daemon(8)](https://man.freebsd.org/cgi/man.cgi?query=daemon&sektion=8&format=html) 丢失信号 |
| [FreeBSD-EN-25:08.caroot](https://www.FreeBSD.org/security/advisories/FreeBSD-EN-25:08.caroot.asc) | 2025 年 4 月 10 日 | 根证书包更新 |

## 未解决问题 {#未解决问题}

无未解决问题。

## 最新消息 {#最新消息}

无最新消息。
