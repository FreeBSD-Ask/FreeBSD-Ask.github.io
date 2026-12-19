+++
title = "FreeBSD 常见问题解答"
template = "page.html"
weight = 2
date = 2026-12-15T21:02:37+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/book/edit/main/freebsd-chang-jian-wen-ti-jie-da/freebsd-chang-jian-wen-ti-jie-da.md"
nav_key = "shu-ji/freebsd-chang-jian-wen-ti-jie-da/freebsd-chang-jian-wen-ti-jie-da"
edit_path = "freebsd-chang-jian-wen-ti-jie-da/freebsd-chang-jian-wen-ti-jie-da.md"
updated = "2026-12-15T21:02:37+08:00"
prev = { title = "book", path = "@/shu-ji/_index.md" }
font_preload = [5, 6, 7, 8, 9, 13, 27, 28, 29, 30, 31, 257]
critical_text = "FreeBSD 常见问题解答\nFreeBSD 常见问题解答 { freebsd 常见问题解答} 商标 { 商标} FreeBSD 是 FreeBSD 基金会的注册商标。 IEEE、POSIX 和 802 是电气电子工程师学会（Institute of Electrical and Electronics Engineers, Inc.）在美国的注册商标。 Linux 是 Linus Torvalds 的注册商标。 Microsoft、IntelliMouse、MS DOS、Outlook、Windows、Windows Media 和 Windows NT 是 Microsoft Corporation 在美国和/或其他国家的注册商标或商标。 NetBSD 是 NetBSD 基金会的注册商标。 制造商和销售商常用某些名称来区分各自的产品，这些名称均被视为商标。当这些名称出现在本文档中，且 FreeBSD 项目知悉相关商标主张时，名称后会附上“™”或“®”符号。 摘要 { 摘要} 这是 FreeBSD 的常见问题解答（FAQ）。我们已尽一切努力让这份 FAQ 提供尽可能多的信息。 1. 介绍 { 1 介绍} 欢迎来到 FreeBSD 的世界！本节将全面介绍 FreeBSD 是什么、它的起源、目标、使用场景，以及它背后的社区。 你可以了解它名字的由来，学习如何为这个项目做贡献，并在开源操作系统的背景下探索 Free\nFreeBSD 常见问题解答 {#freebsd-常见问题解答}\n商标 {#商标}\n摘要 {#摘要}\n1. 介绍 {#_1-介绍}\n1.1. 什么是 FreeBSD？ {#_1-1-什么是-freebsd}\n1.2. 为什么叫 FreeBSD？ {#_1-2-为什么叫-freebsd}\n1.3. FreeBSD 项目的目标是什么？ {#_1-3-freebsd-项目的目标是什么}\n1.4. FreeBSD 适合哪些使用场景？ {#_1-4-freebsd-适合哪些使用场景}\n1.5. 谁负责 FreeBSD？ {#_1-5-谁负责-freebsd}\n1.6. 如何为 FreeBSD 做贡献？我能帮上什么忙？ {#_1-6-如何为-freebsd-做贡献-我能帮上什么忙}\n1.7. FreeBSD 许可证有什么限制吗？ {#_1-7-freebsd-许可证有什么限制吗}\n1.8. FreeBSD 能替代我当前的操作系统吗？ {#_1-8-freebsd-能替代我当前的操作系统吗}\n1.9. FreeBSD 能运行流行的开源软件吗？ {#_1-9-freebsd-能运行流行的开源软件吗}\n1.10. 如何在 FreeBSD 中安装软件？ {#_1-10-如何在-freebsd-中安装软件}\n1.11. FreeBSD、NetBSD、OpenBSD 和其他开源 BSD 操作系统有什么区别？ {#_1-11-freebsd、netbsd、openbsd-和其他开源-bsd-操作系统有什么区别}\n1.12. FreeBSD 是 Linux® 发行版吗？ {#_1-12-freebsd-是-linux®-发行版吗}\n1.13. 可以在 FreeBSD 上运行 Linux 程序吗？ {#_1-13-可以在-freebsd-上运行-linux-程序吗}\n2. 安装 FreeBSD {#_2-安装-freebsd}\n2.1. 我在哪里可以获取 FreeBSD？ {#_2-1-我在哪里可以获取-freebsd}\n2.2. 安装 FreeBSD 的说明在哪里？ {#_2-2-安装-freebsd-的说明在哪里}\n2.3. 什么是 FreeBSD-CURRENT？ {#_2-3-什么是-freebsd-current}\n2.4. 什么是 FreeBSD-STABLE？ {#_2-4-什么是-freebsd-stable}\n2.5. FreeBSD 什么时候发布？ {#_2-5-freebsd-什么时候发布}\n2.6. FreeBSD 快照什么时候制作？ {#_2-6-freebsd-快照什么时候制作}\n2.7. 有没有执行安装后配置任务的工具？ {#_2-7-有没有执行安装后配置任务的工具}\n2.8. 如何在 FreeBSD 中搜索要安装的软件？ {#_2-8-如何在-freebsd-中搜索要安装的软件}\n2.9. 为什么我的 FreeBSD 系统拿不到最新的软件包？ {#_2-9-为什么我的-freebsd-系统拿不到最新的软件包}\n3. 硬件 {#_3-硬件}\n3.1. FreeBSD 支持哪些架构？ {#_3-1-freebsd-支持哪些架构}\n3.2. FreeBSD 支持多大内存？ {#_3-2-freebsd-支持多大内存}\n3.3. FreeBSD 支持多少个处理器？ {#_3-3-freebsd-支持多少个处理器}\n3.4. FreeBSD 支持哪些显卡？ {#_3-4-freebsd-支持哪些显卡}\n3.5. FreeBSD 支持哪些无线网卡？ {#_3-5-freebsd-支持哪些无线网卡}\n3.6. FreeBSD 支持 10 千兆以太网网卡吗？ {#_3-6-freebsd-支持-10-千兆以太网网卡吗}\n4. 文档与支持 {#_4-文档与支持}\n4.1. 有哪些关于 FreeBSD 的好书？ {#_4-1-有哪些关于-freebsd-的好书}\n4.2. 在哪里可以获得商业性的 FreeBSD 培训和支持？ {#_4-2-在哪里可以获得商业性的-freebsd-培训和支持}\n4.3. 如何进一步了解 FreeBSD 的内部结构？ {#_4-3-如何进一步了解-freebsd-的内部结构}\n4.4. 在 FreeBSD 系统中如何寻求帮助？ {#_4-4-在-freebsd-系统中如何寻求帮助}\n5. 社区问题 {#_5-社区问题}\n5.1. 有 FreeBSD 的 IRC（互联网中继聊天）频道吗？ {#_5-1-有-freebsd-的-irc-互联网中继聊天-频道吗}\n5.2. 有讨论 FreeBSD 的 Web 论坛吗？ {#_5-2-有讨论-freebsd-的-web-论坛吗}\n5.3. 在哪里可以找到 FreeBSD 邮件列表的信息？ {#_5-3-在哪里可以找到-freebsd-邮件列表的信息}\n6. 其他问题 {#_6-其他问题}\n6.1. 为什么 `/bin/sh` 如此精简？FreeBSD 为什么不使用 bash 或其他 shell？ {#_6-1-为什么-bin-sh-如此精简-freebsd-为什么不使用-bash-或其他-shell}\n6.2. 如何在 sh 和 csh 中使用删除键？ {#_6-2-如何在-sh-和-csh-中使用删除键}\n6.3. 我忘记了 root 密码！怎么办？ {#_6-3-我忘记了-root-密码-怎么办}\n6.4. 我在 rc.conf 或其他启动文件中出了错，现在因为文件系统是只读的而无法编辑。该怎么办？ {#_6-4-我在-rc-conf-或其他启动文件中出了错-现在因为文件系统是只读的而无法编辑。该怎么办}\n6.5. 有多少空闲内存？ {#_6-5-有多少空闲内存}\n6.6. 我的时间不对，如何更改时区？ {#_6-6-我的时间不对-如何更改时区}\n6.7. 即使计算机还有空闲内存，FreeBSD 仍使用大量交换空间，为什么？ {#_6-7-即使计算机还有空闲内存-freebsd-仍使用大量交换空间-为什么}\n6.8. 为什么即使运行的程序很少，top 显示的空闲内存也很少？ {#_6-8-为什么即使运行的程序很少-top-显示的空闲内存也很少}\n6.9. 那个可爱的小红家伙叫什么名字？ {#_6-9-那个可爱的小红家伙叫什么名字}\n6.10. 我可以使用 BSD 守护进程的图像吗？ {#_6-10-我可以使用-bsd-守护进程的图像吗}\n6.11. 为什么我要关心自行车棚刷什么颜色？ {#_6-11-为什么我要关心自行车棚刷什么颜色}\n7. 致谢 {#_7-致谢}\nbook\nFreeBSD 常见问题解答"
+++
# FreeBSD 常见问题解答 {#freebsd-常见问题解答}

