+++
title = "Mark Johnston 的 BSDCan 2025 旅行报告"
template = "page.html"
weight = 38
date = 2026-12-18T03:28:10+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/Translated-articles/edit/main/2025-01/Mark.md"
nav_key = "articles/2025-01/Mark"
edit_path = "2025-01/Mark.md"
updated = "2026-12-18T03:28:10+08:00"
prev = { title = "Chuck Tuffli 的 BSDCan 2025 旅行报告", path = "@/articles/2025-01/Chuck-Tuffli.md" }
next = { title = "FreeBSD Periodic 系统简介", path = "@/articles/2025-01/Periodic.md" }
font_preload = [5, 6, 9, 13, 14, 27, 28, 29, 30, 257]
critical_text = "Mark Johnston 的 BSDCan 2025 旅行报告\nMark Johnston 的 BSDCan 2025 旅行报告 { mark johnston 的 bsdcan 2025 旅行报告} 原文：BSDCan 2025 Trip Report – Mark Johnston 2025 年 7 月 11 日 作者：Mark Johnston FreeBSD 基金会赞助我前往渥太华参加 BSDCan 2025 会议及 FreeBSD 开发者峰会。开发者峰会照例为期两天，在 6 月 11 日和 12 日举行，随后 13 日和 14 日是正式会议。按照惯例，我从多伦多坐火车去渥太华参加 BSDCan，这次多了一桩麻烦事：我要带上我的 ARM Morello 台式机，供 Brooks Davis 那场关于 CHERI 及将其支持上游到 FreeBSD 的演讲使用。Ed Maste 好心帮我取来并开车运过去，让我的行程轻松了许多；回程时，我只好拖着装在超大行李箱里的它坐火车。我以前从没这样运过台式机，回到家发现它还能正常启动，着实松了一口气。 开发者峰会第一天主要是演讲，中间留有充足的休息时间，方便大家聊天叙旧，或者搞点副项目。开会期间，我通常会在休息时间和晚上去 90U 的黑客休息室做一两个小项目；这次是一组用于内核调试的 GDB 脚本，起因是与我们尊敬的 pf 维护者 Kristof 的一番讨论。写这篇文章时，我在会议期间想做的事还没完成，\nMark Johnston 的 BSDCan 2025 旅行报告 {#mark-johnston-的-bsdcan-2025-旅行报告}\nFreeBSD 网络文章集锦\n目录\nFreeBSD 特色开发项目（滚动更新）\nzfs 速查手册\nFreeBSD 16.0 开发计划\nFreeBSD Jail 的安全性\nFreeBSD Jail 是容器吗？\nFrankenPad T25 上的 FreeBSD 14.3\nFreeBSD Jail 容器中的 Minecraft 服务器\nFreeBSD 15.0 开发计划\nZFS 启动环境中的其他 FreeBSD 版本\nZFS 启动环境详解\n使用 ZFS 启动环境更新 FreeBSD\nRealtek RTL8188CUS – USB 802.11n 无线网卡评测\n为什么是 FreeBSD？\n使用 Pacemaker 与 Corosync 构建 FreeBSD 集群\n在 FreeBSD 上以 lsblk(8) 风格列出块设备\n新型 ZFS 启动环境工具\nFreeBSD 企业级 1 PB 存储\n在 FreeBSD 容器上运行 RabbitMQ 集群"
+++
# Mark Johnston 的 BSDCan 2025 旅行报告 {#mark-johnston-的-bsdcan-2025-旅行报告}

