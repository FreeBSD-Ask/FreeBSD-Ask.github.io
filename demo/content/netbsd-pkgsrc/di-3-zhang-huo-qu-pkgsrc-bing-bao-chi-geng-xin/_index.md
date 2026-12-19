+++
title = "第 3 章 获取 pkgsrc 并保持更新"
sort_by = "weight"
template = "section.html"
weight = 0
[extra]
edit_link = "https://github.com/FreeBSD-Ask/NetBSD-pkgsrc/edit/main/di-3-zhang-huo-qu-pkgsrc-bing-bao-chi-geng-xin/index.md"
nav_key = "netbsd-pkgsrc/di-3-zhang-huo-qu-pkgsrc-bing-bao-chi-geng-xin/index"
edit_path = "di-3-zhang-huo-qu-pkgsrc-bing-bao-chi-geng-xin/index.md"
updated = "2026-12-17T11:01:24+08:00"
prev = { title = "第 2 章 获取帮助", path = "@/netbsd-pkgsrc/di-2-zhang-huo-qu-bang-zhu/_index.md" }
next = { title = "3.1.首次获取 pkgsrc", path = "@/netbsd-pkgsrc/di-3-zhang-huo-qu-pkgsrc-bing-bao-chi-geng-xin/3.1.-shou-ci-huo-qu-pkgsrc.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 257]
critical_text = "第 3 章 获取 pkgsrc 并保持更新\n第 3 章 获取 pkgsrc 并保持更新 { 第 3 章 获取 pkgsrc 并保持更新} 下载并解压文件之前，需要先决定解压到哪里。以 root 用户身份使用 pkgsrc 时，pkgsrc 通常安装在 /usr/pkgsrc 。不过，你可以把源代码和二进制软件包安装到文件系统中的任何位置，前提是路径名不含空白字符，也不含 shell 及其他程序会特殊解释的字符。稳妥的做法是只使用字母、数字、下划线和连字符。\n第 3 章 获取 pkgsrc 并保持更新 {#第-3-章-获取-pkgsrc-并保持更新}\npkgsrc 指南\n编辑日志\n译者说明与术语表\n目录\n第 1 章 什么是 pkgsrc？\n1.1.简介\n1.2.概述\n1.3.术语\n1.4.排版约定\n第一部分：pkgsrc 用户指南\n第 2 章 获取帮助\n第 3 章 获取 pkgsrc 并保持更新\n3.1.首次获取 pkgsrc\n3.2.保持 pkgsrc 最新\n第 4 章 在 NetBSD 以外的系统上使用 pkgsrc\n4.1.二进制发行版\n4.2.引导 pkgsrc\n第 5 章 使用 pkgsrc\n5.1.使用二进制软件包\n5.2.从源码构建软件包"
+++
# 第 3 章 获取 pkgsrc 并保持更新 {#第-3-章-获取-pkgsrc-并保持更新}

下载并解压文件之前，需要先决定解压到哪里。以 root 用户身份使用 pkgsrc 时，pkgsrc 通常安装在 **/usr/pkgsrc**。不过，你可以把源代码和二进制软件包安装到文件系统中的任何位置，前提是路径名不含空白字符，也不含 shell 及其他程序会特殊解释的字符。稳妥的做法是只使用字母、数字、下划线和连字符。
