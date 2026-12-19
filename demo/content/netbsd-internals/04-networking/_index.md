+++
title = "第 4 章 网络"
sort_by = "weight"
template = "section.html"
weight = 0
[extra]
edit_link = "https://github.com/FreeBSD-Ask/NetBSD-Internals/edit/main/04-networking/README.md"
nav_key = "netbsd-internals/04-networking/README"
edit_path = "04-networking/README.md"
updated = "2026-12-17T09:53:08+08:00"
prev = { title = "3.6 线程调度", path = "@/netbsd-internals/03-processes-and-threads/3.6-thread-scheduling.md" }
next = { title = "4.1 路由", path = "@/netbsd-internals/04-networking/4.1-routing.md" }
font_preload = [5, 6, 7, 8, 9, 13, 27, 28, 29, 30, 32, 257]
critical_text = "第 4 章 网络\n第 4 章 网络 { 第 4 章 网络} 本章描述与核心网络相关的代码模块。首先讨论核心网络组件：路由代码、套接字与 mbuf。随后关注 TCP/IP 协议族。关于网络协议栈提供的服务（包括各种伪设备）的信息，见网络服务一章。 本章只描述涉及的接口，旨在为希望使用这些代码的读者提供概览。对网络子系统大部分内容的逐行讨论见 TCP/IP Illustrated, Vol. 2 。该书至今大体仍然准确，本章不试图重写已经写过的内容。 本章内容 { 本章内容} 4.1 路由 4.2 套接字 4.3 mbuf 4.4 IP 层 4.5 UDP 4.6 TCP\n第 4 章 网络 {#第-4-章-网络}\n本章内容 {#本章内容}\nNetBSD 内部机制\n前言\n第 1 章 内存管理\n1.1 UVM 虚拟内存管理器\n1.2 管理固定内存\n第 2 章 文件系统内部结构\n2.1 结构概览\n2.2 vnode 接口概述\n2.3 VFS 接口概述\n2.4 文件系统概览\n2.5 初始化与清理\n2.6 挂载与卸载\n2.7 文件系统统计\n2.8 vnode 管理\n2.9 根 vnode\n2.10 路径名解析过程\n2.11 文件管理\n2.12 符号链接管理\n2.13 目录管理\n2.14 特殊节点"
+++
# 第 4 章 网络 {#第-4-章-网络}

<a id="chap-networking-core"></a>

本章描述与核心网络相关的代码模块。首先讨论核心网络组件：路由代码、套接字与 mbuf。随后关注 TCP/IP 协议族。关于网络协议栈提供的服务（包括各种伪设备）的信息，见[网络服务](@/netbsd-internals/05-networking-services/_index.md)一章。

本章只描述涉及的接口，旨在为希望使用这些代码的读者提供概览。对网络子系统大部分内容的逐行讨论见 *TCP/IP Illustrated, Vol. 2*。该书至今大体仍然准确，本章不试图重写已经写过的内容。

## 本章内容 {#本章内容}

- [4.1 路由](@/netbsd-internals/04-networking/4.1-routing.md)
- [4.2 套接字](@/netbsd-internals/04-networking/4.2-sockets.md)
- [4.3 mbuf](@/netbsd-internals/04-networking/4.3-mbufs.md)
- [4.4 IP 层](@/netbsd-internals/04-networking/4.4-ip-layer.md)
- [4.5 UDP](@/netbsd-internals/04-networking/4.5-udp.md)
- [4.6 TCP](@/netbsd-internals/04-networking/4.6-tcp.md)