- 原文：[BSDCan 2025 Trip Report – Mark Johnston](https://freebsdfoundation.org/blog/bsdcan-2025-trip-report-mark-johnston/)
- 2025 年 7 月 11 日
- 作者：Mark Johnston

FreeBSD 基金会赞助我前往渥太华参加 BSDCan 2025 会议及 FreeBSD 开发者峰会。开发者峰会照例为期两天，在 6 月 11 日和 12 日举行，随后 13 日和 14 日是正式会议。按照惯例，我从多伦多坐火车去渥太华参加 BSDCan，这次多了一桩麻烦事：我要带上我的 ARM Morello 台式机，供 Brooks Davis 那场关于 CHERI 及将其支持上游到 FreeBSD 的演讲使用。Ed Maste 好心帮我取来并开车运过去，让我的行程轻松了许多；回程时，我只好拖着装在超大行李箱里的它坐火车。我以前从没这样运过台式机，回到家发现它还能正常启动，着实松了一口气。

开发者峰会第一天主要是演讲，中间留有充足的休息时间，方便大家聊天叙旧，或者搞点副项目。开会期间，我通常会在休息时间和晚上去 90U 的黑客休息室做一两个小项目；这次是一组用于内核调试的 GDB 脚本，起因是与我们尊敬的 pf 维护者 Kristof 的一番讨论。写这篇文章时，我在会议期间想做的事还没完成，但我真的很快就会做完！

第一天上午的重头戏是例行的核心小组通报，出席的 FreeBSD 核心小组成员就各类议题汇报了进展。我特别关注的，是一份关于在 FreeBSD 项目中使用基于 LLM（大型语言模型）的编程工具的草案政策。概括地说，该政策将禁止把 LLM 生成的代码并入项目，但允许在开发过程中以其他方式使用 LLM，例如帮助审查补丁，或撰写提交信息以及其他没有明确许可的内容。该政策源于一种顾虑：不要让来源可疑的代码“污染”FreeBSD 项目。众所周知，许多 LLM 模型是用与 BSD 许可不兼容的代码训练的，而我们力求在项目中处处使用 BSD 许可；到目前为止，也还没有多少法律先例能说明，项目若决定采纳它们的输出，就一定能免于版权侵权指控。

表面上看，这似乎是项合理的政策：它试图在保持项目许可完整（对大型 \*BSD 用户很有吸引力）与使用新工具辅助开发的普遍愿望之间取得平衡。尽管如今 LLM 编程的热度确实有些过头，我倒是觉得它们在某些工作中很有用\[*]；但在随后的讨论中，会场对 LLM 普遍持消极态度，我对此有些失望。不过，核心小组的做法公正持平，也与其他大型开源项目一致，我很想知道未来几年这一格局会如何演变。个人而言，撇开许可问题不谈，我认为应当鼓励资深开发者按自己的意愿尽量利用 LLM。长期做开源（OSS）的开发者早已习惯于审查、修改不是自己写的代码，我认为同样的怀疑精神足以筛掉不合格的 LLM 输出。

午餐后，Verisign 的 Rick Miller 做了演讲，讲的是在核心互联网 DNS 基础设施中把 FreeBSD 作为纵深防御策略的一部分。他介绍了用操作系统多样性来提升安全性的一般做法，以及为什么 FreeBSD 特别适合作为该策略中选用的操作系统之一。作为策略的一部分，Verisign 在自己的基础设施里让 Linux 和 FreeBSD 承担相似的角色，甚至在各系统上使用不同的应用框架，以进一步减少对单一技术栈的依赖。具体来说，Verisign 的应用在 Linux 上用 DPDK，在 FreeBSD 上则可以用 Netmap 框架，获得类似的底层网络硬件访问能力。Rick 还介绍了各种内核安全漏洞，它们有的存在于 Linux、有的存在于 FreeBSD，但不会两者兼有；不过我认为，绝大多数够得上 CVE 的内核漏洞都与操作系统高度相关，毕竟其中许多是内存安全漏洞。Verisign 如此彻底地投入这套策略，令我印象深刻，希望今后能看到更多这样的例子。

Rick 的演讲之后，我和 FreeBSD srcmgr（源代码管理）团队的其他成员做了报告，形式和上午核心小组的通报类似，讲了 srcmgr 团队近来的工作和正在解决的问题。特别值得一提的是，我们呼吁潜水者（lurkers）加入团队、参加会议，即便不是 srcmgr 的正式成员，也能参与讨论和 bug/PR 分拣。这样做的目的是给感兴趣的开发者一个不必完全投入也能参与 srcmgr 讨论和 bug/PR 分拣工作的机会。有好几位感兴趣的开发者主动联系我们，几周过去，srcmgr 的双周会议现在有九人参会，而往常只有四人。

开发者峰会第二天，我听了 Brooks Davis 关于 CHERI 的演讲，讲的是把对它的支持上游到 FreeBSD 的动机。整场演讲都在我从多伦多带来的 ARM Morello 系统上进行；从整个 KDE 桌面栈一直到用来渲染幻灯片的 PDF 查看器，都运行在所谓的纯 capability 模式下，其中所有 C 指针都用 CHERI 能力表示。在这种模式下，许多类型的内存安全漏洞会让受影响的应用以确定性崩溃的方式安全失败，而不是留下可被利用的余地。Brooks 介绍了几项正在推进的商业 CHERI 硬件计划，大多基于 RISC-V，还讲了从 CheriBSD 上游到 FreeBSD 的路径。CheriBSD 中有不少大规模改动，其中一些无法进入上游，混合模式就是一例：内核作为典型的 aarch64 二进制运行，同时支持纯 capability 的用户空间应用。启用混合内核的补丁侵入性很强，因为它们要求对内核中操作的所有用户空间指针做显式标注。演讲中，Brooks 还演示了几项 CHERI 特性，尤其是 CheriBSD 基于库的隔离（c18n）。

在主会议期间，我参加了不少精彩演讲，个人亮点包括：

- **ELF Nightmares, GOTs, PLTs and Relocations Oh My** – John Baldwin 快速巡览了静态链接器和运行时链接器为执行 ELF 二进制而使用的各种数据结构。许多主题（比如通过 PLT 进行函数调用间接跳转）第一次接触时相当难懂；以我的经验，同一主题听人用几种不同方式讲上几遍，收益很大——过一阵子，慢慢就通了。John 还给出了运行时链接器各步骤的几张出色可视化图，对理解这些概念很有帮助。
- **ABI Stability in FreeBSD** – ShengYi Hung 介绍了新工具 ctfdiff，可比较两个文件的 CTF（Compact C Type Format）数据，检测类型定义和函数签名差异，进而可用于比较某次改动前后构建的内核，以程序化的方式判断某次改动是否可能改变了出树内核模块（比如显卡驱动或 Virtualbox 所用的模块）依赖的二进制接口。CTF 信息派生自复杂得多的 DWARF 调试信息格式；它编码了所有内核类型的布局，并为所有函数和全局变量的类型与签名建立索引。二进制接口变更是 FreeBSD 用户（尤其是桌面用户）常见的问题来源，这类工作朝改善现状迈出了良好一步。具体而言，如今在引入破坏性变更时，我们依赖开发者手动递增版本号，而这相当容易被忽略。演讲后，围绕如何用好这个工具展开了热烈讨论；我提出，可以考虑拿内核模块的 CTF 类型图与它将要加载进的内核作比较，而不是比较内核的先后版本，因为后一种做法通常会产生大量误报，也就是那些其实与内核实际二进制接口无关的差异。
- **Improvements to FreeBSD KASAN** – Zhuo Ying Jiang Li 分析了 FreeBSD KASAN 实现的若干不足，并提出解决方案。简言之，KASAN 借助编译器插装和一个小的运行时组件（见 FreeBSD 源码树中的 sys/kern/subr_asan.c），检测内核中各类内存安全漏洞，及时捕获越界访问和 use-after-free 漏洞。她指出，FreeBSD 的实现有两个主要问题，都与 KASAN 和 UMA（Universal Memory Allocator，FreeBSD 内核的 slab 分配器）的整合有关：一是 UMA 没有刻意在 slab 中连续的结构体之间插入填充。虽然填充字节若自然出现，KASAN 会顺带将它们标记为无效，但它并不会为了在 slab 的对象之间显式加入“红色区域”（red zone）而改变 UMA 的 slab 布局算法。这类红色区域对检测缓冲区溢出很重要：没有它们，KASAN 就无法正确识别例如越过对象末尾一个字节的内存访问，因为该地址往往属于 slab 中的下一个对象。二是 UMA 不会隔离已释放的对象，再加上分配器默认的后进先出（LIFO）分配方式，这会降低 KASAN 检出某些 use-after-free（UAF，释放后重用漏洞）的可能性。随后她介绍了通过修改 UMA 解决这些问题的思路，在之后的提问环节，我们还讨论了利用 UMA 现有特性解决这些问题的几种策略。希望这些补丁能尽快进入上游。

非常感谢 FreeBSD 基金会赞助我的此次行程。

\[*] 无论好坏，本报告没有借助 LLM 撰写。
