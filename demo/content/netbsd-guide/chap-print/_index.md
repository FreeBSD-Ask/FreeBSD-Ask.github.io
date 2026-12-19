+++
title = "第 12 章 打印"
sort_by = "weight"
template = "section.html"
weight = 1
[extra]
edit_link = "https://github.com/FreeBSD-Ask/NetBSD-guide/edit/main/chap-print/README.md"
nav_key = "netbsd-guide/chap-print/README"
edit_path = "chap-print/README.md"
updated = "2026-12-17T07:09:23+08:00"
prev = { title = "11.3. powerd 入门", path = "@/netbsd-guide/chap-power/11.3.-an-introduction-to-powerd.md" }
next = { title = "12.1. 启用打印守护进程", path = "@/netbsd-guide/chap-print/12.1.-enabling-the-printer-daemon.md" }
font_preload = [5, 6, 9, 13, 27, 28, 29, 30, 257]
critical_text = "第 12 章 打印\n第 12 章 打印 { 第 12 章 打印} 本章介绍一个简单的打印配置：使用连接到第一个并行端口的 HP Deskjet 690C 打印机，以及 NetBSD 自带的 lpd 打印系统。首先配置系统打印文本文档，然后扩展配置，使用 Ghostscript 程序（ ）打印 PostScript 文档。请注意，软件包集合中还有其他可选的打印系统，例如 LPRng（ ）与通用 Unix 打印系统（CUPS， ），本章不涉及。\n第 12 章 打印 {#第-12-章-打印}\nNetBSD 指南\n译者说明\n编辑日志\n目录\n本指南的目的\n第一部分：关于 NetBSD\n第 1 章 NetBSD 是什么？\n1.1. NetBSD 的历史\n1.2. NetBSD 的特性\n1.3. 支持的平台\n1.4. NetBSD 的目标用户\n1.5. NetBSD 的应用程序\n1.6. 如何获取 NetBSD\n第二部分：系统安装及相关问题\n第 2 章 安装 NetBSD：前期考虑与准备\n2.1. 前期考虑\n2.2. 安装准备\n2.3. 检查清单\n第 3 章 安装示例\n3.1. 简介"
+++
# 第 12 章 打印 {#第-12-章-打印}

本章介绍一个简单的打印配置：使用连接到第一个并行端口的 HP Deskjet 690C 打印机，以及 NetBSD 自带的 lpd 打印系统。首先配置系统打印文本文档，然后扩展配置，使用 Ghostscript 程序（`print/ghostscript`）打印 PostScript 文档。请注意，[软件包集合](https://www.NetBSD.org/docs/software/packages.html)中还有其他可选的打印系统，例如 LPRng（`print/LPRng`）与通用 Unix 打印系统（CUPS，`print/cups`），本章不涉及。
