+++
title = "第 6 章 配置 pkgsrc"
sort_by = "weight"
template = "section.html"
weight = 0
[extra]
edit_link = "https://github.com/FreeBSD-Ask/NetBSD-pkgsrc/edit/main/di-6-zhang-pei-zhi-pkgsrc/index.md"
nav_key = "netbsd-pkgsrc/di-6-zhang-pei-zhi-pkgsrc/index"
edit_path = "di-6-zhang-pei-zhi-pkgsrc/index.md"
updated = "2026-12-17T12:23:13+08:00"
prev = { title = "5.2.从源码构建软件包", path = "@/netbsd-pkgsrc/di-5-zhang-shi-yong-pkgsrc/5.2.-cong-yuan-ma-gou-jian-ruan-jian-bao.md" }
next = { title = "6.1.常规配置", path = "@/netbsd-pkgsrc/di-6-zhang-pei-zhi-pkgsrc/6.1.-chang-gui-pei-zhi.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 257]
critical_text = "第 6 章 配置 pkgsrc\n第 6 章 配置 pkgsrc { 第 6 章 配置 pkgsrc} 整个 pkgsrc 系统通过一个文件配置，通常名为 mk.conf 。pkgsrc 在哪个目录查找该文件取决于安装方式。在 NetBSD 上，当使用基本系统中的 make(1) 时，该文件位于 /etc/ 目录。其他所有情况下，默认位置是 ，具体取决于你让 bootstrap 程序把二进制软件包安装到哪里。 该配置文件的格式与常见的 BSD 风格 Makefile 相同。整个 pkgsrc 的配置都靠在该文件中设置变量来完成。注意，你可以定义各种变量，并且不会有特殊的错误检查（例如拼写错误检查）。\n第 6 章 配置 pkgsrc {#第-6-章-配置-pkgsrc}\npkgsrc 指南\n编辑日志\n译者说明与术语表\n目录\n第 1 章 什么是 pkgsrc？\n1.1.简介\n1.2.概述\n1.3.术语\n1.4.排版约定\n第一部分：pkgsrc 用户指南\n第 2 章 获取帮助\n第 3 章 获取 pkgsrc 并保持更新\n3.1.首次获取 pkgsrc\n3.2.保持 pkgsrc 最新\n第 4 章 在 NetBSD 以外的系统上使用 pkgsrc\n4.1.二进制发行版\n4.2.引导 pkgsrc\n第 5 章 使用 pkgsrc\n5.1.使用二进制软件包\n5.2.从源码构建软件包"
+++
# 第 6 章 配置 pkgsrc {#第-6-章-配置-pkgsrc}

整个 pkgsrc 系统通过一个文件配置，通常名为 **mk.conf**。pkgsrc 在哪个目录查找该文件取决于安装方式。在 NetBSD 上，当使用基本系统中的 [make(1)](https://man.netbsd.org/make.1) 时，该文件位于 **/etc/** 目录。其他所有情况下，默认位置是 `${PREFIX}/etc/`，具体取决于你让 bootstrap 程序把二进制软件包安装到哪里。

该配置文件的格式与常见的 BSD 风格 **Makefile** 相同。整个 pkgsrc 的配置都靠在该文件中设置变量来完成。注意，你可以定义各种变量，并且不会有特殊的错误检查（例如拼写错误检查）。
