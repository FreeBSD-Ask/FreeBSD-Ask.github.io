+++
title = "第 26 章 pkgsrc 基础设施的设计"
sort_by = "weight"
template = "section.html"
weight = 0
[extra]
edit_link = "https://github.com/FreeBSD-Ask/NetBSD-pkgsrc/edit/main/di-26-zhang-pkgsrc-ji-chu-she-shi-de-she-ji/index.md"
nav_key = "netbsd-pkgsrc/di-26-zhang-pkgsrc-ji-chu-she-shi-de-she-ji/index"
edit_path = "di-26-zhang-pkgsrc-ji-chu-she-shi-de-she-ji/index.md"
updated = "2026-12-17T11:01:24+08:00"
prev = { title = "第三部分：pkgsrc 基础设施内部机制", path = "@/netbsd-pkgsrc/di-san-bu-fen-pkgsrc-ji-chu-she-shi-nei-bu-ji-zhi.md" }
next = { title = "26.1.变量定义的含义", path = "@/netbsd-pkgsrc/di-26-zhang-pkgsrc-ji-chu-she-shi-de-she-ji/26.1.-bian-liang-ding-yi-de-han-yi.md" }
font_preload = [5, 6, 9, 13, 27, 28, 29, 30, 257]
critical_text = "第 26 章 pkgsrc 基础设施的设计\n第 26 章 pkgsrc 基础设施的设计 { 第 26 章 pkgsrc 基础设施的设计} pkgsrc 基础设施由许多小的 Makefile 片段组成。每个这样的片段都需要定义良好的接口。本章说明这样的接口应当是什么样子。\n第 26 章 pkgsrc 基础设施的设计 {#第-26-章-pkgsrc-基础设施的设计}\npkgsrc 指南\n编辑日志\n译者说明与术语表\n目录\n第 1 章 什么是 pkgsrc？\n1.1.简介\n1.2.概述\n1.3.术语\n1.4.排版约定\n第一部分：pkgsrc 用户指南\n第 2 章 获取帮助\n第 3 章 获取 pkgsrc 并保持更新\n3.1.首次获取 pkgsrc\n3.2.保持 pkgsrc 最新\n第 4 章 在 NetBSD 以外的系统上使用 pkgsrc\n4.1.二进制发行版\n4.2.引导 pkgsrc\n第 5 章 使用 pkgsrc\n5.1.使用二进制软件包\n5.2.从源码构建软件包"
+++
# 第 26 章 pkgsrc 基础设施的设计 {#第-26-章-pkgsrc-基础设施的设计}

pkgsrc 基础设施由许多小的 Makefile 片段组成。每个这样的片段都需要定义良好的接口。本章说明这样的接口应当是什么样子。