## 商标 {#商标}

FreeBSD 是 FreeBSD 基金会的注册商标。

IEEE、POSIX 和 802 是电气电子工程师学会（Institute of Electrical and Electronics Engineers, Inc.）在美国的注册商标。

Linux 是 Linus Torvalds 的注册商标。

Microsoft、IntelliMouse、MS-DOS、Outlook、Windows、Windows Media 和 Windows NT 是 Microsoft Corporation 在美国和/或其他国家的注册商标或商标。

NetBSD 是 NetBSD 基金会的注册商标。

制造商和销售商常用某些名称来区分各自的产品，这些名称均被视为商标。当这些名称出现在本文档中，且 FreeBSD 项目知悉相关商标主张时，名称后会附上“™”或“®”符号。

## 摘要 {#摘要}

这是 FreeBSD 的常见问题解答（FAQ）。我们已尽一切努力让这份 FAQ 提供尽可能多的信息。

## 1. 介绍 {#_1-介绍}

欢迎来到 FreeBSD 的世界！本节将全面介绍 FreeBSD 是什么、它的起源、目标、使用场景，以及它背后的社区。

你可以了解它名字的由来，学习如何为这个项目做贡献，并在开源操作系统的背景下探索 FreeBSD 丰富的生态系统。

### 1.1. 什么是 FreeBSD？ {#_1-1-什么是-freebsd}

