+++
title = "第 27 章 回归测试"
sort_by = "weight"
template = "section.html"
weight = 0
[extra]
edit_link = "https://github.com/FreeBSD-Ask/NetBSD-pkgsrc/edit/main/di-27-zhang-hui-gui-ce-shi/index.md"
nav_key = "netbsd-pkgsrc/di-27-zhang-hui-gui-ce-shi/_index.md"
edit_path = "di-27-zhang-hui-gui-ce-shi/index.md"
updated = "2026-12-17T11:01:24+08:00"
prev = { title = "26.6.文件的加载顺序", path = "@/netbsd-pkgsrc/di-26-zhang-pkgsrc-ji-chu-she-shi-de-she-ji/26.6.-wen-jian-de-jia-zai-shun-xu.md" }
next = { title = "27.1.运行回归测试", path = "@/netbsd-pkgsrc/di-27-zhang-hui-gui-ce-shi/27.1.-yun-xing-hui-gui-ce-shi.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 257]
+++
# 第 27 章 回归测试 {#第-27-章-回归测试}

pkgsrc 基础设施包含庞大的代码库，其中许多地方都对文件的每个细节考虑得很仔细，因此一旦在这些部分附近做任何改动，pkgsrc 就很可能会失败。为了防止大多数改动破坏现有功能，pkgsrc 基础设施的每个重要部分都应配备一套回归测试。本章介绍 pkgsrc 中回归测试的工作方式，以及如何添加新测试。
