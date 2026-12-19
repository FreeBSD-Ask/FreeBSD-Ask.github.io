+++
title = "简介"
template = "page.html"
weight = 89
date = 2026-12-18T01:26:09+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/dragonflybsd-Documentation/edit/main/handbook/introduction.md"
nav_key = "dragonflybsd/handbook/introduction"
edit_path = "handbook/introduction.md"
updated = "2026-12-18T01:26:09+08:00"
prev = { title = "DragonFly BSD 手册", path = "@/dragonflybsd/handbook/_index.md" }
next = { title = "安装 DragonFly BSD", path = "@/dragonflybsd/handbook/Installation.md" }
font_preload = [5, 6, 9, 13, 27, 28, 29, 30, 31, 257]
critical_text = "简介\n简介 { 简介} 由 Jim Mock 重构、重新组织并改写部分内容。 概要 { 概要} 感谢你对 DragonFly 的关注！本章介绍 DragonFly 项目的各个方面，例如它的历史、目标、开发模型等。 阅读本章后，你将了解： DragonFly 与其他计算机操作系统的关系； DragonFly 项目的历史； DragonFly 项目的目标； DragonFly 开源开发模型的基础知识；当然还有： DragonFly 这个名字的由来。 欢迎使用 DragonFly！ { 欢迎使用 dragonfly} DragonFly 是一个面向 AMD64（x86 64）架构的、基于 4.4BSD Lite 的 Unix 操作系统。 DragonFly 能做什么？ { dragonfly 能做什么} 在 PC 兼容硬件上运行的 BSD 系 Unix 系统，其开发工作最初源自加州大学伯克利分校计算机系统研究组（CSRG）的 4.4BSD Lite 发行版的分支。其中一个变得相当流行的变体后来被称为 FreeBSD。DragonFly BSD 最初是 FreeBSD 4.8 的分支与延续。 与所有其他现代 PC 兼容 BSD 变体一样，它继承了 BSD 系统开发的优良传统。除了 CSRG 提供的出色工作之外，DragonFly 项目还投入成千上万小时来调优系统，让系统在真实负载下达到最大性能与\n简介 {#简介}\n概要 {#概要}\n欢迎使用 DragonFly！ {#欢迎使用-dragonfly}\nDragonFly 能做什么？ {#dragonfly-能做什么}\n关于 DragonFly 项目 {#关于-dragonfly-项目}\nDragonFly 简史 {#dragonfly-简史}\nDragonFly 项目目标 {#dragonfly-项目目标}\nDragonFly 开发模型 {#dragonfly-开发模型}\n当前的 DragonFly 发行版 {#当前的-dragonfly-发行版}\nDragonFly 的起源 {#dragonfly-的起源}\nDragonFlyBSD 中文文档\n编辑日志\n译者说明\n常见问题（FAQ）\n通用文档\n支持的硬件\n笔记本电脑上的 DragonFly\nDragonFly 笔记本节能\n作为 KVM 客户机的 DragonFly\n虚拟化：NVMM 虚拟机监控器\nWeb 浏览器\nswapcache\n与 Linux 的比较\n贡献的软件\n术语表\nDragonFly 开发者信息\ndevfs\nDragonFly BSD 许可证\nDragonFly 技术\n内核模块调试"
+++
# 简介 {#简介}

**由 Jim Mock 重构、重新组织并改写部分内容。**

## 概要 {#概要}

感谢你对 DragonFly 的关注！本章介绍 DragonFly 项目的各个方面，例如它的历史、目标、开发模型等。

阅读本章后，你将了解：

- DragonFly 与其他计算机操作系统的关系；

- DragonFly 项目的历史；

- DragonFly 项目的目标；

- DragonFly 开源开发模型的基础知识；当然还有：

- ***DragonFly*** 这个名字的由来。

------------------------------------------------------------------------

## 欢迎使用 DragonFly！ {#欢迎使用-dragonfly}

