+++
title = "第 3 章 获取 pkgsrc 并保持更新"
sort_by = "weight"
template = "section.html"
weight = 0
[extra]
edit_link = "https://github.com/FreeBSD-Ask/NetBSD-pkgsrc/edit/main/di-3-zhang-huo-qu-pkgsrc-bing-bao-chi-geng-xin/index.md"
nav_key = "netbsd-pkgsrc/di-3-zhang-huo-qu-pkgsrc-bing-bao-chi-geng-xin/_index.md"
edit_path = "di-3-zhang-huo-qu-pkgsrc-bing-bao-chi-geng-xin/index.md"
updated = "2026-12-17T11:01:24+08:00"
prev = { title = "第 2 章 获取帮助", path = "@/netbsd-pkgsrc/di-2-zhang-huo-qu-bang-zhu/_index.md" }
next = { title = "3.1.首次获取 pkgsrc", path = "@/netbsd-pkgsrc/di-3-zhang-huo-qu-pkgsrc-bing-bao-chi-geng-xin/3.1.-shou-ci-huo-qu-pkgsrc.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 257]
+++
# 第 3 章 获取 pkgsrc 并保持更新 {#第-3-章-获取-pkgsrc-并保持更新}

下载并解压文件之前，需要先决定解压到哪里。以 root 用户身份使用 pkgsrc 时，pkgsrc 通常安装在 **/usr/pkgsrc**。不过，你可以把源代码和二进制软件包安装到文件系统中的任何位置，前提是路径名不含空白字符，也不含 shell 及其他程序会特殊解释的字符。稳妥的做法是只使用字母、数字、下划线和连字符。
