+++
title = "第 35 章 从源码更新现有系统"
sort_by = "weight"
template = "section.html"
weight = 1
[extra]
edit_link = "https://github.com/FreeBSD-Ask/NetBSD-guide/edit/main/chap-updating/README.md"
nav_key = "netbsd-guide/chap-updating/_index.md"
edit_path = "chap-updating/README.md"
updated = "2026-12-19T01:51:35+08:00"
prev = { title = "34.7. 如果出了问题", path = "@/netbsd-guide/chap-kernel/34.7.-if-something-went-wrong.md" }
next = { title = "35.1. 手动构建与更新步骤", path = "@/netbsd-guide/chap-updating/35.1.-manual-build-and-update-procedure.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 257]
+++
# 第 35 章 从源码更新现有系统 {#第-35-章-从源码更新现有系统}

把 NetBSD 系统升级到较新版本，常见做法是从源码重建系统并安装构建结果。这对 NetBSD 11.1 等稳定发行版以及 NetBSD-current 都适用。特别是，如果你在生产环境中运行稳定 NetBSD 发行版，建议定期执行此过程，以纳入自该分支发行以来应用的所有安全修复。

从源码重建 NetBSD 有多种方式，本章将引导你了解可用的各种选项。本章先展示手动过程，然后描述一些可简化该过程的自动化工具。

> **注意**
>
> *请记得查看 [src/UPDATING](https://cvsweb.NetBSD.org/bsdweb.cgi/src/UPDATING)，了解升级系统可能涉及的最近更改与特殊说明。*
