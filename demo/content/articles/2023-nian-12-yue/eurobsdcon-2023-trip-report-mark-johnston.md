+++
title = "EuroBSDCon 2023 旅行报告——Mark Johnston"
template = "page.html"
weight = 79
date = 2026-12-17T03:05:37+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/Translated-articles/edit/main/2023-nian-12-yue/eurobsdcon-2023-trip-report-mark-johnston.md"
nav_key = "articles/2023-nian-12-yue/eurobsdcon-2023-trip-report-mark-johnston"
edit_path = "2023-nian-12-yue/eurobsdcon-2023-trip-report-mark-johnston.md"
updated = "2026-12-17T03:05:37+08:00"
prev = { title = "什么是开发播客？FreeBSD 项目的演变", path = "@/articles/2023-nian-12-yue/what-the-dev-podcast-the-evolution-of-the-freebsd-project.md" }
next = { title = "TalkDev：探索开源的未来", path = "@/articles/2023-nian-12-yue/talkdev-exploring-the-future-of-open-source.md" }
font_preload = [5, 6, 7, 8, 9, 11, 13, 14, 27, 28, 29, 30, 257]
critical_text = "EuroBSDCon 2023 旅行报告——Mark Johnston\nEuroBSDCon 2023 旅行报告——Mark Johnston { eurobsdcon 2023 旅行报告——mark johnston} 原文链接： 作者：Mark Johnston 译者：Canvis Me & ChatGPT 2023 年 10 月 24 日 FreeBSD 基金会慷慨资助我前往科英布拉参加 EuroBSDCon 2023。与往常一样，会议包括为期两天的 FreeBSD 开发者峰会，随后是为期两天的正式会议。会议在科英布拉大学的几幢建筑中举行，这所大学本身就值得一游：建筑壮丽宏伟，坐落在山上，可以俯瞰全城。每天早上爬坡有点辛苦，但非常值得。 由于技术问题，开发者峰会第一天开始得有些晚，不过正好给了大家聊天、交流近况的机会。我与 Ruslan Bukin（br@）聊了聊，他打算把一些软件移植到 Morello，这是 ARM 对 CHERI 的硬件实现。我也和今年谷歌编程之夏的学生 Bojan Novković 谈了谈他一直在做的一些补丁。他在谷歌编程之夏结束后仍在继续为 FreeBSD 做贡献。我还终于见到了 Olivier Certner，他最近开始为内核贡献高质量的补丁并参与代码审查。 技术问题解决后，一些演讲按计划进行。几位 FreeBSD 基金会的工作人员介绍了基金会活动的最新情况；看到那么多实习项目的最新进展，感觉很好。随后，Justin G\nEuroBSDCon 2023 旅行报告——Mark Johnston {#eurobsdcon-2023-旅行报告——mark-johnston}\nFreeBSD 网络文章集锦\n目录\nFreeBSD 特色开发项目（滚动更新）\nzfs 速查手册\nFreeBSD 16.0 开发计划\nFreeBSD Jail 的安全性\nFreeBSD Jail 是容器吗？\nFrankenPad T25 上的 FreeBSD 14.3\nFreeBSD Jail 容器中的 Minecraft 服务器\nFreeBSD 15.0 开发计划\nZFS 启动环境中的其他 FreeBSD 版本\nZFS 启动环境详解\n使用 ZFS 启动环境更新 FreeBSD\nRealtek RTL8188CUS – USB 802.11n 无线网卡评测\n为什么是 FreeBSD？\n使用 Pacemaker 与 Corosync 构建 FreeBSD 集群\n在 FreeBSD 上以 lsblk(8) 风格列出块设备\n新型 ZFS 启动环境工具\nFreeBSD 企业级 1 PB 存储\n在 FreeBSD 容器上运行 RabbitMQ 集群"
+++
# EuroBSDCon 2023 旅行报告——Mark Johnston {#eurobsdcon-2023-旅行报告——mark-johnston}

- 原文链接：<https://freebsdfoundation.org/blog/eurobsdcon-2023-trip-report-mark-johnston/>
- 作者：Mark Johnston
- 译者：Canvis-Me & ChatGPT

2023 年 10 月 24 日

FreeBSD 基金会慷慨资助我前往科英布拉参加 EuroBSDCon 2023。与往常一样，会议包括为期两天的 FreeBSD 开发者峰会，随后是为期两天的正式会议。会议在科英布拉大学的几幢建筑中举行，这所大学本身就值得一游：建筑壮丽宏伟，坐落在山上，可以俯瞰全城。每天早上爬坡有点辛苦，但非常值得。

由于技术问题，开发者峰会第一天开始得有些晚，不过正好给了大家聊天、交流近况的机会。我与 Ruslan Bukin（br@）聊了聊，他打算把一些软件移植到 Morello，这是 ARM 对 CHERI 的硬件实现。我也和今年谷歌编程之夏的学生 Bojan Novković 谈了谈他一直在做的一些补丁。他在谷歌编程之夏结束后仍在继续为 FreeBSD 做贡献。我还终于见到了 Olivier Certner，他最近开始为内核贡献高质量的补丁并参与代码审查。

