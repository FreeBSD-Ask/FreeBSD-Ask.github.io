+++
title = "第 25 章 Internet 超级服务器 inetd"
sort_by = "weight"
template = "section.html"
weight = 1
[extra]
edit_link = "https://github.com/FreeBSD-Ask/NetBSD-guide/edit/main/chap-inetd/README.md"
nav_key = "netbsd-guide/chap-inetd/README"
edit_path = "chap-inetd/README.md"
updated = "2026-12-17T07:09:23+08:00"
prev = { title = "24.8. 常用命令", path = "@/netbsd-guide/chap-net-practice/24.8.-some-useful-commands.md" }
next = { title = "25.1. 概述", path = "@/netbsd-guide/chap-inetd/25.1.-overview.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 257]
critical_text = "第 25 章 Internet 超级服务器 inetd\n第 25 章 Internet 超级服务器 inetd { 第 25 章 internet 超级服务器 inetd} “Internet 超级服务器”，即 inetd(8)，在所有 Unix（类）系统上都可用，提供许多基本网络服务。本章描述该守护进程与 目录中若干配置文件之间的关系。\n第 25 章 Internet 超级服务器 inetd {#第-25-章-internet-超级服务器-inetd}\nNetBSD 指南\n译者说明\n编辑日志\n目录\n本指南的目的\n第一部分：关于 NetBSD\n第 1 章 NetBSD 是什么？\n1.1. NetBSD 的历史\n1.2. NetBSD 的特性\n1.3. 支持的平台\n1.4. NetBSD 的目标用户\n1.5. NetBSD 的应用程序\n1.6. 如何获取 NetBSD\n第二部分：系统安装及相关问题\n第 2 章 安装 NetBSD：前期考虑与准备\n2.1. 前期考虑\n2.2. 安装准备\n2.3. 检查清单\n第 3 章 安装示例\n3.1. 简介"
+++
# 第 25 章 Internet 超级服务器 inetd {#第-25-章-internet-超级服务器-inetd}

“Internet 超级服务器”，即 [inetd(8)](https://man.netbsd.org/inetd.8)，在所有 Unix（类）系统上都可用，提供许多基本网络服务。本章描述该守护进程与 `/etc/` 目录中若干配置文件之间的关系。
