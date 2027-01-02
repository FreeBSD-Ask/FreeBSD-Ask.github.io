+++
title = "第 25 章 Internet 超级服务器 inetd"
sort_by = "weight"
template = "section.html"
weight = 1
[extra]
edit_link = "https://github.com/FreeBSD-Ask/NetBSD-guide/edit/main/chap-inetd/README.md"
nav_key = "netbsd-guide/chap-inetd/_index.md"
edit_path = "chap-inetd/README.md"
updated = "2026-12-17T07:09:23+08:00"
prev = { title = "24.8. 常用命令", path = "@/netbsd-guide/chap-net-practice/24.8.-some-useful-commands.md" }
next = { title = "25.1. 概述", path = "@/netbsd-guide/chap-inetd/25.1.-overview.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 257]
+++
# 第 25 章 Internet 超级服务器 inetd {#第-25-章-internet-超级服务器-inetd}

“Internet 超级服务器”，即 [inetd(8)](https://man.netbsd.org/inetd.8)，在所有 Unix（类）系统上都可用，提供许多基本网络服务。本章描述该守护进程与 `/etc/` 目录中若干配置文件之间的关系。