FreeBSD 是一款多用途的开源类 UNIX® 操作系统，以出色的稳定性、安全性和性能著称。它由一个专注的志愿者社区开发，基于伯克利软件发行版（BSD）UNIX 操作系统。

FreeBSD 提供强大且可定制的环境，适用于从服务器、嵌入式系统到桌面和网络设备的各种应用。它坚守开源原则，确保开发过程透明且协作，因而成为追求可靠且高度可适配操作系统的用户的可信之选。

### 1.2. 为什么叫 FreeBSD？ {#_1-2-为什么叫-freebsd}

“FreeBSD”这个名字源于伯克利软件发行版（BSD）UNIX 操作系统，后者因对开源软件世界的贡献而闻名。FreeBSD 中的“Free”体现了它对自由及开源软件原则的坚守，赋予用户研究、修改和分发代码的自由。

值得一提的是，这里的“free”有两种含义：一是“免费”，二是“随心所欲”。

### 1.3. FreeBSD 项目的目标是什么？ {#_1-3-freebsd-项目的目标是什么}

FreeBSD 项目的目标清晰而坚定：提供一个高质量的开源类 UNIX 操作系统，在性能、安全性和稳定性方面表现优异。

它旨在提供一个多用途平台，满足从服务器、工作站到嵌入式系统乃至更广泛领域的计算需求。FreeBSD 的开发秉持坚定的开源原则，营造协作环境，全球开发者社区的贡献共同塑造并完善这一操作系统。正是对质量、自由和可靠性的执着，让 FreeBSD 与众不同，并推动它作为开源项目不断取得成功。

### 1.4. FreeBSD 适合哪些使用场景？ {#_1-4-freebsd-适合哪些使用场景}

FreeBSD 是一款多用途操作系统，在多种场景中表现出色。它尤其适合服务器环境：凭借稳定性和性能，它成为 Web 托管、数据库和网络应用的热门选择。FreeBSD 强大的安全功能也使它成为防火墙与安全设备部署的有力候选。除服务器之外，FreeBSD 还可以按需定制，用于嵌入式系统和游戏主机等专用环境。适应性、可靠性和开源属性，使 FreeBSD 成为满足各种计算需求的颇具吸引力的选择。

### 1.5. 谁负责 FreeBSD？ {#_1-5-谁负责-freebsd}

FreeBSD 是一个社区驱动的开源项目，结构去中心化。它的开发与维护由全球专注的志愿者、开发者和组织共同承担，他们协作增强并扩展这一操作系统。

FreeBSD 项目的关键决策，例如项目的整体方向、谁有权向源代码树添加代码，均由选举产生的九人核心团队做出。

这种协作、社区驱动的方式，一直是 FreeBSD 作为可靠健壮的类 UNIX 操作系统取得成功并长久发展的根本。

### 1.6. 如何为 FreeBSD 做贡献？我能帮上什么忙？ {#_1-6-如何为-freebsd-做贡献-我能帮上什么忙}

