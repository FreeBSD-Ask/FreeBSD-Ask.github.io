+++
title = "第 19 章 PLIST 相关问题"
sort_by = "weight"
template = "section.html"
weight = 0
[extra]
edit_link = "https://github.com/FreeBSD-Ask/NetBSD-pkgsrc/edit/main/di-19-zhang-plist-xiang-guan-wen-ti/index.md"
nav_key = "netbsd-pkgsrc/di-19-zhang-plist-xiang-guan-wen-ti/index"
edit_path = "di-19-zhang-plist-xiang-guan-wen-ti/index.md"
updated = "2026-12-16T12:24:06+08:00"
prev = { title = "18.3.编写 builtin.mk 文件", path = "@/netbsd-pkgsrc/di-18-zhang-buildlink-fang-fa/18.3.-bian-xie-builtin-mk-wen-jian.md" }
next = { title = "19.1.RCS ID", path = "@/netbsd-pkgsrc/di-19-zhang-plist-xiang-guan-wen-ti/19.1.-rcs-id.md" }
font_preload = [5, 6, 9, 13, 27, 28, 29, 30, 257]
critical_text = "第 19 章 PLIST 相关问题\n第 19 章 PLIST 相关问题 { 第 19 章 plist 相关问题} PLIST 文件包含软件包的“打包清单”，即属于该软件包的文件列表（相对于安装时的 目录），外加一些附加语句——完整列表见 pkg create(1) 手册页。本章讨论处理 PLIST 文件（或多个文件，见下文！）时需要注意的一些问题。\n第 19 章 PLIST 相关问题 {#第-19-章-plist-相关问题}\npkgsrc 指南\n编辑日志\n译者说明与术语表\n目录\n第 1 章 什么是 pkgsrc？\n1.1.简介\n1.2.概述\n1.3.术语\n1.4.排版约定\n第一部分：pkgsrc 用户指南\n第 2 章 获取帮助\n第 3 章 获取 pkgsrc 并保持更新\n3.1.首次获取 pkgsrc\n3.2.保持 pkgsrc 最新\n第 4 章 在 NetBSD 以外的系统上使用 pkgsrc\n4.1.二进制发行版\n4.2.引导 pkgsrc\n第 5 章 使用 pkgsrc\n5.1.使用二进制软件包\n5.2.从源码构建软件包"
+++
# 第 19 章 PLIST 相关问题 {#第-19-章-plist-相关问题}

**PLIST** 文件包含软件包的“打包清单”，即属于该软件包的文件列表（相对于安装时的 `${PREFIX}` 目录），外加一些附加语句——完整列表见 [pkg_create(1)](https://man.netbsd.org/pkg_create.1) 手册页。本章讨论处理 **PLIST** 文件（或多个文件，见下文！）时需要注意的一些问题。
