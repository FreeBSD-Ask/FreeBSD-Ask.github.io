+++
title = "OpenBSD 与 FreeBSD：有何不同，哪个更好？"
template = "page.html"
weight = 92
date = 2026-12-17T05:15:29+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/Translated-articles/edit/main/2023-nian-9-yue/openbsd-vs.-freebsd-what-is-the-difference-which-is-best.md"
nav_key = "articles/2023-nian-9-yue/openbsd-vs.-freebsd-what-is-the-difference-which-is-best"
edit_path = "2023-nian-9-yue/openbsd-vs.-freebsd-what-is-the-difference-which-is-best.md"
updated = "2026-12-17T05:15:29+08:00"
prev = { title = "第二次企业工作组会议回顾", path = "@/articles/2023-nian-9-yue/recap-of-second-enterprise-working-group-meeting.md" }
next = { title = "在 FreeBSD 的 jail 中安装 NextCloud", path = "@/articles/2023-nian-9-yue-yi-qian/install_nextcloud_on_freebsd_in_jail.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 257]
critical_text = "OpenBSD 与 FreeBSD：有何不同，哪个更好？\nOpenBSD 与 FreeBSD：有何不同，哪个更好？ { openbsd 与 freebsd 有何不同 哪个更好} ——下一个项目该选 OpenBSD 还是 FreeBSD，拿不定主意？下面比较这两个流行的 BSD 操作系统。 原文链接：OpenBSD vs. FreeBSD: What Is the Difference, Which Is Best? 作者：DAVID DELONY 发布时间：2023 9 22 译者：ykla & ChatGPT 主要要点 两者的安装过程不同：OpenBSD 假定用户更有计算机经验，安装界面也比较简朴；FreeBSD 的安装程序则更精致。 OpenBSD 专注安全，以注重代码正确性著称。FreeBSD 则定位为通用系统，历史上曾支撑点对点互联网基础设施。 FreeBSD 的文档更好，那本手册写得很出色，既可供专家查阅，也能当新手的入门读物。OpenBSD 的文档则更面向专家，外观还停留在上世纪 90 年代。 OpenBSD 和 FreeBSD 都脱胎于最初的伯克利软件发行版（BSD）。该发行版主要面向服务器，由加州大学伯克利分校（UC Berkeley）在 20 世纪 70 年代末至 90 年代开发。 这两个开源项目都很流行，各有忠实用户，常被视为 Linux 的替代选择。它们有何不同，哪一个更适合你？ 安装过程：OpenBSD 与 Fre\nOpenBSD 与 FreeBSD：有何不同，哪个更好？ {#openbsd-与-freebsd-有何不同-哪个更好}\n安装过程：OpenBSD 与 FreeBSD {#安装过程-openbsd-与-freebsd}\n用途和应用领域 {#用途和应用领域}\n文档质量 {#文档质量}\n防火墙实现 {#防火墙实现}\n桌面环境 {#桌面环境}\n硬件支持：OpenBSD 与 FreeBSD {#硬件支持-openbsd-与-freebsd}\nFreeBSD 和 OpenBSD 中的包管理器 {#freebsd-和-openbsd-中的包管理器}\n哪个更安全？OpenBSD 还是 FreeBSD {#哪个更安全-openbsd-还是-freebsd}\n知名度 {#知名度}\n现在，你可以根据工作的性质选择适合的 BSD {#现在-你可以根据工作的性质选择适合的-bsd}\nFreeBSD 网络文章集锦\n目录\nFreeBSD 特色开发项目（滚动更新）\nzfs 速查手册\nFreeBSD 16.0 开发计划\nFreeBSD Jail 的安全性\nFreeBSD Jail 是容器吗？\nFrankenPad T25 上的 FreeBSD 14.3\nFreeBSD Jail 容器中的 Minecraft 服务器\nFreeBSD 15.0 开发计划\nZFS 启动环境中的其他 FreeBSD 版本\nZFS 启动环境详解\n使用 ZFS 启动环境更新 FreeBSD\nRealtek RTL8188CUS – USB 802.11n 无线网卡评测\n为什么是 FreeBSD？\n使用 Pacemaker 与 Corosync 构建 FreeBSD 集群\n在 FreeBSD 上以 lsblk(8) 风格列出块设备\n新型 ZFS 启动环境工具\nFreeBSD 企业级 1 PB 存储\n在 FreeBSD 容器上运行 RabbitMQ 集群"
+++
# OpenBSD 与 FreeBSD：有何不同，哪个更好？ {#openbsd-与-freebsd-有何不同-哪个更好}

——下一个项目该选 OpenBSD 还是 FreeBSD，拿不定主意？下面比较这两个流行的 BSD 操作系统。

- 原文链接：[OpenBSD vs. FreeBSD: What Is the Difference, Which Is Best?](https://www.makeuseof.com/openbsd-vs-freebsd-what-is-the-difference/)
- 作者：[DAVID DELONY](https://www.makeuseof.com/author/david-delony/)
- 发布时间：2023-9-22
- 译者：ykla & ChatGPT

>**主要要点**
>
>**两者的安装过程不同：OpenBSD 假定用户更有计算机经验，安装界面也比较简朴；FreeBSD 的安装程序则更精致。**
>
>**OpenBSD 专注安全，以注重代码正确性著称。FreeBSD 则定位为通用系统，历史上曾支撑点对点互联网基础设施。**
>
>**FreeBSD 的文档更好，那本手册写得很出色，既可供专家查阅，也能当新手的入门读物。OpenBSD 的文档则更面向专家，外观还停留在上世纪 90 年代。**

[OpenBSD](https://www.makeuseof.com/what-is-openbsd/) 和 [FreeBSD](https://redirect.viglink.com/?format=go&jsonp=vglnk_169555652387021&key=eac202ea7a96cf485281d6c4ffa2069e&libId=lmxdwmxz0103es17000ULaqhkd35z&loc=https%3A%2F%2Fwww.makeuseof.com%2Fopenbsd-vs-freebsd-what-is-the-difference%2F&ccpaConsent=1YNY&v=1&opt=true&optExText=false&out=https%3A%2F%2Fwww.freebsd.org%2F&ref=https%3A%2F%2Fwww.google.com%2F&title=OpenBSD%20vs.%20FreeBSD%3A%20What%20Is%20the%20Difference%2C%20Which%20Is%20Best%3F&txt=FreeBSD) 都脱胎于最初的伯克利软件发行版（BSD）。该发行版主要面向服务器，由加州大学伯克利分校（UC Berkeley）在 20 世纪 70 年代末至 90 年代开发。

这两个开源项目都很流行，各有忠实用户，常被视为 Linux 的替代选择。它们有何不同，哪一个更适合你？

## 安装过程：OpenBSD 与 FreeBSD {#安装过程-openbsd-与-freebsd}

两者都提供安装程序，可以在计算机上分区、安装系统，过程与 Linux 发行版类似。不过，装这两个系统的体验大不相同。

![image](https://github.com/FreeBSD-Ask/Translated-articles/assets/10327999/4f8917f3-6b27-4030-ab98-7416822c8dd2)

OpenBSD 假定用户很有计算机经验，安装界面也相对简朴。你要从官网下载安装镜像（和下载 Linux 一样），把它[提取到存储设备](https://www.makeuseof.com/tag/extract-iso-files-linux/)中，然后启动计算机。

计算机启动后，你会看到一个控制台界面。与主流 Linux 发行版不同，OpenBSD 没有图形化安装程序，也没有 live CD。你要从终端运行安装程序，回答键盘类型、区域设置等问题。

万一出错，你唯一能做的就是按 **Ctrl + C**，然后从头再来。这套安装程序很像面向专家的发行版，比如 Arch 或 Gentoo。

接下来，选择要装进系统的“文件集”。开发者建议新手直接用默认设置。然后设置 root 密码，添加其他用户。关键时刻到了：启动新系统。

![image](https://github.com/FreeBSD-Ask/Translated-articles/assets/10327999/3d37befc-ff49-410d-86d0-94a35a74ac1e)

FreeBSD 的安装程序类似，界面更精致，但仍然是文本界面。上世纪 90 年代在 MS-DOS 上装过游戏的人，会觉得这套安装程序很眼熟。

它还会引导你完成 FreeBSD 系统的设置，比如格式化分区（FreeBSD 称之为“slices”）、选择软件、配置网络连接，以及设置用户和时区。

尽管看起来更友好，FreeBSD 的安装程序和 OpenBSD 一样，也假定用户熟悉类 Unix 系统。

与 OpenBSD 相比，FreeBSD 的优势在于安装程序更直观：如果你装过操作系统，不看手册也能装完。

## 用途和应用领域 {#用途和应用领域}

两者都源自 386BSD 项目，而 386BSD 的目的就是把 BSD 源代码移植到 Intel 80386 处理器上。不过，两者面向的市场不同。

Theo De Raadt 在与 NetBSD 的其他开发者多次发生分歧后，创建了 OpenBSD。NetBSD 本身也是 386BSD 的一个分支。

OpenBSD 以注重安全著称。截至 2023 年 9 月，项目官网称，默认安装中很久以来只发现过两个远程漏洞。

上世纪 90 年代互联网繁荣时期，OpenBSD 最初之所以流行，是因为小型 ISP 用二手零件从头搭建路由器和网关。随着互联网服务逐渐集中、走向专业化，专用硬件越来越普遍，但 OpenBSD 仍以强调代码正确性来保持对安全的专注。

OpenBSD 对技术质量的坚持，很可能就是其组件（如 OpenSSH 和 tmux）被移植到其他系统、并在 OpenBSD 生态之外广泛流行的原因。连 Windows 10 和 11 都默认自带 OpenSSH。

而 FreeBSD 虽然开发者侧重服务器用途，却定位为通用系统。

与 OpenBSD 一样，在上世纪 90 年代的互联网繁荣时期，FreeBSD 也是驱动互联网基础设施的流行操作系统。当时，雅虎以广泛依赖 FreeBSD 而闻名；Netflix 的 Open Connect 内容交付网络则处理了许多用户的连续观看会话。

## 文档质量 {#文档质量}

OpenBSD 和 FreeBSD 都为各自的系统维护文档。

![image](https://github.com/FreeBSD-Ask/Translated-articles/assets/10327999/5045b374-f63d-476d-838d-f212e6f7d8fc)

OpenBSD 的文档和它的系统一样，简洁而面向专家。网站外观还停留在上世纪 90 年代，不过 OpenBSD 的发布主题通常很有幽默感。

除了 man 页之外，OpenBSD 还维护着 [“FAQ” 部分](https://redirect.viglink.com/?format=go&jsonp=vglnk_169555659403722&key=eac202ea7a96cf485281d6c4ffa2069e&libId=lmxdwmxz0103es17000ULaqhkd35z&loc=https%3A%2F%2Fwww.makeuseof.com%2Fopenbsd-vs-freebsd-what-is-the-difference%2F&ccpaConsent=1YNY&v=1&opt=true&optExText=false&out=https%3A%2F%2Fwww.openbsd.org%2Ffaq%2Findex.html&ref=https%3A%2F%2Fwww.google.com%2F&title=OpenBSD%20vs.%20FreeBSD%3A%20What%20Is%20the%20Difference%2C%20Which%20Is%20Best%3F&txt=%22FAQ%22%20sections)，它实际上也能当手册用。内容涵盖安装、系统安全等细节。

![image](https://github.com/FreeBSD-Ask/Translated-articles/assets/10327999/7dcb3392-c258-46d9-8985-c714f1c94860)

FreeBSD 的文档更精致。它的 man 页写得很好，但最出色的也许是“[Handbook](https://redirect.viglink.com/?format=go&jsonp=vglnk_169555660350123&key=eac202ea7a96cf485281d6c4ffa2069e&libId=lmxdwmxz0103es17000ULaqhkd35z&loc=https%3A%2F%2Fwww.makeuseof.com%2Fopenbsd-vs-freebsd-what-is-the-difference%2F&ccpaConsent=1YNY&v=1&opt=true&optExText=false&out=https%3A%2F%2Fdocs.freebsd.org%2Fen%2Fbooks%2Fhandbook%2F&ref=https%3A%2F%2Fwww.google.com%2F&title=OpenBSD%20vs.%20FreeBSD%3A%20What%20Is%20the%20Difference%2C%20Which%20Is%20Best%3F&txt=Handbook)”（手册）。内容足够详尽，可供专家查阅；基本概念也讲得够清楚，适合类 Unix 经验不多的新手入门。

在文档质量方面，FreeBSD 胜过 OpenBSD。

## 防火墙实现 {#防火墙实现}

OpenBSD 和 NetBSD 都强调安全性（译注：原文此处误作 NetBSD，按上下文应为 FreeBSD），也都提供防火墙来加强防护。

出于对安全的重视，OpenBSD 项目开发了自己的防火墙程序 Packet Filter（PF）。与其他组件一样，PF 已被广泛移植到其他系统。PF 是 macOS 的一部分，而 macOS 又部分基于 FreeBSD。

FreeBSD 和 OpenBSD 一样，也把 PF 列为主要防火墙之一，此外还提供 IPFW 和 IPFILTER。FreeBSD 手册给 PF 的篇幅最多，但也提醒：移植版与 OpenBSD 的版本有显著差异。

在这两个系统上配置防火墙、让它充当临时路由器，需要花些时间，也要有专业知识。对于决心自己动手做路由器的人，OpenBSD 因其对安全的极端重视而更有优势。

## 桌面环境 {#桌面环境}

OpenBSD 和 NetBSD 主要面向服务器开发，但也能当桌面系统用。

![image](https://github.com/FreeBSD-Ask/Translated-articles/assets/10327999/f5d28a60-db86-4693-99d3-5af922706e2a)

OpenBSD 可以安装 X 服务器和基本的 FVWM 窗口管理器环境。和别的东西一样，它的界面也带着上世纪 90 年代的风格。你还可以通过软件包管理器安装其他桌面环境。

![image](https://github.com/FreeBSD-Ask/Translated-articles/assets/10327999/95846a9f-0233-4c92-b86e-3d756743a80c)

FreeBSD 提供了许多与 Linux 发行版相同的窗口管理器和桌面环境。

在这两个系统上安装图形用户界面（GUI）步骤比较繁琐，和在 Arch 或 Gentoo 上装 GUI 差不多。这方面 FreeBSD 可能更胜一筹，因为你可以直接装 TrueOS、MidnightBSD 这类完整的桌面系统，它们默认就带桌面环境。

## 硬件支持：OpenBSD 与 FreeBSD {#硬件支持-openbsd-与-freebsd}

如果你觉得在 Linux 上 [开源和专有硬件驱动程序的支持](https://www.makeuseof.com/closed-source-vs-open-source-hardware-drivers/) 令人沮丧，那么在 [基于 BSD 的操作系统上](https://www.makeuseof.com/best-bsd-based-operating-systems/)，选择就更少，因为至少在桌面领域，它们比 Linux 小众得多。

和 Linux 一样，最大的难题是显卡和 Wi-Fi。

OpenBSD 支持 AMD 和 Intel 芯片组，但不支持 Radeon，因为厂商没有向开发者提供任何技术资料。不过，可用的 Wi-Fi 驱动很多。

FreeBSD 支持主要显卡厂商的产品，也支持 Wi-Fi。

和许多现代 Linux 发行版一样，X 在这两个系统上几乎不需要配置，甚至完全不用配置。由于主要面向服务器，系统默认运行在控制台模式。连接 Wi-Fi 也比较麻烦，但有线网络通常插上就能用。

## FreeBSD 和 OpenBSD 中的包管理器 {#freebsd-和-openbsd-中的包管理器}

OpenBSD 和 FreeBSD 都提供软件包管理，像现代 Linux 发行版一样简化了软件安装。在这两个系统中，你既可以从源代码编译“ports”，也可以直接快速安装二进制软件包。后一种方式在这两个系统中越来越常见。

![image](https://github.com/FreeBSD-Ask/Translated-articles/assets/10327999/2cda586a-8b75-40b1-bbbc-4c6c5e9222f0)

OpenBSD 使用 `pkg_add` 和 `pkg_info` 程序来安装和搜索软件包。

![image](https://github.com/FreeBSD-Ask/Translated-articles/assets/10327999/7af6923b-163f-4d98-b9a9-3dd5a829a6f4)

FreeBSD 的软件包命令叫“pkg”，所有操作都在一个程序里完成。后一种方式似乎更简单。

## 哪个更安全？OpenBSD 还是 FreeBSD {#哪个更安全-openbsd-还是-freebsd}

OpenBSD 和 FreeBSD 都强调自己重视安全。FreeBSD 是更通用的系统，但可以看出，OpenBSD 在编码和系统设计上非常专注（译注：原文此处误重复为 FreeBSD，按上下文应为 OpenBSD）。真正在意安全的人，可能会选后者。

## 知名度 {#知名度}

选操作系统不该只看流行度，但它确实会影响你找软件、找支持的难易程度。OpenBSD 在开源社区里以坚守安全和发布主题的俏皮风格闻名，而 FreeBSD 似乎有更广泛的支持。

很难准确衡量这两个系统实际用得有多广，但截至 2023 年 9 月，按网页点击量算，FreeBSD 在 [distrowatch.com](https://redirect.viglink.com/?format=go&jsonp=vglnk_169555670553524&key=eac202ea7a96cf485281d6c4ffa2069e&libId=lmxdwmxz0103es17000ULaqhkd35z&loc=https%3A%2F%2Fwww.makeuseof.com%2Fopenbsd-vs-freebsd-what-is-the-difference%2F&ccpaConsent=1YNY&v=1&opt=true&optExText=false&out=https%3A%2F%2Fdistrowatch.com%2F&ref=https%3A%2F%2Fwww.google.com%2F&title=OpenBSD%20vs.%20FreeBSD%3A%20What%20Is%20the%20Difference%2C%20Which%20Is%20Best%3F&txt=distrowatch.com) 上的排名高于 OpenBSD。

## 现在，你可以根据工作的性质选择适合的 BSD {#现在-你可以根据工作的性质选择适合的-bsd}

在 OpenBSD 和 FreeBSD 之间做选择，可能让人发怵，但多半取决于你希望系统有多安全。如果你需要一个安全、坚不可摧的操作系统，最好选 OpenBSD；如果你想要更通用的 BSD 系统，可以选 FreeBSD 或 NetBSD。
