+++
title = "附录 B 安全加固"
sort_by = "weight"
template = "section.html"
weight = 0
[extra]
edit_link = "https://github.com/FreeBSD-Ask/NetBSD-pkgsrc/edit/main/fu-lu-b-an-quan-jia-gu/index.md"
nav_key = "netbsd-pkgsrc/fu-lu-b-an-quan-jia-gu/index"
edit_path = "fu-lu-b-an-quan-jia-gu/index.md"
updated = "2026-12-16T12:24:06+08:00"
prev = { title = "A.2.构建、安装与打包的步骤", path = "@/netbsd-pkgsrc/fu-lu-a-yi-ge-jian-dan-de-shi-li-ruan-jian-bao-bison/a.2.-gou-jian-an-zhuang-yu-da-bao-de-bu-zhou.md" }
next = { title = "B.1.机制", path = "@/netbsd-pkgsrc/fu-lu-b-an-quan-jia-gu/b.1.-ji-zhi.md" }
font_preload = [5, 6, 8, 9, 13, 27, 28, 29, 30, 257]
critical_text = "附录 B 安全加固\n附录 B 安全加固 { 附录 b 安全加固} pkgsrc 中有多种机制可提高所生成系统的安全性。本页介绍这些机制，并提供检测与修复问题的提示。 这些机制可以在 mk.conf 中逐个启用，下面逐一介绍。 通常，某项特性刚启用时会导致某些程序无法构建或无法工作。这可能是程序中的潜在问题，也可能是其他原因。经过足够测试、确信用户遇到的问题会相当罕见之后，各项机制会默认启用。 对于每种机制，请参阅下文的“注意事项”部分，了解编译时和运行时可能出什么问题，以及如何发现和处理这些问题。\n附录 B 安全加固 {#附录-b-安全加固}\npkgsrc 指南\n编辑日志\n译者说明与术语表\n目录\n第 1 章 什么是 pkgsrc？\n1.1.简介\n1.2.概述\n1.3.术语\n1.4.排版约定\n第一部分：pkgsrc 用户指南\n第 2 章 获取帮助\n第 3 章 获取 pkgsrc 并保持更新\n3.1.首次获取 pkgsrc\n3.2.保持 pkgsrc 最新\n第 4 章 在 NetBSD 以外的系统上使用 pkgsrc\n4.1.二进制发行版\n4.2.引导 pkgsrc\n第 5 章 使用 pkgsrc\n5.1.使用二进制软件包\n5.2.从源码构建软件包"
+++
# 附录 B 安全加固 {#附录-b-安全加固}

pkgsrc 中有多种机制可提高所生成系统的安全性。本页介绍这些机制，并提供检测与修复问题的提示。

这些机制可以在 **mk.conf** 中逐个启用，下面逐一介绍。

通常，某项特性刚启用时会导致某些程序无法构建或无法工作。这可能是程序中的潜在问题，也可能是其他原因。经过足够测试、确信用户遇到的问题会相当罕见之后，各项机制会默认启用。

对于每种机制，请参阅下文的“注意事项”部分，了解编译时和运行时可能出什么问题，以及如何发现和处理这些问题。