DragonFly 是一个面向 AMD64（x86_64）架构的、[基于 4.4BSD-Lite](http://en.wikipedia.org/wiki/Berkeley_Software_Distribution) 的 Unix 操作系统。

### DragonFly 能做什么？ {#dragonfly-能做什么}

在 PC 兼容硬件上运行的 BSD 系 Unix 系统，其开发工作最初源自加州大学伯克利分校计算机系统研究组（CSRG）的 4.4BSD-Lite 发行版的分支。其中一个变得相当流行的变体后来被称为 FreeBSD。DragonFly BSD 最初是 FreeBSD 4.8 的分支与延续。

与所有其他现代 PC 兼容 BSD 变体一样，它继承了 BSD 系统开发的优良传统。除了 CSRG 提供的出色工作之外，DragonFly 项目还投入成千上万小时来调优系统，让系统在真实负载下达到最大性能与可靠性。

当许多商业巨头还在为提供具备这些特性、性能和可靠性的 PC 操作系统而苦苦挣扎时，DragonFly ***现在*** 就能做到！

例如，DragonFly BSD 中默认的 `HAMMER` 文件系统，是任何操作系统上可用的最强大、最可靠的文件系统。它最多可处理 1 EiB 的文件（即 1,048,576 TiB），并且无需 fsck 即可自动恢复。

DragonFly 的用途真正只受你的想象力限制。从软件开发到工厂自动化，从库存控制到远程卫星天线的方位校正；凡是能用商业 UNIX 产品完成的事情，DragonFly 多半也能完成！DragonFly 还显著受益于世界各地研究中心与大学开发的数千个高质量应用，这些应用通常几乎免费甚至完全免费。商业应用也可用，并且每天都在增多。

由于 DragonFly 自身的源代码通常可以获得，系统可以针对特殊应用或项目定制到几乎闻所未闻的程度，而且采用的方式往往是大多数主要商业厂商的操作系统都做不到的。以下是人们目前使用 DragonFly 的一些应用示例：

DragonFly 内置的健壮 TCP/IP 网络功能，让它成为各种互联网服务的理想平台，例如：

- FTP 服务器

- 万维网服务器（标准或安全（SSL））

- 防火墙与 NAT（***IP 伪装***）网关

- 电子邮件服务器

- USENET 新闻或公告板系统

- 以及更多……

使用 DragonFly，你几乎可以在任何 PC 上安装，从 Pentium 芯片到现代 64 位 Intel Core 或 AMD X64 桌面 CPU，甚至包括高端 Xeon CPU。所有这些 CPU 都有共同的祖先与指令集，可追溯到最初的 Intel 80386 CPU——第一款用于“IBM PC 兼容”计算机的完全 32 位桌面 CPU。

以下是人们使用 DragonFly BSD 的一些领域，以及他们认为 DragonFly BSD 符合自身需求的原因：

- ***教育：*** 你是计算机科学或相关工程领域的学生吗？没有比 DragonFly 提供的动手、深入底层的体验更好的方式来学习操作系统、计算机体系结构与网络。许多免费可用的 CAD、数学与图形设计软件包，也使它对于那些主要想用计算机完成***其他***工作的人非常有用！

- ***研究：*** 由于整个系统的源代码都可用，DragonFly 是研究操作系统以及计算机科学其他分支的优秀平台。DragonFly 免费可用的特性也使远程团队能够围绕想法或共享开发展开协作，而不必担心特殊许可协议或开放论坛中可讨论内容的限制。

- ***网络：*** 需要一个新的路由器？一个名称服务器（DNS）？一个把人们挡在内部网络之外的防火墙？DragonFly 可以轻松地把角落里闲置的旧 PC 变成具备复杂包过滤能力的高级路由器。

- ***X Window 工作站：*** 若要采用廉价的 X 终端方案，DragonFly 是很好的选择，可使用免费提供的 X.org 服务器。与 X 终端不同，DragonFly 允许在本地运行许多应用（如果需要），减轻中央服务器的负担。DragonFly 甚至可以***无盘***启动，让单个工作站更便宜、更易于管理。

- ***软件开发：*** DragonFly 基本系统自带完整的开发工具，包括著名的 GNU C/C++ 编译器与调试器。

DragonFly 可通过匿名 FTP 或 GIT 获取。有关获取 DragonFly 的更多信息，请参见[镜像](https://www.dragonflybsd.org/mirrors/)。

有关安装的更多帮助，请参见本手册的相关章节。

------------------------------------------------------------------------

## 关于 DragonFly 项目 {#关于-dragonfly-项目}

以下部分提供项目的背景信息，包括简史、项目目标与开发模型。

### DragonFly 简史 {#dragonfly-简史}

FreeBSD 的开发者之一 Matthew Dillon 对 FreeBSD 项目 5 发行版的方向越来越不满。FreeBSD 5 发行版多次延期，并且与此前的 FreeBSD 发行版相比存在性能问题。DragonFly 于 2003 年 6 月公布。代码库取自 FreeBSD 4.8 发行版，该版本提供了更好的性能与更完整的功能。此后，在 Matt Dillon 与一群开发者的努力下，开发进展非常迅速，修复了长期存在的 BSD 缺陷，并使新的 DragonFly 系统现代化。

### DragonFly 项目目标 {#dragonfly-项目目标}

DragonFly 致力于保持传统 BSD 形态——精简、稳定的代码——同时引入现代特性，例如轻量级线程、可用的打包系统与修订后的 VFS。支撑这一切工作的是对多处理器的高效支持，这在开源系统中相当罕见。由于 DragonFly 建立在现有非常稳定的代码库之上，因此可以在增量过程中实现这些根本性变化。

### DragonFly 开发模型 {#dragonfly-开发模型}

**由 Justin Sherrill 编写。**

DragonFly 由世界各地许多人开发。没有资格审核流程；任何人都可以提交自己的代码、文档或设计，供项目使用。以下是本项目组织结构的一般描述。

DragonFly 的源代码保存在 [git](http://www.git.org/) 中，随每次 DragonFly 安装提供。主要的 [git 存储库](http://gitweb.dragonflybsd.org/?p=dragonfly.git;a=summary)位于美国加利福尼亚的一台机器上。有关获取 DragonFly 源代码的文档见本书其他部分。要对 DragonFly 源代码进行更改，最好的方式是把更改发送到 [submit](http://www.dragonflybsd.org/mailinglists/) 邮件列表。包含所需的源代码更改（最好采用统一 diff 格式）最为有用。一定数量的开发者有权向 DragonFly 源代码提交更改，他们可以在该列表上审阅后执行提交。DragonFly 的开发模型比较松散；代码更改通常经过同行评审，并在所有异议得到纠正后加入。没有正式的进入/拒绝流程，不过所有代码提交的最终决定权归项目创始人 Matt Dillon。

### 当前的 DragonFly 发行版 {#当前的-dragonfly-发行版}

DragonFly 是一个免费可用的、基于 4.4BSD-Lite 的完整源码发行版，适用于几乎所有基于 Intel 与 AMD 的计算机系统。它主要基于 FreeBSD 4.8，并包含来自加州大学伯克利分校 CSRG 小组、NetBSD、OpenBSD、386BSD 与自由软件基金会的增强。在安装与使用 DragonFly 时，你会发现许多附加文档非常有用，它们现在可以在任何机器的 `/usr/share/doc` 目录中找到。

### DragonFly 的起源 {#dragonfly-的起源}

Matthew Dillon 在试图为 BSD 的这个新分支取名时，碰巧在花园里拍到了一只蜻蜓。以此作为灵感，“DragonFly”成为了新名称。
