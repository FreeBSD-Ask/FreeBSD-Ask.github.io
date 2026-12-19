+++
title = "FreeBSD 与研究社区"
template = "page.html"
weight = 111
date = 2026-12-17T07:59:41+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/Translated-articles/edit/main/2023-nian-9-yue-yi-qian/freebsd-and-the-research-community.md"
nav_key = "articles/2023-nian-9-yue-yi-qian/freebsd-and-the-research-community"
edit_path = "2023-nian-9-yue-yi-qian/freebsd-and-the-research-community.md"
updated = "2026-12-17T07:59:41+08:00"
prev = { title = "如何在 FreeBSD 上设置一个简单且实际工作的 WireGuard 服务器", path = "@/articles/2023-nian-9-yue-yi-qian/freebsd-how-to-set-up-a-simple-and-actually-working-wireguard-server.md" }
next = { title = "在 OpenBSD 和 FreeBSD 之间选择的区别", path = "@/articles/2023-nian-9-yue-yi-qian/choosing-between-openbsd-and-freebsd.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 257]
critical_text = "FreeBSD 与研究社区\nFreeBSD 与研究社区 { freebsd 与研究社区} 原地址： 译者：ykla & ChatGPT 在学术界，FreeBSD 拥有丰富的历史。它源自伯克利软件发行版（Berkeley Software Distribution）的 4.4BSD Lite 版本；该版本由加州大学伯克利分校（University of California at Berkeley）的计算机系统研究小组（Computer Systems Research Group，CSRG）在 20 世纪 70 年代中期至 90 年代开发。过去 30 年，FreeBSD 操作系统持续为学术界提供稳定的研究基础，并借助广泛使用、基于或集成了 FreeBSD 的产品，为工业界的采用铺平道路。 FreeBSD 作为研究平台的卓越之处是什么？ { freebsd 作为研究平台的卓越之处是什么} 优秀的工具和现代编译器 { 优秀的工具和现代编译器} 项目重视优良的工具，比如支持 DTrace，采用现代编译器（整个操作系统和内核默认使用 LLVM），并提供 LLDB 调试器。 一致的开发和发布流程 { 一致的开发和发布流程} 开发和发布流程保持一致，研究人员就可以放心：小版本之间，系统会按预期运行；更新实验时，需要操心的变量也更少。 友好的开源许可证 { 友好的开源许可证} BSD 许可证的结构允许研究人员把操作系统的部\nFreeBSD 与研究社区 {#freebsd-与研究社区}\nFreeBSD 作为研究平台的卓越之处是什么？ {#freebsd-作为研究平台的卓越之处是什么}\n优秀的工具和现代编译器 {#优秀的工具和现代编译器}\n一致的开发和发布流程 {#一致的开发和发布流程}\n友好的开源许可证 {#友好的开源许可证}\n强调对测量的坚定承诺 {#强调对测量的坚定承诺}\n广泛支持多种体系结构 {#广泛支持多种体系结构}\n友好的社区 {#友好的社区}\n访问众多已使用 FreeBSD 的产品 {#访问众多已使用-freebsd-的产品}\n当前和已完成的研究 {#当前和已完成的研究}\n还不太确定吗？ {#还不太确定吗}\n别忘了 FreeBSD 是 {#别忘了-freebsd-是}\n由社区驱动 {#由社区驱动}\nFreeBSD 网络文章集锦\n目录\nFreeBSD 特色开发项目（滚动更新）\nzfs 速查手册\nFreeBSD 16.0 开发计划\nFreeBSD Jail 的安全性\nFreeBSD Jail 是容器吗？\nFrankenPad T25 上的 FreeBSD 14.3\nFreeBSD Jail 容器中的 Minecraft 服务器\nFreeBSD 15.0 开发计划\nZFS 启动环境中的其他 FreeBSD 版本\nZFS 启动环境详解\n使用 ZFS 启动环境更新 FreeBSD\nRealtek RTL8188CUS – USB 802.11n 无线网卡评测\n为什么是 FreeBSD？\n使用 Pacemaker 与 Corosync 构建 FreeBSD 集群\n在 FreeBSD 上以 lsblk(8) 风格列出块设备\n新型 ZFS 启动环境工具\nFreeBSD 企业级 1 PB 存储\n在 FreeBSD 容器上运行 RabbitMQ 集群"
+++
# FreeBSD 与研究社区 {#freebsd-与研究社区}

- 原地址：<https://freebsdfoundation.org/our-work/research/>
- 译者：ykla & ChatGPT

  
在学术界，FreeBSD 拥有丰富的历史。它源自伯克利软件发行版（Berkeley Software Distribution）的 4.4BSD-Lite 版本；该版本由加州大学伯克利分校（University of California at Berkeley）的计算机系统研究小组（Computer Systems Research Group，CSRG）在 20 世纪 70 年代中期至 90 年代开发。过去 30 年，FreeBSD 操作系统持续为学术界提供稳定的研究基础，并借助广泛使用、基于或集成了 FreeBSD 的产品，为工业界的采用铺平道路。

## FreeBSD 作为研究平台的卓越之处是什么？ {#freebsd-作为研究平台的卓越之处是什么}

### 优秀的工具和现代编译器 {#优秀的工具和现代编译器}

项目重视优良的工具，比如支持 DTrace，采用现代编译器（整个操作系统和内核默认使用 LLVM），并提供 LLDB 调试器。

### 一致的开发和发布流程 {#一致的开发和发布流程}

开发和发布流程保持一致，研究人员就可以放心：小版本之间，系统会按预期运行；更新实验时，需要操心的变量也更少。

### 友好的开源许可证 {#友好的开源许可证}

BSD 许可证的结构允许研究人员把操作系统的部分代码用到自己的研究里，再把成果并回后续研究，或直接做进工业产品，而不必担心被迫公开自己的成果。

### 强调对测量的坚定承诺 {#强调对测量的坚定承诺}

FreeBSD 项目高度重视性能测量，这一传统始于最初的 CSRG（计算机系统研究组）团队，至今仍体现在系统的最新版本中。

### 广泛支持多种体系结构 {#广泛支持多种体系结构}

FreeBSD 支持：

- ARM、x86、MIPS 和 PowerPC 的 32 位和 64 位变体
- 64 位的 RISC-V 和 Sparc64
- 云平台，如 EC2 和 Azure
- 虚拟机镜像

### 友好的社区 {#友好的社区}

- **社区：** 友好、专业，有许多活跃的提交者和用户，其中不少人已参与 10 年或 20 年以上
- **指导：** 已融入项目的文化和流程
- **文档：** FreeBSD 手册、FAQ、开发者手册、Port 开发者手册、文档项目入门指南、man 手册
- **支持：** 作为相关非营利机构的 FreeBSD 基金会为项目及其贡献者提供法律和资金支持
  
### 访问众多已使用 FreeBSD 的产品 {#访问众多已使用-freebsd-的产品}

FreeBSD 已广泛应用于商业产品，并通过上游合并提供清晰的技术迁移路径。Apple iOS、Sony Playstation3、Netapp OnTap 和 EMC Isilon 等产品也利用了 FreeBSD 卓越的技术平台，研究人员因此能够直接影响现有产品。

## 当前和已完成的研究 {#当前和已完成的研究}

目前 FreeBSD 上的工作把系统扩展到文件系统、网络和安全等多个领域，具体如下：

DIFFUSE——Lawrence Stewart、Grenville Armitage、斯威本科技大学（Swinburne University of Technology）CAIA 开发了若干系统，利用机器学习（ML）技术，根据流统计对网络流量分类。

Nigel Williams、Grenville Armitage、斯威本科技大学（Swinburne University of Technology）适用于 FreeBSD 的多路径 TCP

Maffione, V., Rizzo, L., Lettieri, G.“使用 Netmap Passthrough 实现灵活的虚拟网络。”IEEE Lanman 2016。

Honda, M., Huici, F., Lettieri, G., 和 Rizzo, L. “mSwitch: 一个高度可扩展的模块化软件交换机”; SOSR 15, ACM Press (2015)

Spinellis, D., Louridas, P., Kechagia, M.“C 编程实践的演变：Unix 操作系统 1973–2015 的研究”；第 38 届 IEEE/ACM 国际软件工程会议（2016）。

Watson, Robert N. M.; Anderson, Jonathan; Laurie, Ben; 和 Kennaway, Kris. “Capsicum: 实用的 UNIX 能力”; USENIX Security’10: 第 19 届 USENIX 安全会议。USENIX 协会。 (2010 年 8 月)

Criswell, John; Dautenhahn, Nathan; 与 Adve, Vikram.“Virtual Ghost”；ASPLOS 2014. ACM Press。（2014 年）

Rizzo, Luigi.“Netmap：快速数据包 IO 的新框架”；2012 USENIX 年度技术会议。USENIX 协会。（2012 年）

McKusick, M. K.; Joy, W. N.; 和 Leffler, S. J. “用于 UNIX 的快速文件系统”; 美国计算机学会计算机系统汇刊。(1984 年)

## 还不太确定吗？ {#还不太确定吗}

### 别忘了 FreeBSD 是 {#别忘了-freebsd-是}

一个乐于适应、采纳并帮助推广研究方法与技术的开源社区，同时让你有机会结识志同道合的人，积累实际经验。

### 由社区驱动 {#由社区驱动}

平台讲的是技术，潜台词却是社区。

卓越的技术平台、广泛的商业应用和友好的社区，三者合一，让 FreeBSD 成为你研究项目的绝佳选择。加入我们吧！
