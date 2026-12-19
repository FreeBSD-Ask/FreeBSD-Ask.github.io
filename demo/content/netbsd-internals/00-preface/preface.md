+++
title = "前言"
template = "page.html"
weight = 2
date = 2026-12-17T09:53:08+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/NetBSD-Internals/edit/main/00-preface/preface.md"
nav_key = "netbsd-internals/00-preface/preface"
edit_path = "00-preface/preface.md"
updated = "2026-12-17T09:53:08+08:00"
prev = { title = "NetBSD 内部机制", path = "@/netbsd-internals/_index.md" }
next = { title = "第 1 章 内存管理", path = "@/netbsd-internals/01-memory-management/_index.md" }
font_preload = [5, 6, 8, 9, 13, 27, 28, 29, 30, 257]
critical_text = "前言\n前言：本书的目的 { 前言 本书的目的} 本书介绍 NetBSD 操作系统的内部结构。其核心目标是为希望为 NetBSD 开发扩展或改进现有代码的贡献者提供扎实的文档。理想情况下，读者无须逆向分析系统代码就能理解某项功能如何工作。 完成本书仍需大量工作：有的章节尚未写完，有的甚至尚未开始。那些已经规划但尚待完成的部分已列入本书，并明确用 标为不完整。 本书目前由 NetBSD www 团队（www@NetBSD.org）维护。更正、建议与扩展请发送至该地址。\n前言：本书的目的 {#前言-本书的目的}\nNetBSD 内部机制\n前言\n第 1 章 内存管理\n1.1 UVM 虚拟内存管理器\n1.2 管理固定内存\n第 2 章 文件系统内部结构\n2.1 结构概览\n2.2 vnode 接口概述\n2.3 VFS 接口概述\n2.4 文件系统概览\n2.5 初始化与清理\n2.6 挂载与卸载\n2.7 文件系统统计\n2.8 vnode 管理\n2.9 根 vnode\n2.10 路径名解析过程\n2.11 文件管理\n2.12 符号链接管理\n2.13 目录管理\n2.14 特殊节点"
+++
# 前言：本书的目的 {#前言-本书的目的}

<a id="preface"></a>

本书介绍 NetBSD 操作系统的内部结构。其核心目标是为希望为 NetBSD 开发扩展或改进现有代码的贡献者提供扎实的文档。理想情况下，读者无须逆向分析系统代码就能理解某项功能如何工作。

完成本书仍需大量工作：有的章节尚未写完，有的甚至尚未开始。那些已经规划但尚待完成的部分已列入本书，并明确用 `XXX` 标为不完整。

本书目前由 NetBSD www 团队（[www@NetBSD.org](mailto:www@NetBSD.org)）维护。更正、建议与扩展请发送至该地址。
