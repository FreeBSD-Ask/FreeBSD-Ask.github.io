+++
title = "FreeBSD 8.0-RELEASE 新闻稿"
template = "page.html"
weight = 320
date = 2026-12-16T21:23:31+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/FreeBSD-relnotes-CN/edit/main/8.0R/pressrelease.md"
nav_key = "relnotes/8.0R/pressrelease"
edit_path = "8.0R/pressrelease.md"
updated = "2026-12-16T21:23:31+08:00"
prev = { title = "FreeBSD 8.0-RELEASE 详细发行说明", path = "@/relnotes/8.0R/relnotes-detailed.md" }
next = { title = "FreeBSD 7.4-RELEASE 发行说明", path = "@/relnotes/7.4R/relnotes.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 32, 257]
critical_text = "FreeBSD 8.0-RELEASE 新闻稿\nFreeBSD 8.0 RELEASE 新闻稿 { freebsd 8 0 release 新闻稿} FreeBSD 项目宣布发布 FreeBSD 8.0 版本 { freebsd 项目宣布发布 freebsd 8 0 版本} 此发行版包含增强的虚拟化支持、NFSv4 以及 802.11s D3.03 无线网状（mesh）网络 { 此发行版包含增强的虚拟化支持、nfsv4 以及 802 11s d3 03 无线网状 mesh 网络} 加利福尼亚州圣何塞（PRWEB）2009 年 11 月 25 日——FreeBSD 项目宣布发布 FreeBSD 8.0 版本。作为 FreeBSD 的下一个主要发行分支，它把大量新技术交到了日益增长的用户手中。此次发行的重点包括无线网络、虚拟化和存储技术。 802.11 无线网络经过全面改造，新增虚拟接入点（VAP）支持，使单个接入点能够承载多个无线网络。草案版 802.11 网状（mesh）网络支持使基于 FreeBSD 的设备可以动态互联，组成更大的无线网络。此外还新增了面向长途 WiFi 网络的 802.11 TDMA 扩展。 FreeBSD 8.0 的网络栈还带来了多处理器优化：修订后的链路层子系统、按 CPU 分配的流缓存、多队列发送支持，以及 UDP 和 TCP 协议可扩展性的显著提升。BPF 的零拷贝缓冲区扩展提高了大流量数据包捕获的性\nFreeBSD 8.0-RELEASE 新闻稿 {#freebsd-8-0-release-新闻稿}\nFreeBSD 项目宣布发布 FreeBSD 8.0 版本 {#freebsd-项目宣布发布-freebsd-8-0-版本}\n此发行版包含增强的虚拟化支持、NFSv4 以及 802.11s D3.03 无线网状（mesh）网络 {#此发行版包含增强的虚拟化支持、nfsv4-以及-802-11s-d3-03-无线网状-mesh-网络}\n关于 FreeBSD 项目 {#关于-freebsd-项目}\n关于 FreeBSD 基金会 {#关于-freebsd-基金会}\nFreeBSD 发行说明\n编辑日志\n目录\nFreeBSD 15.2-RELEASE 发行说明\nFreeBSD 15.2-RELEASE 发行公告\nFreeBSD 15.2-RELEASE 升级说明\nFreeBSD 15.2-RELEASE 硬件兼容列表\nFreeBSD 15.2-RELEASE 自述文件\nFreeBSD 15.2-RELEASE 勘误\nFreeBSD 15.2-RELEASE 签名校验文件\nFreeBSD 15.2-RELEASE 发布计划\nFreeBSD 15.2-RELEASE EC2 修补版 AMI\nFreeBSD 15.2-RELEASE EC2 AMI\nFreeBSD 15.1-RELEASE 发行说明\nFreeBSD 15.1-RELEASE 发行公告\nFreeBSD 15.1-RELEASE 升级说明\nFreeBSD 15.1-RELEASE 硬件兼容列表\nFreeBSD 15.1-RELEASE 自述文件\nFreeBSD 15.1-RELEASE 勘误\nFreeBSD 15.1-RELEASE 签名校验文件"
+++
# FreeBSD 8.0-RELEASE 新闻稿 {#freebsd-8-0-release-新闻稿}

## FreeBSD 项目宣布发布 FreeBSD 8.0 版本 {#freebsd-项目宣布发布-freebsd-8-0-版本}

### 此发行版包含增强的虚拟化支持、NFSv4 以及 802.11s D3.03 无线网状（mesh）网络 {#此发行版包含增强的虚拟化支持、nfsv4-以及-802-11s-d3-03-无线网状-mesh-网络}

加利福尼亚州圣何塞（PRWEB）2009 年 11 月 25 日——FreeBSD 项目宣布发布 FreeBSD 8.0 版本。作为 FreeBSD 的下一个主要发行分支，它把大量新技术交到了日益增长的用户手中。此次发行的重点包括无线网络、虚拟化和存储技术。

802.11 无线网络经过全面改造，新增虚拟接入点（VAP）支持，使单个接入点能够承载多个无线网络。草案版 802.11 网状（mesh）网络支持使基于 FreeBSD 的设备可以动态互联，组成更大的无线网络。此外还新增了面向长途 WiFi 网络的 802.11 TDMA 扩展。

FreeBSD 8.0 的网络栈还带来了多处理器优化：修订后的链路层子系统、按 CPU 分配的流缓存、多队列发送支持，以及 UDP 和 TCP 协议可扩展性的显著提升。BPF 的零拷贝缓冲区扩展提高了大流量数据包捕获的性能。

在 FreeBSD 8.0 中，FreeBSD 开创性的轻量级“Jail”中的虚拟机管理员现在可以创建自己的嵌套 Jail。FreeBSD 现在还支持 VirtualBox 中的主机模式和客户机模式，并可作为 32 位 Xen DomU 客户机运行。

网络文件系统（NFS）实现通过 GSSAPI 加密得到增强，并新增了实验性的 NFSv4 客户端和服务器支持。除了 ZFS 从实验状态转为生产状态之外，FreeBSD 8.0 还引入了 GPT 启动支持。

FreeBSD 8.0 版本的其他重要更新包括：

- 基于 Juniper Networks 贡献的实验性 MIPS 支持。
- 不计其数的 SMP 可扩展性改进显著提升了 16 核系统上的性能。
- 重新实现 VFS 锁定带来的文件系统可扩展性改进。
- 针对缓冲区溢出和内核 NULL 指针漏洞改进了漏洞利用缓解。
- 可扩展的内核安全框架（MAC Framework）现已开箱即用。
- 从零重写 USB 栈，提升了性能和设备支持，并新增 USB target 模式。

FreeBSD 核心团队成员 Robert Watson 表示：“FreeBSD 8.0 的无线网络栈处于行业领先地位，使 FreeBSD 成为下一代网络产品的首选平台。”“企业客户会赞赏 8.0 在虚拟化、存储和多处理器可扩展性方面的改进。”

### 关于 FreeBSD 项目 {#关于-freebsd-项目}

FreeBSD 是面向现代服务器、桌面和嵌入式计算机平台的先进操作系统。FreeBSD 的代码库经历了三十多年的持续开发、改进和优化，由一支庞大的团队开发和维护。FreeBSD 提供先进的网络功能、令人印象深刻的安全特性和世界一流的性能，被世界上一些最繁忙的网站以及最广泛部署的嵌入式网络和存储设备所使用。FreeBSD 项目的网站是 <http://www.FreeBSD.org>。

### 关于 FreeBSD 基金会 {#关于-freebsd-基金会}

FreeBSD 基金会是一家 501(c)(3) 非营利组织，致力于支持 FreeBSD 项目。基金会欣然接受个人和企业的捐赠，并用这些资金资助项目，推动 FreeBSD 操作系统的发展。此外，基金会代表 FreeBSD 项目签署合同、许可协议以及其他需要公认法律实体的法律安排。FreeBSD 基金会完全依靠捐赠维持。有关 FreeBSD 基金会的更多信息，请访问 <http://www.FreeBSDFoundation.org/>。
