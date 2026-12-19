+++
title = "从 PlayStation 到路由器，你很可能一直在使用 FreeBSD 而不自知"
template = "page.html"
weight = 47
date = 2026-12-17T23:27:05+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/Translated-articles/edit/main/2025-01/PlayStation.md"
nav_key = "articles/2025-01/PlayStation"
edit_path = "2025-01/PlayStation.md"
updated = "2026-12-17T23:27:05+08:00"
prev = { title = "FreeBSD 爱好者团结起来支持新兴项目 zVault——社区分支继 TrueNAS CORE 之后继续发展", path = "@/articles/2025-01/nas.md" }
next = { title = "FreeBSD 并没有死，别听信那些夸张的说法", path = "@/articles/2025-01/report.md" }
font_preload = [5, 6, 9, 13, 27, 28, 29, 30, 31, 257]
critical_text = "从 PlayStation 到路由器，你很可能一直在使用 FreeBSD 而不自知\n从 PlayStation 到路由器，你很可能一直在使用 FreeBSD 而不自知 { 从 playstation 到路由器 你很可能一直在使用 freebsd 而不自知} 原文：From PlayStation to routers, you've probably been using FreeBSD without knowing it 作者：Liam Proven 2025 年 4 月 28 日 先有操作系统，后建基金会——那么基金会到底在做什么？ 访谈 许多自由开源软件项目背后都有非营利基金会支持。FreeBSD 基金会就是一例，它由 Meta 软件工程师 Justin T Gibbs 创办。他接受 The Register 采访，谈到了 FreeBSD 的版权理念、基金会的职能，以及它为何重要。 问：先聊聊 FreeBSD 的历史吧：它从何而来，与早期的 BSD 发行版又是什么关系。 答： FreeBSD 的根可以追溯到加州大学伯克利分校的计算机系统研究小组（CSRG）。1970 年代，伯克利软件发行版（BSD）就是该校的一个协作项目，对开源运动的形成起了推动作用。1990 年代初，BSD 遭遇法律纠纷，Linus Torvalds 后来也说，这是他创建 Linux 的关键原因之一。同一时期，386BSD 出现，目的是把 BSD 带到 Intel 80386 处理器上。\n从 PlayStation 到路由器，你很可能一直在使用 FreeBSD 而不自知 {#从-playstation-到路由器-你很可能一直在使用-freebsd-而不自知}\nFreeBSD 网络文章集锦\n目录\nFreeBSD 特色开发项目（滚动更新）\nzfs 速查手册\nFreeBSD 16.0 开发计划\nFreeBSD Jail 的安全性\nFreeBSD Jail 是容器吗？\nFrankenPad T25 上的 FreeBSD 14.3\nFreeBSD Jail 容器中的 Minecraft 服务器\nFreeBSD 15.0 开发计划\nZFS 启动环境中的其他 FreeBSD 版本\nZFS 启动环境详解\n使用 ZFS 启动环境更新 FreeBSD\nRealtek RTL8188CUS – USB 802.11n 无线网卡评测\n为什么是 FreeBSD？\n使用 Pacemaker 与 Corosync 构建 FreeBSD 集群\n在 FreeBSD 上以 lsblk(8) 风格列出块设备\n新型 ZFS 启动环境工具\nFreeBSD 企业级 1 PB 存储\n在 FreeBSD 容器上运行 RabbitMQ 集群"
+++
# 从 PlayStation 到路由器，你很可能一直在使用 FreeBSD 而不自知 {#从-playstation-到路由器-你很可能一直在使用-freebsd-而不自知}

