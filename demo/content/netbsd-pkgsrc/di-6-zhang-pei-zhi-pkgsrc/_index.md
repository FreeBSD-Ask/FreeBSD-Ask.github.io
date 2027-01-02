+++
title = "第 6 章 配置 pkgsrc"
sort_by = "weight"
template = "section.html"
weight = 0
[extra]
edit_link = "https://github.com/FreeBSD-Ask/NetBSD-pkgsrc/edit/main/di-6-zhang-pei-zhi-pkgsrc/index.md"
nav_key = "netbsd-pkgsrc/di-6-zhang-pei-zhi-pkgsrc/_index.md"
edit_path = "di-6-zhang-pei-zhi-pkgsrc/index.md"
updated = "2026-12-17T12:23:13+08:00"
prev = { title = "5.2.从源码构建软件包", path = "@/netbsd-pkgsrc/di-5-zhang-shi-yong-pkgsrc/5.2.-cong-yuan-ma-gou-jian-ruan-jian-bao.md" }
next = { title = "6.1.常规配置", path = "@/netbsd-pkgsrc/di-6-zhang-pei-zhi-pkgsrc/6.1.-chang-gui-pei-zhi.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 257]
+++
# 第 6 章 配置 pkgsrc {#第-6-章-配置-pkgsrc}

整个 pkgsrc 系统通过一个文件配置，通常名为 **mk.conf**。pkgsrc 在哪个目录查找该文件取决于安装方式。在 NetBSD 上，当使用基本系统中的 [make(1)](https://man.netbsd.org/make.1) 时，该文件位于 **/etc/** 目录。其他所有情况下，默认位置是 `${PREFIX}/etc/`，具体取决于你让 bootstrap 程序把二进制软件包安装到哪里。

该配置文件的格式与常见的 BSD 风格 **Makefile** 相同。整个 pkgsrc 的配置都靠在该文件中设置变量来完成。注意，你可以定义各种变量，并且不会有特殊的错误检查（例如拼写错误检查）。
