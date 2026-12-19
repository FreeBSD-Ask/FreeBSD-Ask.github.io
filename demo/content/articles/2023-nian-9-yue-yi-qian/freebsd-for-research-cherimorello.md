+++
title = "用于研究的 FreeBSD：CHERI/Morello"
template = "page.html"
weight = 120
date = 2026-12-17T07:59:41+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/Translated-articles/edit/main/2023-nian-9-yue-yi-qian/freebsd-for-research-cherimorello.md"
nav_key = "articles/2023-nian-9-yue-yi-qian/freebsd-for-research-cherimorello"
edit_path = "2023-nian-9-yue-yi-qian/freebsd-for-research-cherimorello.md"
updated = "2026-12-17T07:59:41+08:00"
prev = { title = "2023 年 7 月软件开发项目进展报道", path = "@/articles/2023-nian-9-yue-yi-qian/july-2023-software-development-projects-update.md" }
next = { title = "在 FreeBSD Jail 中使用 OpenRC 启动并运行 Devuan GNU+Linux 系统", path = "@/articles/2023-nian-9-yue-yi-qian/freebsd-jail-booting-and-running-devuan-gnu+linux-with-openrc.md" }
font_preload = [5, 6, 7, 8, 9, 10, 13, 27, 28, 29, 30, 257]
critical_text = "用于研究的 FreeBSD：CHERI/Morello\n用于研究的 FreeBSD：CHERI/Morello { 用于研究的 freebsd cheri morello} 原地址： 作者：Greg Wallace 发布日期：2023 年 8 月 14 日 译者：ykla & ChatGPT 剑桥大学计算安全案例研究 突破性创新通常始于大学或工业研究实验室里的一个假设，后来才进入风投的路演材料，更不用说你的笔记本电脑、微服务或智能手机了。 以 Docker 为例。这个微服务与敏捷方法的基石，建立在 FreeBSD 的虚拟化和系统分区创新——Jail 之上。而你可能已经猜到，Jail 正源自 Robert Watson 和 Poul Henning Kamp 的研究。 完成 Jail 的研究后，Watson 教授 进入 英国剑桥大学 计算机科学系，继续研究并开发改进计算机系统安全的新方法。他的工作为他赢得了 EuroSys Jochen Liedtke 青年研究员奖。该奖每年授予在系统研究中展现出非凡创造力和创新精神的欧洲青年研究者（即博士毕业不超过 10 年）。 在评选 Watson 教授时，EuroSys 提到了他长期以来对系统研究的贡献：共同开发 Jail 安全模型，该模型是当代操作系统容器化的思想基础；领导开发内核访问控制框架，该框架用于为从 macOS、Junos 到 FreeBSD 的系统提供应用沙箱；开发 Capsicum \n用于研究的 FreeBSD：CHERI/Morello {#用于研究的-freebsd-cheri-morello}\n研究流程 101 {#研究流程-101}\n内核访问控制 {#内核访问控制}\nCHERI 的工作扩展了 Capsicum 隔离，实现了规模化的细粒度内存保护 {#cheri-的工作扩展了-capsicum-隔离-实现了规模化的细粒度内存保护}\n获取 CHERI {#获取-cheri}\n学术创新如何从实验室走向生产 {#学术创新如何从实验室走向生产}\nFreeBSD 网络文章集锦\n目录\nFreeBSD 特色开发项目（滚动更新）\nzfs 速查手册\nFreeBSD 16.0 开发计划\nFreeBSD Jail 的安全性\nFreeBSD Jail 是容器吗？\nFrankenPad T25 上的 FreeBSD 14.3\nFreeBSD Jail 容器中的 Minecraft 服务器\nFreeBSD 15.0 开发计划\nZFS 启动环境中的其他 FreeBSD 版本\nZFS 启动环境详解\n使用 ZFS 启动环境更新 FreeBSD\nRealtek RTL8188CUS – USB 802.11n 无线网卡评测\n为什么是 FreeBSD？\n使用 Pacemaker 与 Corosync 构建 FreeBSD 集群\n在 FreeBSD 上以 lsblk(8) 风格列出块设备\n新型 ZFS 启动环境工具\nFreeBSD 企业级 1 PB 存储\n在 FreeBSD 容器上运行 RabbitMQ 集群"
+++
# 用于研究的 FreeBSD：CHERI/Morello {#用于研究的-freebsd-cheri-morello}

- 原地址：<https://freebsdfoundation.org/blog/freebsd-for-research-cheri-morello/>
- 作者：Greg Wallace
- 发布日期：2023 年 8 月 14 日
- 译者：ykla & ChatGPT

***剑桥大学计算安全案例研究***

