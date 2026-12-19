+++
title = "第 20 章 NetBSD Veriexec 子系统"
sort_by = "weight"
template = "section.html"
weight = 1
[extra]
edit_link = "https://github.com/FreeBSD-Ask/NetBSD-guide/edit/main/chap-veriexec/README.md"
nav_key = "netbsd-guide/chap-veriexec/README"
edit_path = "chap-veriexec/README.md"
updated = "2026-12-17T07:09:23+08:00"
prev = { title = "19.9. 内核调优", path = "@/netbsd-guide/chap-tuning/19.9.-kernel-tuning.md" }
next = { title = "20.1. 工作原理", path = "@/netbsd-guide/chap-veriexec/20.1.-how-it-works.md" }
font_preload = [5, 6, 9, 13, 27, 28, 29, 30, 257]
critical_text = "第 20 章 NetBSD Veriexec 子系统\n第 20 章 NetBSD Veriexec 子系统 { 第 20 章 netbsd veriexec 子系统} Veriexec 是 NetBSD 的文件完整性子系统。它基于内核，因此即使在 root 被攻陷的情况下也能提供一定保护。\n第 20 章 NetBSD Veriexec 子系统 {#第-20-章-netbsd-veriexec-子系统}\nNetBSD 指南\n译者说明\n编辑日志\n目录\n本指南的目的\n第一部分：关于 NetBSD\n第 1 章 NetBSD 是什么？\n1.1. NetBSD 的历史\n1.2. NetBSD 的特性\n1.3. 支持的平台\n1.4. NetBSD 的目标用户\n1.5. NetBSD 的应用程序\n1.6. 如何获取 NetBSD\n第二部分：系统安装及相关问题\n第 2 章 安装 NetBSD：前期考虑与准备\n2.1. 前期考虑\n2.2. 安装准备\n2.3. 检查清单\n第 3 章 安装示例\n3.1. 简介"
+++
# 第 20 章 NetBSD Veriexec 子系统 {#第-20-章-netbsd-veriexec-子系统}

Veriexec 是 NetBSD 的文件完整性子系统。它基于内核，因此即使在 root 被攻陷的情况下也能提供一定保护。
