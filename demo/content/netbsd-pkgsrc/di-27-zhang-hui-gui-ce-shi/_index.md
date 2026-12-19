+++
title = "第 27 章 回归测试"
sort_by = "weight"
template = "section.html"
weight = 0
[extra]
edit_link = "https://github.com/FreeBSD-Ask/NetBSD-pkgsrc/edit/main/di-27-zhang-hui-gui-ce-shi/index.md"
nav_key = "netbsd-pkgsrc/di-27-zhang-hui-gui-ce-shi/index"
edit_path = "di-27-zhang-hui-gui-ce-shi/index.md"
updated = "2026-12-17T11:01:24+08:00"
prev = { title = "26.6.文件的加载顺序", path = "@/netbsd-pkgsrc/di-26-zhang-pkgsrc-ji-chu-she-shi-de-she-ji/26.6.-wen-jian-de-jia-zai-shun-xu.md" }
next = { title = "27.1.运行回归测试", path = "@/netbsd-pkgsrc/di-27-zhang-hui-gui-ce-shi/27.1.-yun-xing-hui-gui-ce-shi.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 257]
critical_text = "第 27 章 回归测试\n第 27 章 回归测试 { 第 27 章 回归测试} pkgsrc 基础设施包含庞大的代码库，其中许多地方都对文件的每个细节考虑得很仔细，因此一旦在这些部分附近做任何改动，pkgsrc 就很可能会失败。为了防止大多数改动破坏现有功能，pkgsrc 基础设施的每个重要部分都应配备一套回归测试。本章介绍 pkgsrc 中回归测试的工作方式，以及如何添加新测试。\n第 27 章 回归测试 {#第-27-章-回归测试}\npkgsrc 指南\n编辑日志\n译者说明与术语表\n目录\n第 1 章 什么是 pkgsrc？\n1.1.简介\n1.2.概述\n1.3.术语\n1.4.排版约定\n第一部分：pkgsrc 用户指南\n第 2 章 获取帮助\n第 3 章 获取 pkgsrc 并保持更新\n3.1.首次获取 pkgsrc\n3.2.保持 pkgsrc 最新\n第 4 章 在 NetBSD 以外的系统上使用 pkgsrc\n4.1.二进制发行版\n4.2.引导 pkgsrc\n第 5 章 使用 pkgsrc\n5.1.使用二进制软件包\n5.2.从源码构建软件包"
+++
# 第 27 章 回归测试 {#第-27-章-回归测试}

pkgsrc 基础设施包含庞大的代码库，其中许多地方都对文件的每个细节考虑得很仔细，因此一旦在这些部分附近做任何改动，pkgsrc 就很可能会失败。为了防止大多数改动破坏现有功能，pkgsrc 基础设施的每个重要部分都应配备一套回归测试。本章介绍 pkgsrc 中回归测试的工作方式，以及如何添加新测试。
