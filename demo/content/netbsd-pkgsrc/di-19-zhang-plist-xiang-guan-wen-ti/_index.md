+++
title = "第 19 章 PLIST 相关问题"
sort_by = "weight"
template = "section.html"
weight = 0
[extra]
edit_link = "https://github.com/FreeBSD-Ask/NetBSD-pkgsrc/edit/main/di-19-zhang-plist-xiang-guan-wen-ti/index.md"
nav_key = "netbsd-pkgsrc/di-19-zhang-plist-xiang-guan-wen-ti/_index.md"
edit_path = "di-19-zhang-plist-xiang-guan-wen-ti/index.md"
updated = "2026-12-16T12:24:06+08:00"
prev = { title = "18.3.编写 builtin.mk 文件", path = "@/netbsd-pkgsrc/di-18-zhang-buildlink-fang-fa/18.3.-bian-xie-builtin-mk-wen-jian.md" }
next = { title = "19.1.RCS ID", path = "@/netbsd-pkgsrc/di-19-zhang-plist-xiang-guan-wen-ti/19.1.-rcs-id.md" }
font_preload = [5, 6, 9, 13, 27, 28, 29, 30, 257]
+++
# 第 19 章 PLIST 相关问题 {#第-19-章-plist-相关问题}

**PLIST** 文件包含软件包的“打包清单”，即属于该软件包的文件列表（相对于安装时的 `${PREFIX}` 目录），外加一些附加语句——完整列表见 [pkg_create(1)](https://man.netbsd.org/pkg_create.1) 手册页。本章讨论处理 **PLIST** 文件（或多个文件，见下文！）时需要注意的一些问题。