- 原文：[From PlayStation to routers, you've probably been using FreeBSD without knowing it](https://www.theregister.com/2025/04/28/freebsd_foundation_25/)
- 作者：Liam Proven
- 2025 年 4 月 28 日

先有操作系统，后建基金会——那么基金会到底在做什么？

**访谈** 许多自由开源软件项目背后都有非营利基金会支持。FreeBSD 基金会就是一例，它由 Meta 软件工程师 Justin T Gibbs 创办。他接受 *The Register* 采访，谈到了 FreeBSD 的版权理念、基金会的职能，以及它为何重要。

**问：先聊聊 FreeBSD 的历史吧：它从何而来，与早期的 BSD 发行版又是什么关系。**

**答：** FreeBSD 的根可以追溯到加州大学伯克利分校的计算机系统研究小组（CSRG）。1970 年代，伯克利软件发行版（BSD）就是该校的一个协作项目，对开源运动的形成起了推动作用。1990 年代初，BSD 遭遇法律纠纷，Linus Torvalds 后来也说，这是他创建 Linux 的关键原因之一。同一时期，386BSD 出现，目的是把 BSD 带到 Intel 80386 处理器上。1993 年 6 月 19 日，FreeBSD 正式成立，它是 386BSD 的演进，重视性能、稳定性和开放的开发模式。

早期 FreeBSD 为人称道，不仅因为技术出色，也因为它独特的吉祥物——[Beastie，BSD 小恶魔](https://www.freebsd.org/art/#bsd-daemon)。这个形象在皮克斯著名动画师 John Lasseter 的参与下精心完善，颇为有名。

从伯克利起步到今天，FreeBSD 始终在做一件事：打造人人都能使用、都能从中学习的软件。FreeBSD 最早的开发者之一 Marshall Kirk McKusick 博士说过：“FreeBSD 是‘复印中心（Copy-Center）’，不是‘著佐权（Copy-Left）’——你可以去复印中心，想印多少份就印多少份，用途随你。”30 多年过去，这个理念依然成立。

FreeBSD 还有一个与众不同之处：没有核心人物掌舵，它也能坚持下去并不断创新。它的治理结构按设计不断演进，既吸纳新视角，又保持项目自身的稳定与稳步前进。在这样的项目里，像我这样的年轻大学生可以立刻参与贡献，学到对职业生涯至关重要的技能，最终加入核心团队，协助管理项目。2000 年 3 月，我创立了 [FreeBSD 基金会](https://freebsdfoundation.org/)，因为我想确保 FreeBSD 长久发展，好让它把同样的机会留给后代。基金会提供资金和法律支持，推动基础设施建设，并支持 FreeBSD 的宣传与开发。

**问：从那以后，FreeBSD 最大的成就有哪些？**

**答：** FreeBSD 最大的成功之一，是它一直在为别人打基础：无数产品和创新都依赖它稳定、高性能的平台。BSD 许可证很宽松，公司和开发者可以在 FreeBSD 之上开发，而不必背上苛刻的义务，因此它被用在从 PlayStation 游戏机到网络基础设施、云服务等各个领域。FreeBSD 的影响不止于被直接采用——它还为存储、安全和网络领域的技术进步提供了技术支撑。

安全是一个关键的创新领域，其中包括 [Jail](https://docs.freebsd.org/en/books/handbook/jails/) 功能——这种轻量级操作系统级虚拟化技术，早在 Linux 容器成为主流之前就已出现；还有 [Capsicum](https://wiki.freebsd.org/Capsicum)，这是一个细粒度的、基于能力的安全框架，用于给现代应用做沙箱隔离。此外，英国剑桥大学的研究人员在 FreeBSD 上开发了 [CHERI](https://www.theregister.com/Tag/CHERI/)（能力硬件增强 RISC 指令集），它以硬件支持的内存安全来防止处理器级别的漏洞。

当然，人们关注 FreeBSD，多半是因为它的技术创新；而 FreeBSD 基金会则在幕后默默支撑着这些创新所依赖的稳定性和持续性。基金会除了资助笔记本上的现代 Wi-Fi 支持这类引人注目的项目，还承担关键却不起眼的工作：维护基础设施、处理安全披露、保护商标、让社区免于法律与监管风险。这些努力确保 FreeBSD 始终是一个安全、高质量的平台。遇到时间紧迫或复杂、超出志愿者能力的挑战（如安全审计或紧急漏洞修复）时，基金会就会介入。正是这些幕后工作，让 FreeBSD 在全球开发者和组织中保持稳定可靠。

**问：FreeBSD 如今的影响力如何？**

**答：** FreeBSD 仍有重大影响：它既是一套完整的操作系统，也通过广泛使用的组件发挥作用。它的成功建立在三大支柱上：宽松的许可证、能自我更新的项目结构，以及高度可靠、技术先进的软件。正因如此，FreeBSD 被嵌入无数技术之中——手机、游戏机、承载全球大部分互联网流量的路由器，以及工业控制系统。很可能你正在使用 FreeBSD 却不自知。

例如，奈飞（Netflix）依靠 FreeBSD 优化流媒体性能，以极低的延迟向数百万用户传输高质量视频——单台服务器速度可达 800 Gbps。娱乐之外，FreeBSD 的稳定性和先进的网络能力也使它成为关键基础设施的首选。全球数据管理领导者 NetApp 就以 FreeBSD 作为其 ONTAP 软件的基础，该软件服务于众多行业。他们特别提到的一个精彩案例，是眼下与阿斯顿·马丁一级方程式车队的合作。这也进一步说明基金会在提升认知度方面的关键作用：另一家悄悄基于 FreeBSD 发展的十亿美元公司是倍福自动化（Beckhoff Automation）。细看其网站，就能看到他们如何把平台从老旧的 Windows CE 迁移到 FreeBSD。倍福高级产品经理 Heiko Wilke 说：“从安全角度看，一款仍在持续开发的现代操作系统是不可或缺的。”这些案例表明，FreeBSD 作为关键任务和高性能应用的基础，适应性非常广。

这些只是几个例子。FreeBSD 基金会不断发现这套操作系统的新用途，并努力把企业和开发者社区连接起来，推动更多创新。FreeBSD 之所以支撑着当今许多技术，是因为它提供了一个强大而灵活的平台——正如当年计算机系统研究小组创造的 BSD 一样。

**问：FreeBSD 的开发者社区正在老龄化吗？如果没有，是怎么避免的？**

**答：** 虽然有一批经验丰富的核心开发者，FreeBSD 依然不断吸引新的年轻贡献者。它是一套完整的操作系统，内核和用户空间都有，是学习操作系统如何运作的绝佳工具。FreeBSD 基金会与滑铁卢大学合作开展实习，开发用于教授操作系统基础的教育材料，FreeBSD 项目还参与了谷歌编程之夏（Google Summer of Code）长达 20 年——我们通过这些途径积极吸纳新贡献者。

主权技术机构（Sovereign Tech Agency）致力于投资开放数字基础设施，为未来打基础。它[最近委托](https://www.theregister.com/2024/10/01/freebsd_and_samba_funding/) 基金会开展工作，推动基础设施、安全、监管合规和开发者体验的改进，重点是让用户第一次为项目贡献代码的过程更简单。

最后，FreeBSD 的项目结构让新贡献者很容易找到自己的位置并产生影响。尽管业界普遍认为系统编程已经没什么难题，但仍有许多重要而令人兴奋的工作等着去做。FreeBSD 为这类创新提供了理想环境。FreeBSD 和 FreeBSD 基金会在经验与新视角之间取得平衡，确保开发者社区保持活力、不断进化。®
