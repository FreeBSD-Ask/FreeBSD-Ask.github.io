+++
title = "BSD 简介"
template = "page.html"
weight = 11
date = 2026-12-15T21:19:08+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/articles/edit/main/jie-shi-bsd.md"
nav_key = "project-articles/jie-shi-bsd"
edit_path = "jie-shi-bsd.md"
updated = "2026-12-15T21:19:08+08:00"
prev = { title = "FreeBSD 虚拟内存系统设计要素", path = "@/project-articles/freebsd-xu-ni-ji-xi-tong-she-ji-yao-su.md" }
next = { title = "桥接过滤器", path = "@/project-articles/filtering-bridges.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 31, 33, 257]
critical_text = "BSD 简介\nBSD 简介 { bsd 简介} 原文：Explaining BSD 摘要 { 摘要} 在开源世界里，“Linux”一词几乎就是“操作系统”的同义词，但它并非唯一的开源 UNIX® 操作系统。 那么奥妙何在？BSD 为何没有获得更高的知名度？本白皮书就这些问题及其他疑问作出解答。 本文全篇将以 这样的形式 标出 BSD 与 Linux 之间的差异。 1. 什么是 BSD？ { 1 什么是 bsd} BSD 是“Berkeley Software Distribution”（伯克利软件发行版）的缩写。它是加利福尼亚大学伯克利分校发布的源代码发行版的名称，这些发行版最初是 AT&T Research UNIX® 操作系统的扩展。若干开源操作系统项目都以这份源代码中名为 4.4BSD Lite 的发布版本为基础。此外，这些项目还包含来自其他开源项目的若干软件包，其中尤以 GNU 项目引人注目。整个操作系统由以下部分组成： BSD 内核，负责进程调度、内存管理、对称多处理（SMP）、设备驱动程序等。 C 库，即系统的基础 API。 BSD C 库基于伯克利的代码，而非 GNU 项目的代码。 各类工具程序，如 shell、文件工具、编译器和链接器。 部分工具源自 GNU 项目，部分则不是。 X Window 系统，负责图形显示。 大多数 BSD 版本所用的 X Window 系统由 X.Or\nBSD 简介 {#bsd-简介}\n摘要 {#摘要}\n1. 什么是 BSD？ {#_1-什么是-bsd}\n2. 什么，真正的 UNIX®？ {#_2-什么-真正的-unix®}\n3. 为什么 BSD 不那么为人所知？ {#_3-为什么-bsd-不那么为人所知}\n4. 比较 BSD 与 Linux {#_4-比较-bsd-与-linux}\n4.1. 谁拥有 BSD？ {#_4-1-谁拥有-bsd}\n4.2. BSD 如何开发与更新？ {#_4-2-bsd-如何开发与更新}\n4.3. BSD 发行版 {#_4-3-bsd-发行版}\n4.4. 有哪些 BSD 版本可用？ {#_4-4-有哪些-bsd-版本可用}\n4.5. BSD 许可证与 GNU 公共许可证有何不同？ {#_4-5-bsd-许可证与-gnu-公共许可证有何不同}\n4.6. 我还需要了解什么？ {#_4-6-我还需要了解什么}\n4.7. 我该用 BSD 还是 Linux？ {#_4-7-我该用-bsd-还是-linux}\n4.8. 谁为 BSD 提供支持、服务与培训？ {#_4-8-谁为-bsd-提供支持、服务与培训}\nFreeBSD 文章\n编辑日志\n目录\nvm-bhyve Wiki\n参与 FreeBSD\n提交者指南\n构建 FreeBSD 基本系统软件包仓库\n使用 FreeBSD 开发产品\nFreeBSD 上的打印服务器（CUPS）\nFreeBSD 虚拟内存系统设计要素\nBSD 简介\n桥接过滤器\n字体与 FreeBSD\n面向 FreeBSD 和 UNIX® 的新用户的简介\nFreeBSD 和固态硬盘\nFreeBSD 许可政策\n面向 Linux® 用户的 FreeBSD 快速入门指南\nFreeBSD 发布工程\nFreeBSD 状态报告流程\nFreeBSD 对闰秒的支持"
+++
# BSD 简介 {#bsd-简介}

- 原文：[Explaining BSD](https://docs.freebsd.org/en/articles/explaining-bsd/)

## 摘要 {#摘要}

在开源世界里，“Linux”一词几乎就是“操作系统”的同义词，但它并非唯一的开源 UNIX® 操作系统。

那么奥妙何在？BSD 为何没有获得更高的知名度？本白皮书就这些问题及其他疑问作出解答。

本文全篇将以*这样的形式*标出 BSD 与 Linux 之间的差异。

---

## 1. 什么是 BSD？ {#_1-什么是-bsd}

BSD 是“Berkeley Software Distribution”（伯克利软件发行版）的缩写。它是加利福尼亚大学伯克利分校发布的源代码发行版的名称，这些发行版最初是 AT&T Research UNIX® 操作系统的扩展。若干开源操作系统项目都以这份源代码中名为 4.4BSD-Lite 的发布版本为基础。此外，这些项目还包含来自其他开源项目的若干软件包，其中尤以 GNU 项目引人注目。整个操作系统由以下部分组成：

- BSD 内核，负责进程调度、内存管理、对称多处理（SMP）、设备驱动程序等。
- C 库，即系统的基础 API。*BSD C 库基于伯克利的代码，而非 GNU 项目的代码。*
- 各类工具程序，如 shell、文件工具、编译器和链接器。*部分工具源自 GNU 项目，部分则不是。*
- X Window 系统，负责图形显示。

  大多数 BSD 版本所用的 X Window 系统由 [X.Org 项目](https://www.X.org/)维护。FreeBSD 允许用户从 Gnome、KDE、Xfce 等多种桌面环境中挑选，也可选用 Openbox、Fluxbox、Awesome 之类的轻量级窗口管理器。

- 许多其他程序与工具。

## 2. 什么，真正的 UNIX®？ {#_2-什么-真正的-unix®}

BSD 操作系统不是克隆品，而是 AT&T Research UNIX® 操作系统的开源衍生品，后者同时也是现代 UNIX® System V 的祖先。这或许会让你感到意外。AT&T 从未将自己的代码作为开源发布，这种事怎么可能发生？

诚然，AT&T UNIX® 并非开源，就版权意义而言，BSD 绝对*不是* UNIX®，但另一方面，AT&T 也从其他项目引入过源代码，尤以加利福尼亚州伯克利的加利福尼亚大学计算机科学研究组（CSRG）为著。自 1976 年起，CSRG 开始以磁带形式发布他们的软件，称之为*伯克利软件发行版*，或 *BSD*。

最初的 BSD 版本主要由用户程序构成，但 CSRG 与国防高级研究计划局（DARPA）签订合同，为其网络 ARPANET 升级通信协议，局面由此骤变。这些新协议被称为*互联网协议*，后来又按其中最重要的协议命名为 *TCP/IP*。首个广泛分发的实现出现于 1982 年，是 4.2BSD 的一部分。

20 世纪 80 年代，一批新的工作站公司相继涌现。许多公司宁愿取得 UNIX® 授权，也不愿自行开发操作系统。尤其是 Sun Microsystems，它取得 UNIX® 授权并实现了 4.2BSD 的一个版本，命名为 SunOS™。当 AT&T 自身获准商业化销售 UNIX® 时，它先推出一个相当简陋的实现，称为 System III，紧接着又推出 System V。System V 的代码库不含网络功能，因此所有实现都加入了来自 BSD 的附加软件，既包括 TCP/IP 软件，也包括 `csh` shell 与 `vi` 编辑器之类的工具。这些增强被统称为*伯克利扩展*。

BSD 磁带含有 AT&T 的源代码，因此需要 UNIX® 源代码许可。到 1990 年，CSRG 的经费行将耗尽，面临解散。组内一些成员决定剔除 AT&T 的专有代码，发布原本属于开源的 BSD 代码。这一构想最终以*网络磁带 2*（Networking Tape 2）的形式实现，通常称为 *Net/2*。Net/2 并非完整的操作系统：约 20% 的内核代码缺失。CSRG 成员之一 William F. Jolitz 补写了缺失的代码，并于 1992 年初以 *386BSD* 之名发布。与此同时，另一批前 CSRG 成员组建了商业公司 Berkeley Software Design Inc.，并发布了名为 BSD/386 的操作系统测试版，该版本基于同一套源代码。这一操作系统的名称后来改为 BSD/OS。

386BSD 从未成为稳定的操作系统。相反，1993 年另有两个项目从中分裂出来：[NetBSD](https://www.NetBSD.org/) 与 [FreeBSD](https://www.FreeBSD.org/)。两个项目最初分道扬镳，原因在于等待 386BSD 改进的耐心不同：NetBSD 的人在年初就动手了，而 FreeBSD 的第一个版本直到年底才就绪。在此期间，代码库的分化已大到难以合并。此外，两个项目的目标也不相同，下文将会说明。1996 年，[OpenBSD](https://www.OpenBSD.org/) 从 NetBSD 分裂出来；2003 年，[DragonFlyBSD](https://www.dragonflybsd.org/) 从 FreeBSD 分裂出来。

## 3. 为什么 BSD 不那么为人所知？ {#_3-为什么-bsd-不那么为人所知}

BSD 相对不为人知，原因有若干：

1. BSD 开发者往往更热衷于打磨代码，而非推广代码。
2. Linux 的声望很大程度上来自 Linux 项目之外的因素，例如媒体，以及为提供 Linux 服务而成立的公司。直到不久前，开源的各个 BSD 还没有这样的拥护者。
3. 1992 年，AT&T 起诉 BSD/386 的供应商 BSDI，指控该产品含有 AT&T 享有版权的代码。此案于 1994 年庭外和解，但诉讼的阴影至今仍然笼罩在人们心头。2000 年 3 月，网上发表的一篇文章声称该诉讼案“最近才告和解”。

   这场诉讼确实澄清了一个细节，即命名问题：20 世纪 80 年代，BSD 被称为“BSD UNIX®”。随着 BSD 中 AT&T 代码的最后一丝痕迹被清除，它也失去了使用 UNIX® 这一名称的权利。因此，你会在书名中看到“the 4.3BSD UNIX® operating system”与“the 4.4BSD operating system”这样的表述。

## 4. 比较 BSD 与 Linux {#_4-比较-bsd-与-linux}

那么，举例来说，Debian Linux 与 FreeBSD 之间的真正差异究竟是什么？对普通用户而言，这种差异小得出人意料：两者都是类 UNIX® 操作系统。两者都由非商业项目开发（当然，这一点并不适用于许多其他 Linux 发行版）。下文将考察 BSD，并将其与 Linux 作比较。以下描述最贴合 FreeBSD，据估计它占 BSD 安装量的 80%，但与 NetBSD、OpenBSD、DragonFlyBSD 相比差异不大。

### 4.1. 谁拥有 BSD？ {#_4-1-谁拥有-bsd}

BSD 不属于任何个人或公司。它由世界各地一支技术精深、全心投入的贡献者社群创建并分发。BSD 的某些组件本身就是开源项目，由不同的项目维护者管理。

### 4.2. BSD 如何开发与更新？ {#_4-2-bsd-如何开发与更新}

BSD 内核依照开源开发模式进行开发与更新。每个项目都维护一份可公开访问的*源代码树*，其中包含该项目的全部源文件，包括文档及其他附带文件。用户可以取得任何版本的完整副本。

全世界有大量开发者为改进 BSD 做出贡献。他们分为三类：

- 编写代码或文档的人称为*贡献者*。他们无权直接向源代码树提交（添加代码）。要让代码进入系统，须由注册开发者审核并签入，这类开发者称为*提交者*。
- 拥有源代码树写权限的开发者称为*提交者*。要成为提交者，个人必须在其活跃的领域展现出相应能力。

  提交者在向源代码树提交改动之前是否需要取得授权，由个人自行斟酌。一般而言，经验丰富的提交者可直接做出明显正确的改动，无需取得共识。例如，文档项目的提交者可以不经过审核就修正排版或语法错误。反之，做出影响深远或复杂改动的开发者，应当在提交前先送审。极端情况下，身兼首席架构师等职务的核心团队成员可以命令将改动从树中移除，这一过程称为*撤销*。所有提交者都会收到描述每一次提交的邮件，因此无法暗中提交。

- FreeBSD 与 NetBSD 各有一个负责管理项目的*核心团队*。核心团队在项目发展过程中形成，其角色并不总有明确的界定。核心团队成员不必是开发者，尽管通常如此。核心团队的规则因项目而异，但总体而言，他们在项目方向上比非核心团队成员更有话语权。

这一安排与 Linux 有若干不同之处：

1. 没有任何一个人控制系统的内容。实际上，这一差异被高估了，因为首席架构师可以要求撤销代码，何况在 Linux 项目中也有若干人被允许做出改动。
2. 另一方面，确实*存在*一个中心仓库，可在一处找到整个操作系统的全部源代码，包括所有旧版本。
3. BSD 项目维护的是整个“操作系统”，而不只是内核。这一区分只在很小的程度上有意义：无论 BSD 还是 Linux，缺少应用程序都派不上用场。BSD 下使用的应用程序往往与 Linux 下使用的应用程序相同。
4. 由于对单一 Git 源代码树实行规范化维护，BSD 的开发过程清晰明了，并且可以按版本号或日期访问系统的任一版本。Git 还支持对系统做增量更新：例如，FreeBSD 仓库每天更新约 100 次。这些改动大多很小。

### 4.3. BSD 发行版 {#_4-3-bsd-发行版}

FreeBSD、NetBSD 与 OpenBSD 以三种不同的“发行版”提供系统。与 Linux 一样，这些发行版会被分配一个编号，如 1.4.1 或 3.5。此外，版本号还带有一个后缀，用以表明其用途：

1. 系统的开发版本称为 *CURRENT*。FreeBSD 会为 CURRENT 分配编号，例如 FreeBSD 5.0-CURRENT。NetBSD 的命名方式略有不同，它在末尾附加一个单字母后缀，以表示内部接口的变化，例如 NetBSD 1.4.3G。OpenBSD 不分配编号（“OpenBSD-current”）。系统上所有新的开发工作都进入这一分支。
2. 各项目按固定间隔发布系统的 *RELEASE* 版本，每年两到四次，以 CD-ROM 形式提供，并可从 FTP 站点免费下载，例如 OpenBSD 2.6-RELEASE 或 NetBSD 1.4-RELEASE。RELEASE 版本面向最终用户，是系统的常规版本。NetBSD 还提供带第三位数字的*补丁发行版*，例如 NetBSD 1.4.2。
3. RELEASE 版本中发现的缺陷会被修复，修复内容加入 Git 树。在 FreeBSD 中，由此得到的版本称为 *STABLE* 版本；而在 NetBSD 与 OpenBSD 中，它仍称为 RELEASE 版本。较小的新特性在 CURRENT 分支经过一段时间测试后，也可加入这一分支。安全修复及其他重要缺陷修复同样会应用到所有受支持的 RELEASE 版本。

*相比之下，Linux 维护两棵独立的代码树：稳定版本与开发版本。稳定版本的小版本号为偶数，如 2.0、2.2 或 2.4。开发版本的小版本号为奇数，如 2.1、2.3 或 2.5。无论哪种情况，编号之后还有一个数字，用以指明确切的发行版本。此外，各发行商都会加入自己的用户空间程序与工具，因此发行版的名称也很重要。各发行商也会为发行版分配版本号，所以完整的描述可能类似“TurboLinux 6.0，内核 2.2.14”。*

### 4.4. 有哪些 BSD 版本可用？ {#_4-4-有哪些-bsd-版本可用}

与众多的 Linux 发行版不同，主要的开源 BSD 只有四个。每个 BSD 项目都维护自己的源代码树和内核。不过在实践中，各项目的用户空间代码之间的分歧似乎少于 Linux 中的情况。

要归类各项目的目标并不容易：这些差异非常主观。大体而言，

- FreeBSD 追求高性能与最终用户的易用性，深受网页内容提供商的青睐。它可运行在[多种平台](https://www.FreeBSD.org/platforms/)上，用户数量显著多于其他项目。
- NetBSD 追求最大程度的可移植性：“它当然能运行 NetBSD”。它可运行在从掌上电脑到大型服务器的各种机器上，甚至曾用于 NASA 的太空任务。要在老旧的非 Intel® 硬件上运行，它可谓格外合适的选择。
- OpenBSD 追求安全性与代码纯净：它把开源理念与严格的代码审查结合起来，打造出可证明其正确性的系统，因而成为银行、证券交易所与美国政府部门等重视安全的机构的选择。与 NetBSD 一样，它可运行在多种平台上。
- DragonFlyBSD 追求的是高性能与可扩展性，适用范围从单节点 UP 系统直到大规模集群系统。DragonFlyBSD 有几项长期技术目标，但重点在于提供易于理解、维护和开发的、支持 SMP 的基础设施。

此外还有两个不开源的 BSD UNIX® 操作系统，即 BSD/OS 与 Apple 的 Mac OS® X：

- BSD/OS 是 4.4BSD 衍生品中最古老的一个。它并非开源，但可以以相对低廉的价格获得源代码许可。它在许多方面与 FreeBSD 相似。Wind River Systems 收购 BSDi 两年后，BSD/OS 作为独立产品未能存续。Wind River 或许仍提供支持与源代码，但所有新的开发都集中在 VxWorks 嵌入式操作系统上。
- [Mac OS® X](https://www.apple.com/os/macos/) 是 Apple® Mac® 系列所用操作系统的最新版本。该操作系统的 BSD 核心 [Darwin](https://www.operating-system.org/betriebssystem/_english/bs-darwin.htm) 是一个功能完备的开源操作系统，可用于 x86 与 PPC 计算机。不过，Aqua/Quartz 图形系统以及 Mac OS® X 的许多其他专有部分仍保持闭源。若干 Darwin 开发者同时也是 FreeBSD 提交者，反之亦然。

### 4.5. BSD 许可证与 GNU 公共许可证有何不同？ {#_4-5-bsd-许可证与-gnu-公共许可证有何不同}

Linux 依 [GNU 通用公共许可证](https://www.gnu.org/licenses/old-licenses/gpl-2.0.html)（GPL）发布，该许可证旨在消除闭源软件。具体而言，依 GPL 发布的产品的任何衍生作品，一经请求也必须附带源代码。相比之下，[BSD 许可证](https://opensource.org/license/BSD-2-Clause)的限制更少：允许仅以二进制形式分发。这对嵌入式应用格外有吸引力。

### 4.6. 我还需要了解什么？ {#_4-6-我还需要了解什么}

由于面向 BSD 的应用程序少于 Linux，BSD 开发者制作了 Linux 兼容包，使 Linux 程序能够在 BSD 下运行。该包既包含为正确执行 Linux 系统调用而对内核所做的修改，也包含 C 库之类的 Linux 兼容文件。同一个 Linux 应用程序运行在 Linux 机器上与运行在速度相当的 BSD 机器上，执行速度并无明显差异。

BSD 具有“全部出自同一供应商”的特性，这意味着升级处理起来往往比 Linux 容易得多。BSD 通过为早期库版本提供兼容模块来处理库版本升级，因此几年前的二进制文件也能顺利运行。

### 4.7. 我该用 BSD 还是 Linux？ {#_4-7-我该用-bsd-还是-linux}

这一切在实践中意味着什么？谁该用 BSD，谁该用 Linux？

这个问题很难回答。以下是一些参考准则：

- “没坏就别修”：如果你已在用某个开源操作系统，并且用得满意，那大概没有充分的理由更换。
- BSD 系统，特别是 FreeBSD，性能可能明显高于 Linux。但这并非普遍成立。在许多情况下，性能几乎没有差异，甚至根本没有差异。某些情况下，Linux 的性能可能优于 FreeBSD。
- 总体而言，BSD 系统在可靠性方面口碑更好，这主要归功于更为成熟的代码库。
- BSD 项目在文档的质量与完整性方面口碑更好。各文档项目力求提供持续更新、涵盖多种语言并覆盖系统各个方面的文档。
- BSD 许可证可能比 GPL 更具吸引力。
- BSD 可以执行大多数 Linux 二进制文件，而 Linux 无法执行 BSD 二进制文件。许多 BSD 实现还能执行来自其他类 UNIX® 系统的二进制文件。因此，从其他系统迁移过来，BSD 提供的路径可能比 Linux 更容易。

### 4.8. 谁为 BSD 提供支持、服务与培训？ {#_4-8-谁为-bsd-提供支持、服务与培训}

每个项目都有一份可供雇用的顾问名单：[FreeBSD](https://www.FreeBSD.org/commercial/consult_bycat/)、[NetBSD](https://www.netbsd.org/gallery/consultants.html) 与 [OpenBSD](https://www.openbsd.org/support.html)。
