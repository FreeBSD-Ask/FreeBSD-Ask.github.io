+++
title = "术语表"
template = "page.html"
weight = 15
date = 2026-12-17T12:10:27+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/dragonflybsd-Documentation/edit/main/user/GlossaryOfTerms.md"
nav_key = "dragonflybsd/user/GlossaryOfTerms"
edit_path = "user/GlossaryOfTerms.md"
updated = "2026-12-17T12:10:27+08:00"
prev = { title = "贡献的软件", path = "@/dragonflybsd/user/ContribSoftware.md" }
next = { title = "DragonFly 开发者信息", path = "@/dragonflybsd/developer/Development.md" }
font_preload = [5, 6, 7, 9, 13, 15, 27, 28, 29, 30, 31, 257]
critical_text = "术语表\n术语表 { 术语表} 来自 DFWiki 无论你是用户，还是刚接触 DragonFly 的经验丰富的内核开发者，在不了解缩写含义的情况下试图弄清系统中发生了什么，都是最令人困惑的事情之一。本页旨在（简要地）定义你在 DragonFly 讨论中可能遇到的一些较晦涩的技术术语。 DragonFly 特有术语用星号（\\ ）表示。 ACPI { acpi} 高级配置与电源接口。它定义一个标准，规定操作系统与 BIOS 之间的电源与配置管理接口。它旨在取代 APM 标准（用于电源管理），同时也为硬件设备的识别与配置提供通用接口。 BGL { bgl} Big Giant Lock（大巨锁）。一种涵盖整个运行系统的互斥机制。 CAPS\\ { caps} 由 Matt Dillon 首次引入的含义不明的缩写。一种面向应用的消息式 IPC 机制；基本上是向用户态暴露的 LWKT 消息端口服务。 CAPS 设施实现在 lwkt caps.c（ IPI { ipi} 处理器间中断。 KPI { kpi} 内核编程接口。与 API（应用编程接口）含义相同，但特指内核中的 API。 KVA { kva} 内核虚拟地址空间。内核（独占）使用的虚拟内存。（注意：这与 KVM 有何不同？） KVM { kvm} 内核虚拟内存。内核（独占）使用的虚拟内存。（注意：这与 KVA 有何不同？） LKM { lkm} \n术语表 {#术语表}\nACPI {#acpi}\nBGL {#bgl}\nCAPS\\* {#caps}\nIPI {#ipi}\nKPI {#kpi}\nKVA {#kva}\nKVM {#kvm}\nLKM {#lkm}\nLWKT\\* {#lwkt}\nMSFBUF\\* {#msfbuf}\nRTC {#rtc}\nSMP {#smp}\nSSI {#ssi}\nTLB {#tlb}\nTLS {#tls}\nUIO {#uio}\n变体符号链接（varsym）\\* {#变体符号链接-varsym}\nVFS {#vfs}\nXIO\\* {#xio}\nDragonFlyBSD 中文文档\n编辑日志\n译者说明\n常见问题（FAQ）\n通用文档\n支持的硬件\n笔记本电脑上的 DragonFly\nDragonFly 笔记本节能\n作为 KVM 客户机的 DragonFly\n虚拟化：NVMM 虚拟机监控器\nWeb 浏览器\nswapcache\n与 Linux 的比较\n贡献的软件\n术语表\nDragonFly 开发者信息\ndevfs\nDragonFly BSD 许可证\nDragonFly 技术\n内核模块调试"
+++
# 术语表 {#术语表}

来自 DFWiki

无论你是用户，还是刚接触 DragonFly 的经验丰富的内核开发者，在不了解缩写含义的情况下试图弄清系统中发生了什么，都是最令人困惑的事情之一。本页旨在（简要地）定义你在 DragonFly 讨论中可能遇到的一些较晦涩的技术术语。

DragonFly 特有术语用星号（\*）表示。

## ACPI {#acpi}

高级配置与电源接口。它定义一个标准，规定操作系统与 BIOS 之间的电源与配置管理接口。它旨在取代 APM 标准（用于电源管理），同时也为硬件设备的识别与配置提供通用接口。

## BGL {#bgl}

Big Giant Lock（大巨锁）。一种涵盖整个运行系统的互斥机制。

## CAPS\* {#caps}

由 Matt Dillon 首次引入的含义不明的缩写。一种面向应用的消息式 IPC 机制；基本上是向用户态暴露的 LWKT 消息端口服务。

