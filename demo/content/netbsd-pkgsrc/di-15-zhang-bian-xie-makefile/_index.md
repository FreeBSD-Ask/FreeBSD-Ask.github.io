+++
title = "第 15 章 编写 Makefile"
sort_by = "weight"
template = "section.html"
weight = 0
[extra]
edit_link = "https://github.com/FreeBSD-Ask/NetBSD-pkgsrc/edit/main/di-15-zhang-bian-xie-makefile/index.md"
nav_key = "netbsd-pkgsrc/di-15-zhang-bian-xie-makefile/index"
edit_path = "di-15-zhang-bian-xie-makefile/index.md"
updated = "2026-12-17T11:01:24+08:00"
prev = { title = "14.2.示例", path = "@/netbsd-pkgsrc/di-14-zhang-cong-ling-chuang-jian-xin-de-pkgsrc-ruan-jian-bao/14.2.-shi-li.md" }
next = { title = "15.1.注意事项", path = "@/netbsd-pkgsrc/di-15-zhang-bian-xie-makefile/15.1.-zhu-yi-shi-xiang.md" }
font_preload = [5, 6, 9, 13, 16, 27, 28, 29, 30, 257]
critical_text = "第 15 章 编写 Makefile\n第 15 章 编写 Makefile { 第 15 章 编写 makefile} pkgsrc 由许多 Makefile 片段组成，每个片段构成 pkgsrc 系统的一个定义良好的部分。把 make(1) 系统当作编程语言，用它来构建 pkgsrc 这样的大型系统，需要一些纪律才能使代码保持正确且易懂。 Makefile 编程的基本要素是变量与 shell 命令。其中甚至可能有更复杂的命令，例如 awk(1) 程序。为确保每条 shell 命令按预期运行，必须在使用变量时正确引用所有变量。 本章介绍 Makefile 中相当常见的一些模式，以及随之而来的陷阱。\n第 15 章 编写 Makefile {#第-15-章-编写-makefile}\npkgsrc 指南\n编辑日志\n译者说明与术语表\n目录\n第 1 章 什么是 pkgsrc？\n1.1.简介\n1.2.概述\n1.3.术语\n1.4.排版约定\n第一部分：pkgsrc 用户指南\n第 2 章 获取帮助\n第 3 章 获取 pkgsrc 并保持更新\n3.1.首次获取 pkgsrc\n3.2.保持 pkgsrc 最新\n第 4 章 在 NetBSD 以外的系统上使用 pkgsrc\n4.1.二进制发行版\n4.2.引导 pkgsrc\n第 5 章 使用 pkgsrc\n5.1.使用二进制软件包\n5.2.从源码构建软件包"
+++
# 第 15 章 编写 Makefile {#第-15-章-编写-makefile}

pkgsrc 由许多 **Makefile** 片段组成，每个片段构成 pkgsrc 系统的一个定义良好的部分。把 [make(1)](https://man.netbsd.org/make.1) 系统当作编程语言，用它来构建 pkgsrc 这样的大型系统，需要一些纪律才能使代码保持正确且易懂。

**Makefile** 编程的基本要素是变量与 shell 命令。其中甚至可能有更复杂的命令，例如 [awk(1)](https://man.netbsd.org/awk.1) 程序。为确保每条 shell 命令按预期运行，必须在使用变量时正确引用所有变量。

本章介绍 **Makefile** 中相当常见的一些模式，以及随之而来的陷阱。
