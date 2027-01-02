+++
title = "第 11 章 获取帮助"
sort_by = "weight"
template = "section.html"
weight = 0
[extra]
edit_link = "https://github.com/FreeBSD-Ask/NetBSD-pkgsrc/edit/main/di-11-zhang-huo-qu-bang-zhu/index.md"
nav_key = "netbsd-pkgsrc/di-11-zhang-huo-qu-bang-zhu/_index.md"
edit_path = "di-11-zhang-huo-qu-bang-zhu/index.md"
updated = "2026-12-17T04:46:31+08:00"
prev = { title = "第二部分：pkgsrc 开发者指南", path = "@/netbsd-pkgsrc/di-er-bu-fen-pkgsrc-kai-fa-zhe-zhi-nan.md" }
next = { title = "第 12 章 软件包的组成——文件、目录与内容", path = "@/netbsd-pkgsrc/di-12-zhang-ruan-jian-bao-de-zu-cheng-wen-jian-mu-lu-yu-nei-rong/_index.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 31, 257]
+++
# 第 11 章 获取帮助 {#第-11-章-获取帮助}

开发 pkgsrc 时，最权威的帮助来源是本文档，即《pkgsrc 指南》。如果在这里找不到所需内容，还有以下途径：

- pkgsrc 内置帮助，在引导 pkgsrc 之后即可使用。运行 `bmake help topic=…` 可以获取任何主题的帮助，例如变量名 `BUILD_DEFS`、make 目标 `do-build`、缺失的 C 或 C++ 函数 `strcasecmp`，或其他任何主题。

  可用的帮助主题列于[附录 E：帮助主题](@/netbsd-pkgsrc/fu-lu-e-bang-zhu-zhu-ti/_index.md)。

- 要查看单个变量的值，运行 `bmake show-var VARNAME=X`。
- 要查看最常用变量的值，运行 `bmake show-all`。这些变量按主题分组。要查看单个主题的变量，运行 `bmake show-all-topic`，例如 `bmake show-all-fetch`。
- tech-pkg 邮件列表：你可以[订阅](https://www.NetBSD.org/mailinglists/#tech-pkg)，然后[提出问题](mailto:tech-pkg@NetBSD.org)。
- #pkgsrc IRC 频道，可以通过[网页浏览器](https://web.libera.chat/)访问，也可以使用 [XChat](http://xchat.org/) 之类的专用聊天程序。任选一个用户名，加入 #pkgsrc 频道。
