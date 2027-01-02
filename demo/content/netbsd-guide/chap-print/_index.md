+++
title = "第 12 章 打印"
sort_by = "weight"
template = "section.html"
weight = 1
[extra]
edit_link = "https://github.com/FreeBSD-Ask/NetBSD-guide/edit/main/chap-print/README.md"
nav_key = "netbsd-guide/chap-print/_index.md"
edit_path = "chap-print/README.md"
updated = "2026-12-17T07:09:23+08:00"
prev = { title = "11.3. powerd 入门", path = "@/netbsd-guide/chap-power/11.3.-an-introduction-to-powerd.md" }
next = { title = "12.1. 启用打印守护进程", path = "@/netbsd-guide/chap-print/12.1.-enabling-the-printer-daemon.md" }
font_preload = [5, 6, 9, 13, 27, 28, 29, 30, 257]
+++
# 第 12 章 打印 {#第-12-章-打印}

本章介绍一个简单的打印配置：使用连接到第一个并行端口的 HP Deskjet 690C 打印机，以及 NetBSD 自带的 lpd 打印系统。首先配置系统打印文本文档，然后扩展配置，使用 Ghostscript 程序（`print/ghostscript`）打印 PostScript 文档。请注意，[软件包集合](https://www.NetBSD.org/docs/software/packages.html)中还有其他可选的打印系统，例如 LPRng（`print/LPRng`）与通用 Unix 打印系统（CUPS，`print/cups`），本章不涉及。