技术问题解决后，一些演讲按计划进行。几位 FreeBSD 基金会的工作人员介绍了基金会活动的最新情况；看到那么多实习项目的最新进展，感觉很好。随后，Justin Gibbs 作了题为“如果你不害怕，你会做什么？”的演讲，讲述 FreeBSD 开发者社区在技术成就与诸多“首创”上的历程。贯穿全场的一个主题是：这些项目需要近乎盲目的雄心，以及敢于尝试、不太在意失败可能的勇气。演讲举了不少这样的例子，CHERI 和最早把 ZFS 移植到 FreeBSD 都只是其中两个。最后，Justin 请大家设想：如果不必顾虑失败，你会做什么？大家分享了各种想法。

我们几个人在学生食堂一起吃午饭，顺便交流近况。午餐后，来自基金会的 Greg Wallace 介绍了 SWOT 分析，也就是梳理一个组织的优势、劣势、机会和威胁，为规划未来工作提供客观依据。大家分成小组，各自对 FreeBSD 做了一份 SWOT 分析。下午，我终于见到了 Christos Margiolis（christos@），他最近完成了基金会的实习，也是我 2022 年谷歌编程之夏的学生。虽然我们在几个项目上合作过，这却是第一次面对面，所以见到他真的很高兴。我们和其他几个人聊了很久 FreeBSD 的各种话题。当天最后，Jordan Hubbard 讲了自己的职业经历，并谈了他对大型语言模型和其他机器学习创新将在近期如何改变软件格局的看法。

开发者峰会第二天以几场技术演讲开始。首先，Ruslan Bukin 介绍了他最近在 CPU 跟踪方面的一些工作，这项技术能用上 ARM CoreSight 和 Intel PT 等手段。借助这些手段，CPU 可以实时记录自己的运行过程，从而以较小的开销对 CPU 行为做细粒度跟踪。Ruslan 的实现叫 HWT，目前面向 ARM，但设计上可扩展。Ruslan 还做了几个有趣的演示，开启跟踪来运行一些小命令行工具（比如 uname(1)），展示了 HWT 的符号解析能力。HWT 在思路上与 Christos 最近在基金会资助下做的 DTrace 工作相似：后者可以跟踪单条 CPU 指令，但两者的取舍大不相同。

接着，Bojan 介绍了他在谷歌编程之夏期间着手做的一些工作，具体是一个内核性能基准测试框架。起因是，要评估他开发的主要功能，也就是一个做在线内存碎片整理的内核子系统，究竟带来了多少性能提升、影响如何，并不容易。这类系统要占用 CPU 资源，必然有性能开销；但（但愿）它能为系统其余部分提供更连续的物理内存，从而带来好处，改善某些工作负载的性能。要确定该功能的净效果相当棘手，这个基准测试框架因此而生。

当天余下的日程比较轻松，我花了一些时间折腾一个个人项目，目的是让运行 FreeBSD 回归测试套件更容易；我还和其他几位 FreeBSD 开发者聊了聊开发工具中的各种短板和不一致之处。

接下来几天是 EuroBSDCon 正式会议。我听了不少演讲，亮点包括：

- Hiroki Sato 讲了他为 FreeBSD USB 栈提交的补丁，这些补丁启用了 USB 调试功能。这是一些 USB 控制器具备的硬件特性，能在 USB 上建立通信通道。这样一来，任何设备只要配有兼容的 USB 控制器，就能获得一个调试控制台。这对调试笔记本挂起/恢复的问题应该很有用，因为除此之外并没有带外通道可供调试。这项工作需要一些特殊硬件，特别是 USB 交叉线；幸好 Hiroki 带了几个，演讲后有售。我动作得快，最后总算抢到一个。

- Christos Margiolis 关于 kinst 的演讲，这是他在 2022 年谷歌编程之夏和 2023 年基金会实习期间开发的 DTrace provider。我以前和他在这方面合作过，对技术背景已经很熟悉，但看到他向更多听众展示还是很高兴。kinst 是一项相当底层的技术，需要了解一些 CPU 内部原理才能理解。Christos 向不同背景的听众解释它，做得非常出色。演讲后有不少有趣的提问和讨论，我也参与了其中。

- Michael Chiu 介绍了 xc，这是面向 FreeBSD 的新容器运行时。这项工作非常出色，提供了不少管理 FreeBSD jail 的便捷功能。演讲中做了相当多演示，比如用 xc 在 FreeBSD 的 Linux jail 里启动 MariaDB。演讲让我跃跃欲试，想用 xc 跑一些自己的工作负载；尤其是，它似乎很适合在 FreeBSD 上以最少的配置跑自动化测试。我一直在写一个 xc 配置，用来在 FreeBSD 上运行 syzkaller。总之，Michael 的工作让我很兴奋。

我也和 Warner Losh 聊了聊他在通过 LinuxBoot 引导 FreeBSD 方面的一些工作。LinuxBoot 简化了某些平台的引导过程：它用一个极简 Linux 内核取代传统引导固件，由这个内核初始化硬件，再引导主 Linux 内核。以这种方式引导 FreeBSD 需要实现一个叫 kexec(2) 的二进制接口，这正是 Warner 演讲的主题。最近我在做的一个项目思路与之相似，技术上有不少重叠，所以听他介绍很有帮助，我们也商量着等各自的项目提交到 FreeBSD 时如何合力推进。

感谢 FreeBSD 基金会赞助我的行程；我同许多人有卓有成效的交流，也了解到不少 FreeBSD 社区其他人正在做的工作。
