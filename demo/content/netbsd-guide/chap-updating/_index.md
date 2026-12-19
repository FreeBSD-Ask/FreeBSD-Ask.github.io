+++
title = "第 35 章 从源码更新现有系统"
sort_by = "weight"
template = "section.html"
weight = 1
[extra]
edit_link = "https://github.com/FreeBSD-Ask/NetBSD-guide/edit/main/chap-updating/README.md"
nav_key = "netbsd-guide/chap-updating/README"
edit_path = "chap-updating/README.md"
updated = "2026-12-19T01:51:35+08:00"
prev = { title = "34.7. 如果出了问题", path = "@/netbsd-guide/chap-kernel/34.7.-if-something-went-wrong.md" }
next = { title = "35.1. 手动构建与更新步骤", path = "@/netbsd-guide/chap-updating/35.1.-manual-build-and-update-procedure.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 257]
critical_text = "第 35 章 从源码更新现有系统\n第 35 章 从源码更新现有系统 { 第 35 章 从源码更新现有系统} 把 NetBSD 系统升级到较新版本，常见做法是从源码重建系统并安装构建结果。这对 NetBSD 11.1 等稳定发行版以及 NetBSD current 都适用。特别是，如果你在生产环境中运行稳定 NetBSD 发行版，建议定期执行此过程，以纳入自该分支发行以来应用的所有安全修复。 从源码重建 NetBSD 有多种方式，本章将引导你了解可用的各种选项。本章先展示手动过程，然后描述一些可简化该过程的自动化工具。 注意 请记得查看 src/UPDATING，了解升级系统可能涉及的最近更改与特殊说明。\n第 35 章 从源码更新现有系统 {#第-35-章-从源码更新现有系统}\nNetBSD 指南\n译者说明\n编辑日志\n目录\n本指南的目的\n第一部分：关于 NetBSD\n第 1 章 NetBSD 是什么？\n1.1. NetBSD 的历史\n1.2. NetBSD 的特性\n1.3. 支持的平台\n1.4. NetBSD 的目标用户\n1.5. NetBSD 的应用程序\n1.6. 如何获取 NetBSD\n第二部分：系统安装及相关问题\n第 2 章 安装 NetBSD：前期考虑与准备\n2.1. 前期考虑\n2.2. 安装准备\n2.3. 检查清单\n第 3 章 安装示例\n3.1. 简介"
+++
# 第 35 章 从源码更新现有系统 {#第-35-章-从源码更新现有系统}

把 NetBSD 系统升级到较新版本，常见做法是从源码重建系统并安装构建结果。这对 NetBSD 11.1 等稳定发行版以及 NetBSD-current 都适用。特别是，如果你在生产环境中运行稳定 NetBSD 发行版，建议定期执行此过程，以纳入自该分支发行以来应用的所有安全修复。

从源码重建 NetBSD 有多种方式，本章将引导你了解可用的各种选项。本章先展示手动过程，然后描述一些可简化该过程的自动化工具。

> **注意**
>
> *请记得查看 [src/UPDATING](https://cvsweb.NetBSD.org/bsdweb.cgi/src/UPDATING)，了解升级系统可能涉及的最近更改与特殊说明。*
