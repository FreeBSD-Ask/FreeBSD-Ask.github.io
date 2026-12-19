+++
title = "第 2 章 文件系统内部结构"
sort_by = "weight"
template = "section.html"
weight = 0
[extra]
edit_link = "https://github.com/FreeBSD-Ask/NetBSD-Internals/edit/main/02-file-system-internals/README.md"
nav_key = "netbsd-internals/02-file-system-internals/README"
edit_path = "02-file-system-internals/README.md"
updated = "2026-12-16T12:30:01+08:00"
prev = { title = "1.2 管理固定内存", path = "@/netbsd-internals/01-memory-management/1.2-wired-memory.md" }
next = { title = "2.1 结构概览", path = "@/netbsd-internals/02-file-system-internals/2.1-structural-overview.md" }
font_preload = [5, 6, 7, 8, 9, 11, 13, 27, 28, 29, 30, 257]
critical_text = "第 2 章 文件系统内部结构\n第 2 章 文件系统内部结构 { 第 2 章 文件系统内部结构} 本章详细阐述在 NetBSD 下开发文件系统背后的概念。文中给出一些代码示例，统称 ，这是一个虚构的文件系统，代表“示例文件系统”（example file system）。 本章中，“文件”一词指文件系统中可能存在的 任意 类型的对象，包括目录、普通文件、符号链接、特殊设备和命名管道。若需特指存储数据的文件，则明确使用“普通文件”（regular file）一词。 理解存储子系统这样庞大而复杂的代码并非易事。本章先给出结构概览，说明具体文件系统与虚拟文件系统（VFS）代码如何交互；接着介绍 vnode 接口（面向文件的接口，见 2.2 节）与 VFS 接口（面向整个文件系统的接口，见 2.3 节），然后概述现有的文件系统。这几节应按顺序阅读：它们勾勒出整个存储子系统的轮廓，为阅读和理解现有代码打下基础。 本章后续各节深入讨论具体问题与构造。这些小节可按任意顺序阅读，彼此之间有大量交叉引用以便导航。后面的小节应视为参考手册，而不是入门材料。 本章最后有一节，基于可直接复制粘贴的代码示例，概括如何从零编写一个文件系统驱动。注意该节本身不含解释，只链接到描述各要点的相应小节。 本章内容 { 本章内容} 2.1 结构概览 2.2 vnode 接口概述 2.3 VFS 接口概述 2.4 文件系统概览 2.5 初始化与清理 2\n第 2 章 文件系统内部结构 {#第-2-章-文件系统内部结构}\n本章内容 {#本章内容}\nNetBSD 内部机制\n前言\n第 1 章 内存管理\n1.1 UVM 虚拟内存管理器\n1.2 管理固定内存\n第 2 章 文件系统内部结构\n2.1 结构概览\n2.2 vnode 接口概述\n2.3 VFS 接口概述\n2.4 文件系统概览\n2.5 初始化与清理\n2.6 挂载与卸载\n2.7 文件系统统计\n2.8 vnode 管理\n2.9 根 vnode\n2.10 路径名解析过程\n2.11 文件管理\n2.12 符号链接管理\n2.13 目录管理\n2.14 特殊节点"
+++
# 第 2 章 文件系统内部结构 {#第-2-章-文件系统内部结构}

<a id="chap-file-system"></a>

本章详细阐述在 NetBSD 下开发文件系统背后的概念。文中给出一些代码示例，统称 `egfs`，这是一个虚构的文件系统，代表“示例文件系统”（example file system）。

本章中，“文件”一词指文件系统中可能存在的*任意*类型的对象，包括目录、普通文件、符号链接、特殊设备和命名管道。若需特指存储数据的文件，则明确使用“普通文件”（regular file）一词。

理解存储子系统这样庞大而复杂的代码并非易事。本章先给出结构概览，说明具体文件系统与虚拟文件系统（VFS）代码如何交互；接着介绍 *vnode* 接口（面向文件的接口，见 [2.2 节](@/netbsd-internals/02-file-system-internals/2.2-vnode-interface.md)）与 *VFS* 接口（面向整个文件系统的接口，见 [2.3 节](@/netbsd-internals/02-file-system-internals/2.3-vfs-interface.md)），然后概述现有的文件系统。这几节应按顺序阅读：它们勾勒出整个存储子系统的轮廓，为阅读和理解现有代码打下基础。

本章后续各节深入讨论具体问题与构造。这些小节可按任意顺序阅读，彼此之间有大量交叉引用以便导航。后面的小节应视为参考手册，而不是入门材料。

本章最后有一节，基于可直接复制粘贴的代码示例，概括如何从零编写一个文件系统驱动。注意该节本身不含解释，只链接到描述各要点的相应小节。

## 本章内容 {#本章内容}

- [2.1 结构概览](@/netbsd-internals/02-file-system-internals/2.1-structural-overview.md)
- [2.2 vnode 接口概述](@/netbsd-internals/02-file-system-internals/2.2-vnode-interface.md)
- [2.3 VFS 接口概述](@/netbsd-internals/02-file-system-internals/2.3-vfs-interface.md)
- [2.4 文件系统概览](@/netbsd-internals/02-file-system-internals/2.4-file-systems-overview.md)
- [2.5 初始化与清理](@/netbsd-internals/02-file-system-internals/2.5-initialization-and-cleanup.md)
- [2.6 挂载与卸载](@/netbsd-internals/02-file-system-internals/2.6-mounting-and-unmounting.md)
- [2.7 文件系统统计](@/netbsd-internals/02-file-system-internals/2.7-file-system-statistics.md)
- [2.8 vnode 管理](@/netbsd-internals/02-file-system-internals/2.8-vnode-management.md)
- [2.9 根 vnode](@/netbsd-internals/02-file-system-internals/2.9-root-vnode.md)
- [2.10 路径名解析过程](@/netbsd-internals/02-file-system-internals/2.10-path-name-resolution.md)
- [2.11 文件管理](@/netbsd-internals/02-file-system-internals/2.11-file-management.md)
- [2.12 符号链接管理](@/netbsd-internals/02-file-system-internals/2.12-symbolic-link-management.md)
- [2.13 目录管理](@/netbsd-internals/02-file-system-internals/2.13-directory-management.md)
- [2.14 特殊节点](@/netbsd-internals/02-file-system-internals/2.14-special-nodes.md)
- [2.15 NFS 支持](@/netbsd-internals/02-file-system-internals/2.15-nfs-support.md)
- [2.16 逐步编写文件系统](@/netbsd-internals/02-file-system-internals/2.16-writing-a-file-system.md)
