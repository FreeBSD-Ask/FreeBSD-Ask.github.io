+++
title = "第 5 章 网络服务"
sort_by = "weight"
template = "section.html"
weight = 0
[extra]
edit_link = "https://github.com/FreeBSD-Ask/NetBSD-Internals/edit/main/05-networking-services/README.md"
nav_key = "netbsd-internals/05-networking-services/README"
edit_path = "05-networking-services/README.md"
updated = "2026-12-16T12:30:01+08:00"
prev = { title = "4.6 TCP", path = "@/netbsd-internals/04-networking/4.6-tcp.md" }
next = { title = "5.1 IEEE 802.11", path = "@/netbsd-internals/05-networking-services/5.1-ieee-80211.md" }
font_preload = [5, 6, 7, 8, 9, 13, 27, 28, 29, 30, 31, 257]
critical_text = "第 5 章 网络服务\n第 5 章 网络服务 { 第 5 章 网络服务} 本章描述构建在核心网络功能之上的服务，例如 IEEE 802.11 子系统与 IPsec 子系统。此外还描述网络伪设备及其运作方式。 本章内容 { 本章内容} 5.1 IEEE 802.11 5.2 IPSec 5.3 网络伪设备 5.4 包过滤器\n第 5 章 网络服务 {#第-5-章-网络服务}\n本章内容 {#本章内容}\nNetBSD 内部机制\n前言\n第 1 章 内存管理\n1.1 UVM 虚拟内存管理器\n1.2 管理固定内存\n第 2 章 文件系统内部结构\n2.1 结构概览\n2.2 vnode 接口概述\n2.3 VFS 接口概述\n2.4 文件系统概览\n2.5 初始化与清理\n2.6 挂载与卸载\n2.7 文件系统统计\n2.8 vnode 管理\n2.9 根 vnode\n2.10 路径名解析过程\n2.11 文件管理\n2.12 符号链接管理\n2.13 目录管理\n2.14 特殊节点"
+++
# 第 5 章 网络服务 {#第-5-章-网络服务}

<a id="chap-networking-services"></a>

本章描述构建在核心网络功能之上的服务，例如 IEEE 802.11 子系统与 IPsec 子系统。此外还描述网络伪设备及其运作方式。

## 本章内容 {#本章内容}

- [5.1 IEEE 802.11](@/netbsd-internals/05-networking-services/5.1-ieee-80211.md)
- [5.2 IPSec](@/netbsd-internals/05-networking-services/5.2-ipsec.md)
- [5.3 网络伪设备](@/netbsd-internals/05-networking-services/5.3-networking-pseudo-devices.md)
- [5.4 包过滤器](@/netbsd-internals/05-networking-services/5.4-packet-filters.md)
