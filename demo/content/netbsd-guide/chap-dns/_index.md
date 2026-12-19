+++
title = "第 26 章 域名系统"
sort_by = "weight"
template = "section.html"
weight = 1
[extra]
edit_link = "https://github.com/FreeBSD-Ask/NetBSD-guide/edit/main/chap-dns/README.md"
nav_key = "netbsd-guide/chap-dns/README"
edit_path = "chap-dns/README.md"
updated = "2026-12-19T01:51:35+08:00"
prev = { title = "25.10. 其他资源", path = "@/netbsd-guide/chap-inetd/25.10.-other-resources.md" }
next = { title = "26.1. DNS 背景与概念", path = "@/netbsd-guide/chap-dns/26.1.-dns-background-and-concepts.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 257]
critical_text = "第 26 章 域名系统\n第 26 章 域名系统 { 第 26 章 域名系统} 前面几章已经讨论过域名系统的使用，但没有详细说明如何设置提供该服务的服务器。本章描述在 NetBSD 系统上设置一个简单的小型域，域中有一台域名系统（DNS）名称服务器。本章还简要解释并概述 DNS；更多信息可以从 DNS Resources Directory (DNSRD) 获取。\n第 26 章 域名系统 {#第-26-章-域名系统}\nNetBSD 指南\n译者说明\n编辑日志\n目录\n本指南的目的\n第一部分：关于 NetBSD\n第 1 章 NetBSD 是什么？\n1.1. NetBSD 的历史\n1.2. NetBSD 的特性\n1.3. 支持的平台\n1.4. NetBSD 的目标用户\n1.5. NetBSD 的应用程序\n1.6. 如何获取 NetBSD\n第二部分：系统安装及相关问题\n第 2 章 安装 NetBSD：前期考虑与准备\n2.1. 前期考虑\n2.2. 安装准备\n2.3. 检查清单\n第 3 章 安装示例\n3.1. 简介"
+++
# 第 26 章 域名系统 {#第-26-章-域名系统}

前面几章已经讨论过域名系统的使用，但没有详细说明如何设置提供该服务的服务器。本章描述在 NetBSD 系统上设置一个简单的小型域，域中有一台域名系统（DNS）名称服务器。本章还简要解释并概述 DNS；更多信息可以从 [DNS Resources Directory (DNSRD)](http://www.dns.net/dnsrd/) 获取。
