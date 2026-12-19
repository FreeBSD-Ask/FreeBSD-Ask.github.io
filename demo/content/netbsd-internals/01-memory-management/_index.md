+++
title = "第 1 章 内存管理"
sort_by = "weight"
template = "section.html"
weight = 0
[extra]
edit_link = "https://github.com/FreeBSD-Ask/NetBSD-Internals/edit/main/01-memory-management/README.md"
nav_key = "netbsd-internals/01-memory-management/README"
edit_path = "01-memory-management/README.md"
updated = "2026-12-16T12:30:01+08:00"
prev = { title = "前言", path = "@/netbsd-internals/00-preface/preface.md" }
next = { title = "1.1 UVM 虚拟内存管理器", path = "@/netbsd-internals/01-memory-management/1.1-uvm.md" }
font_preload = [5, 6, 8, 9, 13, 27, 28, 29, 30, 257]
critical_text = "第 1 章 内存管理\n第 1 章 内存管理 { 第 1 章 内存管理} XXX：本章极不完整。目前它只包含第 2 章 文件系统内部结构 的支撑性文档，别无其他。 译者注 ：源文以 标记本章“极不完整”。本章目前仅提供第 2 章所需的背景材料，其余内容上游尚未撰写。本书保留原标记以便与上游对照。 本章内容 { 本章内容} 1.1 UVM 虚拟内存管理器 1.2 管理固定内存\n第 1 章 内存管理 {#第-1-章-内存管理}\n本章内容 {#本章内容}\nNetBSD 内部机制\n前言\n第 1 章 内存管理\n1.1 UVM 虚拟内存管理器\n1.2 管理固定内存\n第 2 章 文件系统内部结构\n2.1 结构概览\n2.2 vnode 接口概述\n2.3 VFS 接口概述\n2.4 文件系统概览\n2.5 初始化与清理\n2.6 挂载与卸载\n2.7 文件系统统计\n2.8 vnode 管理\n2.9 根 vnode\n2.10 路径名解析过程\n2.11 文件管理\n2.12 符号链接管理\n2.13 目录管理\n2.14 特殊节点"
+++
# 第 1 章 内存管理 {#第-1-章-内存管理}

<a id="chap-memory"></a>

XXX：本章极不完整。目前它只包含第 2 章 [文件系统内部结构](@/netbsd-internals/02-file-system-internals/_index.md) 的支撑性文档，别无其他。

> **译者注**：源文以 `XXX` 标记本章“极不完整”。本章目前仅提供第 2 章所需的背景材料，其余内容上游尚未撰写。本书保留原标记以便与上游对照。

## 本章内容 {#本章内容}

- [1.1 UVM 虚拟内存管理器](@/netbsd-internals/01-memory-management/1.1-uvm.md)
- [1.2 管理固定内存](@/netbsd-internals/01-memory-management/1.2-wired-memory.md)
