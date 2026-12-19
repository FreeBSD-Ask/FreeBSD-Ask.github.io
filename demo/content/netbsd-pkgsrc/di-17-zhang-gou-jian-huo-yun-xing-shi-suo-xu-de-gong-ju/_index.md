+++
title = "第 17 章 构建或运行时所需的工具"
sort_by = "weight"
template = "section.html"
weight = 0
[extra]
edit_link = "https://github.com/FreeBSD-Ask/NetBSD-pkgsrc/edit/main/di-17-zhang-gou-jian-huo-yun-xing-shi-suo-xu-de-gong-ju/index.md"
nav_key = "netbsd-pkgsrc/di-17-zhang-gou-jian-huo-yun-xing-shi-suo-xu-de-gong-ju/index"
edit_path = "di-17-zhang-gou-jian-huo-yun-xing-shi-suo-xu-de-gong-ju/index.md"
updated = "2026-12-17T11:01:24+08:00"
prev = { title = "16.4.确定依赖项的选项", path = "@/netbsd-pkgsrc/di-16-zhang-xuan-xiang-chu-li/16.4.-que-ding-yi-lai-xiang-de-xuan-xiang.md" }
next = { title = "17.1.pkgsrc 构建使用的工具", path = "@/netbsd-pkgsrc/di-17-zhang-gou-jian-huo-yun-xing-shi-suo-xu-de-gong-ju/17.1.-pkgsrc-gou-jian-shi-yong-de-gong-ju.md" }
font_preload = [5, 6, 9, 13, 27, 28, 29, 30, 257]
critical_text = "第 17 章 构建或运行时所需的工具\n第 17 章 构建或运行时所需的工具 { 第 17 章 构建或运行时所需的工具} pkgsrc 内部与各个软件包都用 定义来指明构建软件包（如 ）或已安装软件包后续运行时（如 ）需要哪些命令。如果原生系统提供了足够的工具，许多情况下就不会使用 pkgsrc 软件包。 构建软件包时，替代工具会以符号链接或 wrapper 脚本的形式放在可执行文件搜索路径靠前的某个目录中。与 buildlink 系统一样，这有助于获得一致的构建。 构建某个特定软件包时可能需要某个工具。例如可能需要 perl、GNU make（gmake）或 yacc。 还有一种情况：原生系统提供的工具在配合 pkgsrc 构建软件包时效率不高，因而需要某个工具。例如，软件包可能需要 GNU awk、bison（而不是 yacc）或更好的 sed。 可以运行 列出某个软件包使用的工具。\n第 17 章 构建或运行时所需的工具 {#第-17-章-构建或运行时所需的工具}\npkgsrc 指南\n编辑日志\n译者说明与术语表\n目录\n第 1 章 什么是 pkgsrc？\n1.1.简介\n1.2.概述\n1.3.术语\n1.4.排版约定\n第一部分：pkgsrc 用户指南\n第 2 章 获取帮助\n第 3 章 获取 pkgsrc 并保持更新\n3.1.首次获取 pkgsrc\n3.2.保持 pkgsrc 最新\n第 4 章 在 NetBSD 以外的系统上使用 pkgsrc\n4.1.二进制发行版\n4.2.引导 pkgsrc\n第 5 章 使用 pkgsrc\n5.1.使用二进制软件包\n5.2.从源码构建软件包"
+++
# 第 17 章 构建或运行时所需的工具 {#第-17-章-构建或运行时所需的工具}

pkgsrc 内部与各个软件包都用 `USE_TOOLS` 定义来指明构建软件包（如 `TOOL_DEPENDS`）或已安装软件包后续运行时（如 `DEPENDS`）需要哪些命令。如果原生系统提供了足够的工具，许多情况下就不会使用 pkgsrc 软件包。

构建软件包时，替代工具会以符号链接或 wrapper 脚本的形式放在可执行文件搜索路径靠前的某个目录中。与 buildlink 系统一样，这有助于获得一致的构建。

构建某个特定软件包时可能需要某个工具。例如可能需要 perl、GNU make（gmake）或 yacc。

还有一种情况：原生系统提供的工具在配合 pkgsrc 构建软件包时效率不高，因而需要某个工具。例如，软件包可能需要 GNU awk、bison（而不是 yacc）或更好的 sed。

可以运行 `make show-tools` 列出某个软件包使用的工具。