我们接受各类贡献：文档、代码，甚至艺术作品。具体做法请参见[《为 FreeBSD 做贡献》](https://docs.freebsd.org/en/articles/contributing/)一文。

感谢你有这份心意！

### 1.7. FreeBSD 许可证有什么限制吗？ {#_1-7-freebsd-许可证有什么限制吗}

FreeBSD 依据 [BSD 许可证](https://www.freebsd.org/copyright/freebsd-license/)分发，该许可证以宽松著称。

它对 FreeBSD 的使用方式限制极少：

* 不得声称这份代码是你写的。
* 如果它出了问题，不得起诉我们。
* 不得移除或修改许可证。

该许可证意味着你可以自由修改、分发甚至出售 FreeBSD，而**无需将你的修改作为开源发布**。但仍有一些最低限度的条件，例如分发 FreeBSD 时保留原始版权声明和免责声明。总体而言，BSD 许可证提供了高度的自由与灵活性，使 FreeBSD 成为各类应用和项目颇具吸引力的选择。

不过，源代码树中属于 [GNU 通用公共许可证（GPL）](https://www.freebsd.org/copyright/COPYING)或 [GNU 库通用公共许可证（LGPL）](https://www.freebsd.org/copyright/COPYING.LIB)的代码附带的条件略多一些，至少在强制开放访问这一点上如此，而通常的许可证恰恰相反。

### 1.8. FreeBSD 能替代我当前的操作系统吗？ {#_1-8-freebsd-能替代我当前的操作系统吗}

对许多用户和管理员来说，答案是肯定的。但这个问题远没有那么简单。

FreeBSD 是一款强大且多用途的操作系统，可以根据用户和管理员的具体需求，替代许多其他操作系统，或与之共存。不过，FreeBSD 能否替代你当前的操作系统，取决于你的硬件、软件需求以及对 FreeBSD 的熟悉程度。

它提供了健壮且功能丰富的替代方案，但在决定切换之前，务必评估你的具体使用场景和兼容性要求。

如果某个应用程序只在某一种操作系统上提供，那么该操作系统就无法被简单地替代。

从其他类 UNIX 环境迁移到 FreeBSD 的用户会发现 FreeBSD 与之相似。而非 UNIX 用户，例如 Windows® 用户，则应预期需要额外花些时间学习 UNIX 的工作方式。

### 1.9. FreeBSD 能运行流行的开源软件吗？ {#_1-9-freebsd-能运行流行的开源软件吗}

能，FreeBSD 非常适合运行流行的开源软件。它与大量应用程序和库兼容，因此对于那些希望部署和使用开源软件包的用户来说是个不错的选择。FreeBSD 提供健壮稳定的环境，支持开源社区常用的各种编程语言、数据库、Web 服务器和其他软件。它的 Ports 和软件包系统简化了这类软件的安装与管理，让用户可以轻松获取并运行自己喜欢的开源工具和应用程序，几乎毫无麻烦。

### 1.10. 如何在 FreeBSD 中安装软件？ {#_1-10-如何在-freebsd-中安装软件}

FreeBSD 提供多种软件安装方式。最常见的方式之一是使用内置的 [pkg(8)](https://man.freebsd.org/cgi/man.cgi?query=pkg&sektion=8&format=html) 包管理器，它会获取并安装预构建的二进制软件包，从而简化安装过程。另一种方式是通过 [ports(7)](https://man.freebsd.org/cgi/man.cgi?query=ports&sektion=7&format=html) 集合从源代码编译并安装软件，这种方式灵活且可定制。

FreeBSD 的文档对两种方式都给出了详细指引，确保用户能轻松用所需软件扩展系统功能。

### 1.11. FreeBSD、NetBSD、OpenBSD 和其他开源 BSD 操作系统有什么区别？ {#_1-11-freebsd、netbsd、openbsd-和其他开源-bsd-操作系统有什么区别}

FreeBSD、NetBSD、OpenBSD 和 DragonFly BSD 都属于开源 BSD 家族，共享类 UNIX 基础，但各自有独特的侧重点和优先级。这些差异反映了各个项目独有的目标；它们虽有相似之处，但各自的特长与侧重点契合 BSD 生态系统中不同的使用场景和偏好。

### 1.12. FreeBSD 是 Linux® 发行版吗？ {#_1-12-freebsd-是-linux®-发行版吗}

不是，FreeBSD **不是** Linux 发行版。

FreeBSD 和 Linux 都是类 UNIX 操作系统，有许多相似之处，但两者内核不同。Linux 使用 Linux 内核，而 FreeBSD 使用基于伯克利软件发行版（BSD）UNIX 操作系统的 FreeBSD 内核。

FreeBSD 和 Linux 各有独立的开发社区、发布周期和系统架构，因此是彼此独立的操作系统。

与 Linux 发行版相比，FreeBSD 有自己的优势，包括不同的许可证模式、系统设计和用户空间工具。

### 1.13. 可以在 FreeBSD 上运行 Linux 程序吗？ {#_1-13-可以在-freebsd-上运行-linux-程序吗}

可以。FreeBSD 提供了名为 *linuxulator* 的兼容层（[linux(4)](https://man.freebsd.org/cgi/man.cgi?query=linux&sektion=4&format=html)），使许多 Linux 程序能在 FreeBSD 上运行。借助该特性，无需专门的 Linux 环境即可运行各类 Linux 二进制程序。

不过需要注意的是，许多广泛使用的开源软件**都有原生 FreeBSD 版本**，可通过 Ports 和软件包系统获取。

## 2. 安装 FreeBSD {#_2-安装-freebsd}

安装 FreeBSD 是发挥这款强大开源操作系统能力的第一步。本节提供获取 FreeBSD 的基本信息、详细的安装说明，并介绍 FreeBSD-CURRENT 与 FreeBSD-STABLE 等概念。此外还讨论发布与快照的时间安排、安装后配置工具、软件包搜索方法，并解答关于软件包更新的常见问题。

### 2.1. 我在哪里可以获取 FreeBSD？ {#_2-1-我在哪里可以获取-freebsd}

可以从 [FreeBSD 官方网站](https://www.freebsd.org/where/)免费下载 FreeBSD。

此外，FreeBSD 还可能通过各镜像站点提供，确保全球用户都能获取。[官方网站](https://www.freebsd.org/where/)是获取最新 FreeBSD 版本和更新最主要、最可靠的来源，是开始 FreeBSD 之旅的理想起点。

### 2.2. 安装 FreeBSD 的说明在哪里？ {#_2-2-安装-freebsd-的说明在哪里}

安装说明见[《FreeBSD 手册》中的“安装 FreeBSD”章节](https://docs.freebsd.org/en/books/handbook/bsdinstall/)。

### 2.3. 什么是 FreeBSD-CURRENT？ {#_2-3-什么是-freebsd-current}

FreeBSD-CURRENT 是 FreeBSD 操作系统的开发分支。它是 FreeBSD 最前沿的版本，活跃的开发工作在此展开。

它汇集了最新特性、改进和实验性更改，但其稳定性可能不如 FreeBSD-STABLE 或正式发布版本。

FreeBSD-CURRENT 为希望参与塑造 FreeBSD 未来、站在开发前沿的开发者与爱好者提供了平台；不过它偶尔会经历重大变化，**不建议用于生产系统**。

### 2.4. 什么是 FreeBSD-STABLE？ {#_2-4-什么是-freebsd-stable}

FreeBSD-STABLE 是比 CURRENT 更稳定的开发分支。其中的代码在合并到 RELEASE 分支之前还要经过进一步测试与完善。对于希望跟进 FreeBSD 开发、但又偏好比 CURRENT 更稳定环境的用户，STABLE 是合适的选择。

### 2.5. FreeBSD 什么时候发布？ {#_2-5-freebsd-什么时候发布}

发布工程团队 [re@FreeBSD.org](mailto:re@FreeBSD.org) 平均约每 18 个月发布一个新的主版本，每 8 个月左右发布一个新的次版本。发布日期会提前公布，以便参与系统开发的人员知道各自的项目需要在何时完成并测试。每次发布前都会有一段测试期，以确保新增功能不会损害发布的稳定性。

### 2.6. FreeBSD 快照什么时候制作？ {#_2-6-freebsd-快照什么时候制作}

FreeBSD 通常会为所有活跃开发的分支定期生成快照。这些快照记录了 FreeBSD 源代码及相关二进制软件包在某一时刻的状态。快照的生成频率可能有所不同，常见的是每周或每两周一次。这些快照让用户有机会获取 FreeBSD 的最新开发成果和变更，从而跟上项目的进展。

### 2.7. 有没有执行安装后配置任务的工具？ {#_2-7-有没有执行安装后配置任务的工具}

有。[bsdconfig(8)](https://man.freebsd.org/cgi/man.cgi?query=bsdconfig&sektion=8&format=html) 提供了一个友好界面，用于配置 FreeBSD 安装后的设置。

### 2.8. 如何在 FreeBSD 中搜索要安装的软件？ {#_2-8-如何在-freebsd-中搜索要安装的软件}

借助内置的 [pkg(8)](https://man.freebsd.org/cgi/man.cgi?query=pkg&sektion=8&format=html) 包管理器和 `pkg search` 命令，在 FreeBSD 中搜索要安装的软件变得很简单。

用户可以用该命令按关键字、软件包名称或描述搜索可用的软件包。这一功能帮助用户在庞大的 FreeBSD Ports 和软件包集合中快速找到所需软件，简化了向 FreeBSD 系统添加新应用和工具的过程。

### 2.9. 为什么我的 FreeBSD 系统拿不到最新的软件包？ {#_2-9-为什么我的-freebsd-系统拿不到最新的软件包}

FreeBSD 中最新软件包能否获取，受多种因素影响，包括软件包仓库的更新频率以及所使用的 FreeBSD 具体版本。

还应补充一点：FreeBSD Ports 有两个分支。更新最频繁的叫 `latest`，最稳定的叫 `quarterly`。要使用最新软件包，需要配置 `latest` 分支。分支的配置方法见[《FreeBSD 手册》的 Ports 章节](https://docs.freebsd.org/en/books/handbook/ports/)。

## 3. 硬件 {#_3-硬件}

硬件一节探讨 FreeBSD 与各种硬件配置的兼容性。内容涵盖支持的架构、最大内存容量、处理器可扩展性、显卡兼容性、Wi-Fi 网卡支持以及对 10 千兆以太网网卡的支持。无论你计划在服务器、工作站还是专用硬件上部署 FreeBSD，本节都会介绍 FreeBSD 的能力与限制，为硬件选型和配置提供参考。

### 3.1. FreeBSD 支持哪些架构？ {#_3-1-freebsd-支持哪些架构}

FreeBSD 支持的架构种类丰富，是适应多种硬件环境的灵活选择。兼容范围包括 `amd64`、`arm64`、`riscv` 等架构。

完整列表见[平台页面](https://www.freebsd.org/platforms/)。

### 3.2. FreeBSD 支持多大内存？ {#_3-2-freebsd-支持多大内存}

作为操作系统，FreeBSD 通常支持与其所运行平台相同容量的物理内存（RAM）。请注意，不同平台的内存上限不同。

例如，`amd64` 平台最高支持 4 TB 物理内存。

### 3.3. FreeBSD 支持多少个处理器？ {#_3-3-freebsd-支持多少个处理器}

FreeBSD 对处理器的支持因架构而异。在 amd64 和 arm64 系统上，FreeBSD 可高效利用最多 1024 个处理器。对于基于 powerpc 的系统，FreeBSD 最多支持 256 个处理器；在 risc-v 系统上，最多可有效利用 16 个处理器。

### 3.4. FreeBSD 支持哪些显卡？ {#_3-4-freebsd-支持哪些显卡}

Intel®、AMD® 和 NVIDIA® 等主流显卡厂商都得到良好支持。

在 FreeBSD Wiki 上可以找到 [Intel](https://wiki.freebsd.org/Graphics/Intel-GPU-Matrix) 和 [AMD](https://wiki.freebsd.org/Graphics/AMD-GPU-Matrix) 的受支持显卡列表。

### 3.5. FreeBSD 支持哪些无线网卡？ {#_3-5-freebsd-支持哪些无线网卡}

截至 2025 年，这一领域变化很快，建议查阅你所选[发行版](https://www.freebsd.org/releases/)的硬件兼容性列表。

已知在 FreeBSD 上运行良好的 PCIe Wi-Fi 设备包括：

* 由 [iwlwifi(4)](https://man.freebsd.org/cgi/man.cgi?query=iwlwifi&sektion=4&format=html) 支持的 Intel 芯片组设备（自 FreeBSD 14.3 起支持高速率）
* Realtek RTL8188CE Mini PCIe

已知在 FreeBSD 上运行良好的 USB Wi-Fi 设备包括：

* RT5370 USB 无线网卡（支持 hostap 模式）
* TP-Link TL-WDN3200（RT5592，[if_run(4)](https://man.freebsd.org/cgi/man.cgi?query=if_run&sektion=4&format=html)）
* TP-Link TL-WN725N v2（RTL8188EU，[rtwn(4)](https://man.freebsd.org/cgi/man.cgi?query=rtwn&sektion=4&format=html)）
* TP-Link Archer T4U（RTL8812AU，[rtwn(4)](https://man.freebsd.org/cgi/man.cgi?query=rtwn&sektion=4&format=html)）
* D-Link DWA-131（RTL8192CU，[rtwn(4)](https://man.freebsd.org/cgi/man.cgi?query=rtwn&sektion=4&format=html)）
* D-Link DWA-171 rev A1（RTL8821AU，[rtwn(4)](https://man.freebsd.org/cgi/man.cgi?query=rtwn&sektion=4&format=html)）
* ASUS USB-N10 NANO（RTL8188CUS，[rtwn(4)](https://man.freebsd.org/cgi/man.cgi?query=rtwn&sektion=4&format=html)）

### 3.6. FreeBSD 支持 10 千兆以太网网卡吗？ {#_3-6-freebsd-支持-10-千兆以太网网卡吗}

FreeBSD 对 10 千兆以太网网卡提供有力支持，是高速网络环境中的可行选择。FreeBSD 内核包含来自多家厂商的各类 10 千兆以太网适配器驱动，确保无缝集成与最佳网络性能。

更多信息见 [FreeBSD Wiki](https://wiki.freebsd.org/Networking/10GbE)。

## 4. 文档与支持 {#_4-文档与支持}

本节为希望深入了解 FreeBSD 的用户提供有价值的资源。内容涵盖学习 FreeBSD 的推荐书籍、商业培训与支持渠道、了解 FreeBSD 内部结构的途径，以及在 FreeBSD 社区中寻求帮助的方法。

### 4.1. 有哪些关于 FreeBSD 的好书？ {#_4-1-有哪些关于-freebsd-的好书}

FreeBSD 爱好者与学习者可以找到许多专门介绍该操作系统的书籍，涵盖从 FreeBSD 基础到高级系统管理与开发的各类主题。

其中值得注意的有 Michael W. Lucas 所著的《Absolute FreeBSD: The Complete Guide To FreeBSD》，以及同样由他所著的《FreeBSD Mastery》系列等。这些资源为各层次用户提供宝贵的见解与知识，帮助他们掌握 FreeBSD 并充分发挥其潜力。

除这些书籍外，FreeBSD 项目还制作了大量文档，可在[文档门户](https://docs.freebsd.org/)在线查阅。

### 4.2. 在哪里可以获得商业性的 FreeBSD 培训和支持？ {#_4-2-在哪里可以获得商业性的-freebsd-培训和支持}

对于需要专业 FreeBSD 培训和支持的用户，多家商业服务商提供定制服务。FreeBSD 项目维护着一份[公司列表](https://www.freebsd.org/commercial/)，你可以向这些公司寻求支持。

### 4.3. 如何进一步了解 FreeBSD 的内部结构？ {#_4-3-如何进一步了解-freebsd-的内部结构}

要深入了解 FreeBSD 的内部工作机制，感兴趣的人可以阅读《The Design And Implementation Of The FreeBSD Operating System》等资源。另一个有价值的资源是[《FreeBSD 架构手册》](https://docs.freebsd.org/en/books/arch-handbook/)，其中详细介绍了 FreeBSD 的架构、系统组织与设计原则。

此外，查阅 FreeBSD 源代码仓库中提供的源代码，也能为了解操作系统的核心组件提供宝贵的洞察。

### 4.4. 在 FreeBSD 系统中如何寻求帮助？ {#_4-4-在-freebsd-系统中如何寻求帮助}

在 FreeBSD 系统中获取帮助很简单。FreeBSD 提供丰富的内置文档，可通过 [man(1)](https://man.freebsd.org/cgi/man.cgi?query=man&sektion=1&format=html) 命令访问，其中包含有关各种命令和系统组件的全面信息。

此外，[《FreeBSD 手册》](https://docs.freebsd.org/en/books/handbook/)可在线查阅，也可在系统本地查阅，是获取深入指导的宝贵资源。

如果遇到具体问题，可以通过邮件列表、论坛或 IRC 向 FreeBSD 社区求助，经验丰富的 FreeBSD 用户和开发者会提供及时的解决方案与见解。

## 5. 社区问题 {#_5-社区问题}

本节介绍与 FreeBSD 社区互动的方式。

你可以了解用于实时讨论的 FreeBSD IRC 频道、用于交流见解的 Web 论坛，以及用于深入讨论和获取新闻更新的 FreeBSD 邮件列表与新闻组。

### 5.1. 有 FreeBSD 的 IRC（互联网中继聊天）频道吗？ {#_5-1-有-freebsd-的-irc-互联网中继聊天-频道吗}

有。大多数主流 IRC 网络都设有 FreeBSD 聊天频道，FreeBSD Wiki 上也维护着一份最新的 [IRC 频道列表](https://wiki.freebsd.org/IRC/Channels)。

这些频道彼此独立，互不相连。由于各自的聊天风格不同，不妨逐个尝试，找到适合你的那一个。

### 5.2. 有讨论 FreeBSD 的 Web 论坛吗？ {#_5-2-有讨论-freebsd-的-web-论坛吗}

官方 FreeBSD 论坛位于 [FreeBSD 论坛首页](https://forums.freebsd.org/)。

### 5.3. 在哪里可以找到 FreeBSD 邮件列表的信息？ {#_5-3-在哪里可以找到-freebsd-邮件列表的信息}

公开邮件列表见 [FreeBSD 邮件列表](https://lists.freebsd.org/)。

## 6. 其他问题 {#_6-其他问题}

本节汇集了有关 FreeBSD 的各种有趣而实用的问题，从 shell 选择到系统怪癖，甚至还有 FreeBSD 宠物的名字。

### 6.1. 为什么 `/bin/sh` 如此精简？FreeBSD 为什么不使用 bash 或其他 shell？ {#_6-1-为什么-bin-sh-如此精简-freebsd-为什么不使用-bash-或其他-shell}

许多人需要编写能在多种系统间移植的 shell 脚本。正因如此，POSIX® 对 shell 和工具命令作了详尽规定。大多数脚本用 POSIX shell（[sh(1)](https://man.freebsd.org/cgi/man.cgi?query=sh&sektion=1&format=html)）编写，若干重要的编程接口也规定使用 POSIX shell 来解释命令。POSIX shell 被如此广泛、频繁地使用，因此启动迅速、行为确定、内存占用小对它来说很重要。

现有实现是我们为尽可能同时满足这些要求所作的最大努力。为保持 `/bin/sh` 小巧，我们没有提供其他 shell 拥有的许多便利功能。

正因如此，功能更丰富的 shell 如 `bash`、`scsh`、[tcsh(1)](https://man.freebsd.org/cgi/man.cgi?query=tcsh&sektion=1&format=html)、`zsh` 才可供选用。

### 6.2. 如何在 sh 和 csh 中使用删除键？ {#_6-2-如何在-sh-和-csh-中使用删除键}

对于 [sh(1)](https://man.freebsd.org/cgi/man.cgi?query=sh&sektion=1&format=html)，将以下行添加到 **~/.shrc**：

```sh,label=sh
bind ^[[3~ ed-delete-next-char # 适用于 xterm
```

对于 [csh(1)](https://man.freebsd.org/cgi/man.cgi?query=csh&sektion=1&format=html)，将以下行添加到 **~/.cshrc**：

```sh,label=sh
bindkey ^[[3~ delete-char # 适用于 xterm
```

### 6.3. 我忘记了 root 密码！怎么办？ {#_6-3-我忘记了-root-密码-怎么办}

别慌！重启系统，在引导加载器菜单中选择 `Boot Single User`，或在菜单中按 `Escape` 键并在加载器提示符下输入 `boot -s`，进入单用户模式。当系统询问使用哪个 shell 时，按 Enter 键，随后会显示 # 提示符。如果需要更改键盘布局，请运行 `kbdmap`，选择所需的布局并按 Enter 键确认。输入 `mount -urw /` 将根文件系统重新挂载为读写模式。要重新挂载其余所有文件系统，UFS 文件系统运行 `mount -a`，ZFS 则运行 `zfs mount -a`。运行 `passwd root` 修改 `root` 密码，然后运行 `exit` 继续引导。

>**技巧**
>
> 如果进入单用户模式时仍然提示输入 `root` 密码，说明该控制台在 **/etc/ttys** 中被标记为 `insecure`。此时需要从 FreeBSD 安装盘引导，在安装过程开始时选择 **Live CD** 或 **Shell**，然后执行上述命令。这种情况下还需挂载特定分区，再 chroot 到该分区。例如，对于系统位于 *ada0p1* 的情况，将 `mount -urw /` 替换为 `mount /dev/ada0p1 /mnt; chroot /mnt`。

>**技巧**
>
> 如果无法从单用户模式挂载根分区，可能是这些分区已加密，没有访问密钥就无法挂载。更多信息请参阅[《FreeBSD 手册》](https://docs.freebsd.org/en/books/handbook/disks/#disks-encrypting)中关于加密磁盘的一节。

### 6.4. 我在 rc.conf 或其他启动文件中出了错，现在因为文件系统是只读的而无法编辑。该怎么办？ {#_6-4-我在-rc-conf-或其他启动文件中出了错-现在因为文件系统是只读的而无法编辑。该怎么办}

重启系统，在引导加载器菜单中选择 `Boot Single User`，或在菜单中按 `Escape` 键并在加载器提示符下输入 `boot -s`，进入单用户模式。当提示输入 shell 路径名时，按 Enter 键，然后运行 `mount -urw /` 将根文件系统重新挂载为读写模式。你可能还需要运行 `mount -a -t ufs`，以挂载你常用编辑器所在的文件系统。如果该编辑器位于网络文件系统上，可以先手动配置网络，再挂载网络文件系统；也可以改用本地文件系统上的编辑器，例如 [ed(1)](https://man.freebsd.org/cgi/man.cgi?query=ed&sektion=1&format=html)。

要使用 [vi(1)](https://man.freebsd.org/cgi/man.cgi?query=vi&sektion=1&format=html) 或 [emacs(1)](https://man.freebsd.org/cgi/man.cgi?query=emacs&sektion=1&format=html) 之类的全屏编辑器，请运行 `export TERM=xterm`，以便这些编辑器从 [termcap(5)](https://man.freebsd.org/cgi/man.cgi?query=termcap&sektion=5&format=html) 数据库加载正确的数据。

完成上述步骤后，编辑 **/etc/rc.conf** 修正语法错误。内核启动信息之后紧接着显示的错误信息应指出文件中出错的行号。

### 6.5. 有多少空闲内存？ {#_6-5-有多少空闲内存}

“空闲内存”有几种定义。最常见的一种是不回收已占用内存即可使用的内存量，也就是空闲页面队列的大小加上其他一些保留页面。该数值由 `vm.stats.vm.v_free_count` [sysctl(8)](https://man.freebsd.org/cgi/man.cgi?query=sysctl&sektion=8&format=html) 导出，例如可通过 [top(1)](https://man.freebsd.org/cgi/man.cgi?query=top&sektion=1&format=html) 显示。另一种“空闲内存”是用户空间进程可用的虚拟内存总量，取决于交换空间与可用内存之和。还可以给出其他“空闲内存”的定义，但为这些说法下定义意义不大；更重要的是保持较低的分页率，并避免耗尽交换空间。

### 6.6. 我的时间不对，如何更改时区？ {#_6-6-我的时间不对-如何更改时区}

使用 [tzsetup(8)](https://man.freebsd.org/cgi/man.cgi?query=tzsetup&sektion=8&format=html)。

### 6.7. 即使计算机还有空闲内存，FreeBSD 仍使用大量交换空间，为什么？ {#_6-7-即使计算机还有空闲内存-freebsd-仍使用大量交换空间-为什么}

FreeBSD 会主动将完全空闲、未曾使用的主内存页面移入交换空间，以便为活跃使用腾出更多主内存。这种大量使用交换空间的做法，通过将多余的空闲内存用于缓存来平衡。

请注意，FreeBSD 在这方面虽然主动，但并不会在系统真正空闲时随意决定交换页面。因此，系统不会在闲置一整夜后被完全换出。

### 6.8. 为什么即使运行的程序很少，top 显示的空闲内存也很少？ {#_6-8-为什么即使运行的程序很少-top-显示的空闲内存也很少}

简单的答案是：空闲内存就是被浪费的内存。

程序未主动分配的内存，都会被 FreeBSD 内核用作磁盘缓存。[top(1)](https://man.freebsd.org/cgi/man.cgi?query=top&sektion=1&format=html) 中标记为 `Inact` 和 `Laundry` 的数值，是处于不同老化级别的缓存数据。这些缓存数据意味着系统不必再次访问慢速磁盘来获取最近访问过的数据，从而提高整体性能。通常，只要不是 *非常* 低，[top(1)](https://man.freebsd.org/cgi/man.cgi?query=top&sektion=1&format=html) 中 `Free` 内存的显示值较低是好事。

### 6.9. 那个可爱的小红家伙叫什么名字？ {#_6-9-那个可爱的小红家伙叫什么名字}

他没有名字，只叫“BSD 守护进程”。如果你一定要给他起个名字，可以叫他“beastie”。注意，“beastie”的发音是“BSD”。

关于 BSD 守护进程的更多信息，请访问他的[主页](https://www.mckusick.com/beastie/index.html)。

### 6.10. 我可以使用 BSD 守护进程的图像吗？ {#_6-10-我可以使用-bsd-守护进程的图像吗}

也许可以。BSD 守护进程的版权归 Marshall Kirk McKusick 所有。请查阅他的[《BSD 守护进程图像使用声明》](https://www.mckusick.com/beastie/mainpage/copyright.html)，了解详细的使用条款。

总之，只要给予适当署名，该图像可以以得体的方式用于个人用途。在商业使用该标志之前，请联系 Kirk McKusick（[mckusick@FreeBSD.org](mailto:mckusick@FreeBSD.org)）获得许可。更多细节请见 [BSD 守护进程主页](https://www.mckusick.com/beastie/index.html)。

### 6.11. 为什么我要关心自行车棚刷什么颜色？ {#_6-11-为什么我要关心自行车棚刷什么颜色}

最最简短的答案是：你不必关心。稍长一点的答案是：仅仅因为你有能力建造一个自行车棚，并不意味着你可以仅仅因为不喜欢别人打算刷的颜色，就阻止他们建造。这是一个比喻，说明你不必因为自己懂得够多，就对每个细枝末节都争辩一番。有人评论说，一项更改产生的噪声大小与其复杂程度成反比。

更长、更完整的答案是：在围绕 [sleep(1)](https://man.freebsd.org/cgi/man.cgi?query=sleep&sektion=1&format=html) 是否应接受小数秒参数进行了漫长的争论之后，Poul-Henning Kamp（[phk@FreeBSD.org](mailto:phk@FreeBSD.org)）发表了一篇题为[《A bike shed (any color will do) on greener grass...》](https://www.bikeshed.com)的长文。

## 7. 致谢 {#_7-致谢}

在过去的几十年里，众多背景各异的贡献者无数次修订并改进了这份 FAQ。