CAPS 设施实现在 [lwkt_caps.c](http://www.dragonflybsd.org/cgi-bin/cvsweb.cgi/~checkout~/src/sys/kern/lwkt_caps.c)（http://www.dragonflybsd.org/cgi-bin/cvsweb.cgi/~checkout~/src/sys/kern/lwkt_caps.c）。

## IPI {#ipi}

处理器间中断。

## KPI {#kpi}

内核编程接口。与 API（应用编程接口）含义相同，但特指内核中的 API。

## KVA {#kva}

内核虚拟地址空间。内核（独占）使用的虚拟内存。（注意：这与 KVM 有何不同？）

## KVM {#kvm}

内核虚拟内存。内核（独占）使用的虚拟内存。（注意：这与 KVA 有何不同？）

## LKM {#lkm}

可加载内核模块。允许在运行时扩展内核功能，而无需重新编译甚至重启系统。这些模块通常是设备驱动与操作系统特性。

## LWKT\* {#lwkt}

轻量级内核线程。DragonFly BSD 中实现的新内核线程与调度机制。LWKT 调度器只对内核应用其调度决策，独立于用户态 4.4BSD 调度器。

LWKT 拥有完全支持多处理器（MP）的 API，并允许按线程关闭 BGL；这符合把内核子系统线程化的目标，也为把子系统移出 BGL 提供了清晰的路径。

LWKT 设施实现在 src/sys/kern/lwkt\_\*.c；特别是 [lwkt_thread.c](http://www.dragonflybsd.org/cgi-bin/cvsweb.cgi/~checkout~/src/sys/kern/lwkt_thread.c)（http://www.dragonflybsd.org/cgi-bin/cvsweb.cgi/~checkout~/src/sys/kern/lwkt_thread.c）、[lwkt_msgport.c](http://www.dragonflybsd.org/cgi-bin/cvsweb.cgi/~checkout~/src/sys/kern/lwkt_msgport.c)（http://www.dragonflybsd.org/cgi-bin/cvsweb.cgi/~checkout~/src/sys/kern/lwkt_msgport.c）与 [lwkt_token.c](http://www.dragonflybsd.org/cgi-bin/cvsweb.cgi/~checkout~/src/sys/kern/lwkt_token.c)（http://www.dragonflybsd.org/cgi-bin/cvsweb.cgi/~checkout~/src/sys/kern/lwkt_token.c）。

## MSFBUF\* {#msfbuf}

多页超快缓冲区。一个用于管理页列表、UIO、任意缓冲区及其他数据源的临时 KVM 映射的 API。所描述的大多数数据源最终都归结为与底层页关联。不过，如果数据不由 VM 页支持（例如用户态缓冲区），则会自动引入后备支持，并有效缓存映射。

MSFBUF 设施实现在 [kern_msfbuf.c](http://www.dragonflybsd.org/cgi-bin/cvsweb.cgi/~checkout~/src/sys/kern/kern_msfbuf.c)（http://www.dragonflybsd.org/cgi-bin/cvsweb.cgi/~checkout~/src/sys/kern/kern_msfbuf.c）。

缓存临时映射的最初想法由 FreeBSD 项目的 David Greenman 为 [sendfile(2)](https://leaf.dragonflybsd.org/cgi/web-man?section#2&commandsendfile)（http://leaf.dragonflybsd.org/cgi/web-man?section=2&command=sendfile）系统调用引入，用于最小化冗余数据复制。

## RTC {#rtc}

实时时钟

## SMP {#smp}

对称多处理器。

## SSI {#ssi}

单一系统映像。一个机器网络集群，看起来像一台机器。

## TLB {#tlb}

转换旁视缓冲区。CPU 虚拟内存管理硬件中的组件，在虚拟内存地址（用户态程序使用）与物理内存地址（内核使用）之间转换。

## TLS {#tls}

线程局部存储。线程本地的内存存储。

## UIO {#uio}

用户空间（\<-\>内核空间）（？）输入/输出。BSD 在用户态与内核之间传递数据的传统机制，例如在系统调用期间。

## 变体符号链接（varsym）\* {#变体符号链接-varsym}

变体符号链接。一种可根据用户环境设置指向不同位置的符号链接。

## VFS {#vfs}

虚拟文件系统层。类 UNIX 内核中的一层，把对文件的抽象请求转换为更底层的操作。

## XIO\* {#xio}

X（“cross-”）输入/输出。一种用于管理 VM 页列表的内核编程接口。虽然最初旨在快速复制批量数据（例如在用户态与内核之间，如 UIO 所做），但该 API 几乎用于任何需要管理页列表的地方。它与 MSFBUF API 互补，后者管理 VM 页列表的临时映射。

XIO 设施实现在 [kern_xio.c](http://gitweb.dragonflybsd.org/dragonfly.git/history/HEAD:/sys/kern/kern_xio.c)。XIO API 的示例用法见 [lwkt_caps.c](http://gitweb.dragonflybsd.org/dragonfly.git/history/HEAD:/sys/kern/lwkt_caps.c)，以及位于 [vfs_journal.c](http://gitweb.dragonflybsd.org/dragonfly.git/history/HEAD:/sys/kern/vfs_journal.c) 的 VFS 日志代码。

XIO 首次在[这封发往内核邮件列表的帖子](https://leaf.dragonflybsd.org/mailarchive/kernel/2004-03/msg00469.html)（http://leaf.dragonflybsd.org/mailarchive/kernel/2004-03/msg00469.html）中描述。
