+++
title = "第 26 章 pkgsrc 基础设施的设计"
sort_by = "weight"
template = "section.html"
weight = 0
[extra]
edit_link = "https://github.com/FreeBSD-Ask/NetBSD-pkgsrc/edit/main/di-26-zhang-pkgsrc-ji-chu-she-shi-de-she-ji/index.md"
nav_key = "netbsd-pkgsrc/di-26-zhang-pkgsrc-ji-chu-she-shi-de-she-ji/_index.md"
edit_path = "di-26-zhang-pkgsrc-ji-chu-she-shi-de-she-ji/index.md"
updated = "2026-12-17T11:01:24+08:00"
prev = { title = "第三部分：pkgsrc 基础设施内部机制", path = "@/netbsd-pkgsrc/di-san-bu-fen-pkgsrc-ji-chu-she-shi-nei-bu-ji-zhi.md" }
next = { title = "26.1.变量定义的含义", path = "@/netbsd-pkgsrc/di-26-zhang-pkgsrc-ji-chu-she-shi-de-she-ji/26.1.-bian-liang-ding-yi-de-han-yi.md" }
font_preload = [5, 6, 9, 13, 27, 28, 29, 30, 257]
+++
# 第 26 章 pkgsrc 基础设施的设计 {#第-26-章-pkgsrc-基础设施的设计}

pkgsrc 基础设施由许多小的 Makefile 片段组成。每个这样的片段都需要定义良好的接口。本章说明这样的接口应当是什么样子。