突破性创新通常始于大学或工业研究实验室里的一个假设，后来才进入风投的路演材料，更不用说你的笔记本电脑、微服务或智能手机了。

以 Docker 为例。这个微服务与敏捷方法的基石，建立在 FreeBSD 的虚拟化和系统分区创新——[Jail](https://freebsdfoundation.org/freebsd-project/resources/introduction-to-freebsd-Jail/) 之上。而你可能已经猜到，Jail 正源自 Robert Watson 和 Poul-Henning Kamp 的研究。

完成 Jail 的研究后，[Watson 教授](https://www.cl.cam.ac.uk/~rnw24/) 进入 [英国剑桥大学](https://www.cam.ac.uk/) [计算机科学系](https://www.cst.cam.ac.uk/about)，继续研究并开发改进计算机系统安全的新方法。他的工作为他赢得了 [EuroSys Jochen Liedtke 青年研究员奖](https://www.cst.cam.ac.uk/news/robert-watson-wins-eurosys-jochen-liedtke-young-researcher-award-2021)。该奖每年授予在系统研究中展现出非凡创造力和创新精神的欧洲青年研究者（即博士毕业不超过 10 年）。

在评选 Watson 教授时，EuroSys 提到了他长期以来对系统研究的贡献：共同开发 Jail 安全模型，该模型是当代操作系统容器化的思想基础；领导开发内核访问控制框架，该框架用于为从 macOS、Junos 到 FreeBSD 的系统提供应用沙箱；开发 Capsicum 操作系统安全模型；以及最近领导开发 CHERI 计算机体系结构。英国工业战略挑战基金（ISCF）投入 1.87 亿英镑（约合 2.25 亿美元）开展数字安全设计（DSbD）计划，CHERI 正是该计划重点探索的关键技术。

CHERI（Capability Hardware Enhanced RISC instructions）是一种体系结构特性，支持细粒度的 C/C++ 内存安全和可扩展的软件隔离，由国际斯坦福研究所和剑桥大学于 2010 年开始开发。

要能在 CHERI 上编写和运行程序，就需要一块开发板。这就轮到 [Morello](https://www.arm.com/architecture/cpu/morello) 了。[Arm 的 Morello](https://www.arm.com/architecture/cpu/morello) 是一套处理器设计、片上系统（SoC）和开发板，集成了对 CHERI 保护模型的支持。Morello 开发板、编译器和工具链让研究人员和业界人士能够编写、运行利用 CHERI 的程序。例如，[AutoCHERI](https://autocheri.tech/) 正把 CHERI 和 Morello 当作超安全架构，在车载远程信息处理控制单元上测试。

Watson 教授欣然与 FreeBSD 基金会坐下来聊了他的研究。这次讨论让我们看清了学术研究的作用，以及实验室里的突破如何走进我们的数字社会。Watson 教授手中的一件关键工具就是 FreeBSD。和许多其他操作系统一样，它开源，因而能按需定制。与 Linux 不同，宽松的 BSD 许可证对他的研究赖以开展的公私合作至关重要。

## 研究流程 101 {#研究流程-101}

要理解为什么开源（尤其是 FreeBSD）对 Watson 教授的工作、乃至更广泛的学术计算机系统研究如此关键，先得了解研究流程。Watson 教授解释道：“在系统研究中，人们会为想法做原型。你先提出一个纯粹的假设：系统应当如何工作，或者不该如何工作；也可能是你想到的某个工具或某项设计改动会如何运作。这本身就是一种知识贡献。然后你把它应用到某个制品上，比如操作系统或编译器，接着进行评估，再根据对假设的新认识、不理想的结果，或者没弄明白的问题进行迭代，如此反复。EuroSys 奖提到的所有工作，都是以 FreeBSD 作为起始制品的。”

>“你可以自己构建基准制品，但你真正想要的，是当前最先进的东西，它具备大规模使用带来的那种复杂性。FreeBSD 符合这些标准。”

开创性的学术研究极大地受益于有一个生产系统：既能用来检验假设，日后又能把创新成果转化进去。Watson 教授解释道：“在软件领域，开源对这种研究方法至关重要，在硬件领域也越来越重要。你 *可以* 自己构建基准制品，但你真正想要的，是当前最先进的东西，它具备大规模使用带来的那种复杂性，等等。FreeBSD 符合这些标准。”

对熟悉 FreeBSD 历史的人来说，Watson 教授在剑桥大学如此倚重它，也许并不奇怪。FreeBSD 在学术界有着丰富的历史。它源自伯克利软件发行版的 4.4-Lite 版本，该版本由加州大学伯克利分校的计算机系统研究小组在 20 世纪 70 年代中期到 90 年代开发。过去 30 年，FreeBSD 操作系统持续为学术界提供稳定的研究基础，并通过广泛使用的产品和服务铺就通往工业界的道路：这些产品或运行 FreeBSD，或基于 FreeBSD，或集成了 FreeBSD【注 1】。

## 内核访问控制 {#内核访问控制}

Watson 教授的强制访问控制（MAC）框架研究延续了 Jail 的思路，主张操作系统应当有可插拔的组件，以便与各种不同的硬件配合工作，访问控制和安全机制也应当可插拔。

许多用户会在产品中定制 FreeBSD，添加设备驱动、文件系统之类的东西，这通常被称为本地化。Watson 教授的 MAC 研究主张，操作系统以及产品的安全需求都可以本地化。这就带来了可扩展性：构建路由器、手机操作系统或其他 FreeBSD 设备的公司，可以按自己的环境需求调整操作系统，不仅是安全，还包括硬件、存储和网络调优。

说到这项研究如何走向普及，Watson 教授认为它相当成功（我们会说这还算谦虚）。研究以 FreeBSD 为目标，成果也进入了其他系统，最著名的是 iOS。

## CHERI 的工作扩展了 Capsicum 隔离，实现了规模化的细粒度内存保护 {#cheri-的工作扩展了-capsicum-隔离-实现了规模化的细粒度内存保护}

CHERI，即 [Capability Hardware Enhanced RISC Instructions](https://www.cl.cam.ac.uk/research/security/ctsrd/cheri/)，在传统处理器指令集架构（ISA）上加入体系结构能力，实现细粒度内存保护和高度可扩展的软件隔离。Capsicum 的工作借鉴了 20 世纪 70 年代所谓 capability 系统的一些想法，并认为把这些想法与 BSD 中的现有软件结合起来，就能让它们重获新生。CHERI 的工作把这个概念推得更远，应用到了处理器上。Watson 教授说：“借助 CHERI，我们改了硬件，也改了软件。而我们选来展示并理解这些想法的软件，就是 FreeBSD。”

CHERI 着眼于软硬件协同设计，需要软件和硬件配合改动。两者之间的接口就是指令集架构（ISA）。新的 ISA 让处理器的进步能够通过软件体现出来。因此，软硬件协同设计要求硬件和软件都要改动【注 2】。

在 [BSDCan 2023](https://www.bsdcan.org/events/bsdcan_2023/sessions/session/142/slides/58/20230520-memory-safe-desktop-compressed.pdf) 上，来自 SRI International 的 Brooks Davis 解释道：“CHERI 减少了 C/C++ 可信计算基础（如虚拟机管理程序、操作系统、语言运行时、浏览器等）的漏洞……”事实证明，CHERI 非常有效。Microsoft Security Response Center（MSRC）发现，CHERI 缓解了 C/C++ 语言软件中超过三分之二的关键内存安全漏洞【注 3】。

FreeBSD 对这类研究至关重要，部分原因在于宽松的 BSD 许可证允许修改整个软硬件栈，也因为 LLVM 已全面集成，可以构建完整的内核和用户空间。2010 年项目启动时，FreeBSD 正在大力推进 LLVM 集成，而 Linux 至今仍面临这一挑战。同样重要的还有：内核干净利落地支持多种 ABI、集成 Capsicum 安全模型，以及很早就支持 RISC-V 架构。

CHERI 团队在此过程中向 FreeBSD 回馈了大量成果：改进了 FreeBSD 对 64 位 MIPS 和 Armv8-A 的支持，贡献了 RISC-V 移植，添加了许多设备驱动，更好地支持 Xilinx 和 Intel 的 FPGA 板以及 Arm IP，并为基本系统和 Ports/软件包开发了 QEMU 用户态和交叉构建支持。

## 获取 CHERI {#获取-cheri}

感兴趣的用户可以下载一套名为 [CheriBSD](https://www.cheribsd.org/) 的完整 FreeBSD 衍生操作系统。CheriBSD 是研究用操作系统，[广泛使用 CHERI 来提高](https://www.morello-project.org/cheri-feature-matrix/)软件安全性，并展示了逐步采用 CHERI 的软件路径。它的特点包括：内核和用户空间内存安全，支持两种软件隔离模型，以及约一万个内存安全的第三方软件包，包括 nginx 等服务器应用和 KDE Plasma 桌面环境。今年晚些时候，CheriBSD 软件包集合中还会加入内存安全的 Chromium 浏览器，该项目由 Google 和 InnovateUK 赞助。可以在 Arm Morello 系统上使用可下载的 USB 镜像进行安装。CheriBSD 拥有活跃的用户社区：70 多家公司和大学开展了基于 Morello 的研究项目，几乎都在运行 CheriBSD；最活跃的贡献者是 SRI、剑桥和微软。

>“借助 CHERI，我们改了硬件，也改了软件。而我们选来展示并理解这些想法的软件，就是 FreeBSD。除了促成私营部门合作的宽松许可证，FreeBSD 在内核和用户空间中全面使用 LLVM、紧密集成的系统设计与构建、内核对多种 ABI 的干净支持、Capsicum 的集成，以及对 RISC-V 架构的早期支持，都让 FreeBSD 非常契合我们的需求。”

有一套 CheriBSD 构建系统，可以从 Linux、Mac 或 FreeBSD 交叉构建。Watson 教授和其他从事 CHERI 工作的人积极向 FreeBSD 回馈了 Linux 和 macOS 交叉构建支持。Watson 教授认为这很重要：“因为要让 FreeBSD 和我们的工作真正易于使用，我们不能规定你在桌面上运行什么。你总得运行自己选的操作系统，而我们会帮你在任何想要的设备上运行 FreeBSD：可能是桌面，也可能是嵌入式设备，或者某台服务器。我们不希望有任何障碍挡在路上。”

如上所述，[Morello](https://www.arm.com/architecture/cpu/morello) 处理器设计、片上系统（SoC）和开发板集成了对 CHERI 保护模型的支持。Morello 是由 Arm 和英国研究与创新署（UKRI）共同资助的研究原型，由 Arm 与剑桥大学合作打造，用于评估 CHERI 能否成为主流技术。2022 年年中以来，已发出 600 多块开发板，主要流向大学、政府实验室和工业研究实验室。2023 年晚些时候，FreeBSD 基金会将收到第一块 Morello 开发板，全球 FreeBSD 社区都能用上这个开发环境。

要亲身体验 CHERI，请访问 [CHERI 软件分发站点](https://www.cheribsd.org/)，获取最新版本。有适用于 Linux 和其他操作系统的 Docker 镜像。这些镜像包含相应的环境：用户可以在其中运行基于 QEMU 的 CheriBSD 虚拟机（面向 CHERI-RISC-V 或 Arm Morello 架构），并用自带的 SDK 为其交叉编译软件。Arm Morello 可以用这个镜像：<https://hub.docker.com/r/ctsrd/cheribsd-sdk-qemu-morello-purecap>。Docker 容器启动后，一条命令就能启动 CheriBSD【注 4】。

## 学术创新如何从实验室走向生产 {#学术创新如何从实验室走向生产}

研究成果的转化有多种形式。有时是人们和公司直接使用这些软件；有时则意味着这些想法影响了其他人的工作，最终在某个地方落地。

“像 MAC 框架或 Jail 这类东西，很容易看清都有哪些用例，它被用在各种各样的事情中。至于 CHERI，我们还说不准最终会转化成什么，不过现在有一个大型转化项目正在进行。英国政府和多家公司目前正为一个五年期转化项目投入约 2.5 亿美元，这相当令人兴奋。”

CHERI 的工作有好几条转化线索。CHERI 最初在 2010 年前后是基于 MIPS 架构做的。如今所有工作都在 Arm 和 RISC-V 上进行。RISC-V 是开源研究平台，Arm 则是当前选定的转化目标；不过 Watson 教授马上补充说，他和其他人也乐意转向其他硬件。“网络路由器、交换机、防火墙、手机、平板电脑，实际上都是我们的目标。我认为完全可以想得更远，服务器和台式机也在范围内，不过那些是我们早期演示时做的事。”

FreeBSD 基金会代表所有受益于他和合作伙伴安全研究的计算机用户，向 Watson 教授表示感谢。这些创新远非象牙塔里的研究，而是支撑着当代社会数字基础设施的许多方面。作为一个完全开源的项目，我们希望你考虑参与 FreeBSD，为计算机的下一个篇章添上一笔。


- 此页面详细说明了学术界为什么喜欢 FreeBSD：<https://freebsdfoundation.org/our-work/research/>
- 这张幻灯片总结了 CHERI：<https://docs.google.com/presentation/d/1i8hrEKb62a8bCslQUI3wn2ZbYmNQ48i5jzjkgeQNhzY/edit?usp=sharing>。
- <https://msrc.microsoft.com/blog/2020/10/security-analysis-of-cheri-isa/>
- 对于 Morello，使用：`$ /opt/cheri/cheribuild/cheribuild.py run-morello-purecap`。对于 CHERI-RISC-V，前往：<https://hub.docker.com/r/ctsrd/cheribsd-sdk-qemu-riscv64-purecap>，然后使用命令：`$ /opt/cheri/cheribuild/cheribuild.py run-riscv64-purecap`
