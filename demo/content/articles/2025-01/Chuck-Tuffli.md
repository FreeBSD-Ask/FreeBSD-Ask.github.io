+++
title = "Chuck Tuffli 的 BSDCan 2025 旅行报告"
template = "page.html"
weight = 37
date = 2026-12-18T00:41:12+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/Translated-articles/edit/main/2025-01/Chuck-Tuffli.md"
nav_key = "articles/2025-01/Chuck-Tuffli"
edit_path = "2025-01/Chuck-Tuffli.md"
updated = "2026-12-18T00:41:12+08:00"
prev = { title = "简单而轻松的 FreeBSD Jail", path = "@/articles/2025-01/jails.md" }
next = { title = "Mark Johnston 的 BSDCan 2025 旅行报告", path = "@/articles/2025-01/Mark.md" }
font_preload = [5, 6, 7, 9, 11, 13, 14, 27, 28, 29, 30, 257]
critical_text = "Chuck Tuffli 的 BSDCan 2025 旅行报告\nChuck Tuffli 的 BSDCan 2025 旅行报告 { chuck tuffli 的 bsdcan 2025 旅行报告} 原文：BSDCan 2025 Trip Report – Chuck Tuffli 2025 年 7 月 11 日 作者：Chuck Tuffli FreeBSD 基金会慷慨赞助了我前往渥太华参加 BSDCan 2025 大会和 FreeBSD 开发者峰会的行程。活动为期四天，前两天是开发者峰会，后两天是大会，地点和往年一样，仍在渥太华大学。 我及时赶到渥太华，参加了 Father and Sons（ 译者注：一家酒吧 ）的 Goat BoF（ 译者注：非正式聚会 ）。除了能摸摸 Groff the BSD（ 译者注：一头山羊 ）之外，这也是个绝佳的机会，能和一年才见一面的老朋友叙旧，还能结识几位新朋友。经过一天的奔波，我回到 U90 的房间，为开发者峰会第一天的活动养精蓄锐。 开发者峰会第一天以 FreeBSD 基金会的演讲开场，内容涵盖社区调查、透明度工作以及软件开发项目，尤其是改善笔记本支持的工作。团队为了让 FreeBSD 成为更有吸引力的日常主力系统而如此专注投入，令人振奋。 接着核心团队做了汇报，强调了几项长期工作：审查章程以应对近期的挑战，重新构想 DocEng（文档工程）团队的角色，以及规划技术路线图。这份路线图有多个用途，比如为问“\nChuck Tuffli 的 BSDCan 2025 旅行报告 {#chuck-tuffli-的-bsdcan-2025-旅行报告}\nFreeBSD 网络文章集锦\n目录\nFreeBSD 特色开发项目（滚动更新）\nzfs 速查手册\nFreeBSD 16.0 开发计划\nFreeBSD Jail 的安全性\nFreeBSD Jail 是容器吗？\nFrankenPad T25 上的 FreeBSD 14.3\nFreeBSD Jail 容器中的 Minecraft 服务器\nFreeBSD 15.0 开发计划\nZFS 启动环境中的其他 FreeBSD 版本\nZFS 启动环境详解\n使用 ZFS 启动环境更新 FreeBSD\nRealtek RTL8188CUS – USB 802.11n 无线网卡评测\n为什么是 FreeBSD？\n使用 Pacemaker 与 Corosync 构建 FreeBSD 集群\n在 FreeBSD 上以 lsblk(8) 风格列出块设备\n新型 ZFS 启动环境工具\nFreeBSD 企业级 1 PB 存储\n在 FreeBSD 容器上运行 RabbitMQ 集群"
+++
# Chuck Tuffli 的 BSDCan 2025 旅行报告 {#chuck-tuffli-的-bsdcan-2025-旅行报告}

- 原文：[BSDCan 2025 Trip Report – Chuck Tuffli](https://freebsdfoundation.org/blog/bsdcan-2025-trip-report-chuck-tuffli/)
- 2025 年 7 月 11 日
- 作者：Chuck Tuffli

FreeBSD 基金会慷慨赞助了我前往渥太华参加 BSDCan 2025 大会和 FreeBSD 开发者峰会的行程。活动为期四天，前两天是开发者峰会，后两天是大会，地点和往年一样，仍在渥太华大学。

我及时赶到渥太华，参加了 Father and Sons（**译者注：一家酒吧**）的 Goat BoF（**译者注：非正式聚会**）。除了能摸摸 Groff the BSD（**译者注：一头山羊**）之外，这也是个绝佳的机会，能和一年才见一面的老朋友叙旧，还能结识几位新朋友。经过一天的奔波，我回到 U90 的房间，为开发者峰会第一天的活动养精蓄锐。

开发者峰会第一天以 FreeBSD 基金会的演讲开场，内容涵盖社区调查、透明度工作以及软件开发项目，尤其是改善笔记本支持的工作。团队为了让 FreeBSD 成为更有吸引力的日常主力系统而如此专注投入，令人振奋。

接着核心团队做了汇报，强调了几项长期工作：审查章程以应对近期的挑战，重新构想 DocEng（文档工程）团队的角色，以及规划技术路线图。这份路线图有多个用途，比如为问“我能帮上什么忙？”的新贡献者指路，并协调社区与 FreeBSD 基金会等组织之间的工作。

项目的 AI 政策引发了与会者和核心团队的大量讨论。拟议政策禁止使用 AI 或 LLM 生成的材料（好奇者可看 Phabricator 审查 D50650；**译者注：即 <https://reviews.freebsd.org/D50650>**），原因是可能存在开源许可证违规。共识是不应禁止 AI，例如应允许用 AI 校对提交信息，Ports 中也可以包含 AI 工具。

午餐后，srcmgr（源代码管理）团队介绍了他们的使命：减少新开发者遇到的阻力，并提高所有开发者的生产力。他们详述了当前的活动，如自动 MFC 提交、集中清 bug 的活动，还有一个雄心勃勃的目标：整合项目工具（Phabricator、Bugzilla 和 GitHub）。

当天还包括两场行业演讲：Verisign 介绍了操作系统多样性要求如何促使他们在基础设施中部署 FreeBSD，而 NVIDIA 则讨论了向 FreeBSD 的 mlx5 驱动添加 IPSec 卸载。

开发者峰会第二天，Alpha-Omega Project 做了关于软件供应链安全的开场演讲。该项目 2021 年启动，由 Microsoft、Google 和 Amazon 资助，旨在帮助改善开源软件的安全性。演讲对他们在改善安全方面哪些做法有效、哪些无效，给出了许多精彩的见解。

这次会议没有像往年那样用典型的“have, need, want”环节来征集下一版 FreeBSD 想要的功能，而是集中讨论 15.0 版本发布前还需收尾的事项。15.0 的主要变化是以大量软件包的形式分发操作系统（即“pkg-base”），而不是传统的那几个较大的分发集。这一变更备受期待，但讨论显示还有不少细节要一一敲定。其他议题包括把基本系统中的 OpenSSL 升级到新的 LTS 版本，以及弃用部分 32 位架构。

本届开发者峰会新增了轮转对话环节：两名开发者互相交谈，主题不限，不管是否与 FreeBSD 有关；每隔五分钟，就换另一名开发者替下其中一人。这个环节非常有趣，希望明年还能再来。

晚间的黑客休息室里，我有机会回头处理几年前一个未完成的项目。我曾指导一名谷歌编程之夏的学生做一项雄心勃勃的项目：为内核添加 SquashFS 驱动。学生做得很棒，但时间不够，代码没能提交。FreeBSD 开发者 Kyle Evans 觉得这项工作很有潜力，花时间让代码更接近可提交的状态。我把 Kyle 的修改 rebase 到当前 FreeBSD 内核，用 kyua 写了一些集成测试，并与 Alex Ziaee 合作，为驱动添加了手册页。

今年 BSDCan 的讲座内容丰富、妙趣横生，日程安排好几次让我不得不在同一时段的两个讲座中二选一。让我印象深刻的几场有：

- Stefano Marinelli 的“Why (and how) we’re migrating Linux servers to the BSDs”（我们为何，以及如何将 Linux 服务器迁移到 BSD），讲述了他用开源软件为客户解决问题的经历。他的故事不仅引人入胜，还提供了一个案例：BSD 操作系统的稳定性和可靠性，加上务实的“解决问题”思路，使客户的疑问从“还有 Linux 以外的选择？”变成“更多 jail，请”。演讲充满热情与感染力，给我的 FreeBSD 电池充了电。
- Hans-Jörg Höxer 讨论了 OpenBSD 中针对 AMD 硬件的“Confidential Computing”（机密计算）支持，目标是在不受信任的环境（比如超大规模云厂商的数据中心）中保护虚拟机里的敏感数据。演讲回顾了此前在 AMD Secure Encrypted Virtualization（SEV，AMD 安全加密虚拟化）上的工作，既是为了交代背景，也是为了引出 SEV-ES 的新工作。鉴于 OpenBSD 在简洁、安全的设计上成绩斐然，我很想把这套工作移植到 FreeBSD 的 vmm 和 bhyve 上试试。
- Xe Iaso 的闪电演讲“I fight bots in my free time”（我在闲时对抗机器人），介绍了他们开发的 Anubis 软件——一款网页 AI 防火墙工具。听开发者讲如何为解决自己的问题动手去做，又很快发现许多人也有同样的困扰，实在有意思。

在大会的“走廊交流”中，我和另一位 FreeBSD 开发者 Allan Jude 有过一番有趣的交谈，聊的是他提出的把 bhyve 与 NVMe-oF 存储阵列连接起来的想法。正是这种偶遇、交流想法、说不定还能催生新项目的机会，让参加会议如此有价值。

大会闭幕环节有一向受欢迎的拍卖会，为 Ottawa Mission（**译者注：一家加拿大渥太华的社会服务组织**）筹款，由 Dan Langille 主持。亮点包括：

- 一名与会者不得不花 110 美元买回自己的外套
- Dan 拍卖一个 Trader Joe’s 的纸袋（**译者注：即精美的购物袋**），但得划掉随袋收据上他自己的信用卡信息

感谢 FreeBSD 基金会赞助我参加本次大会。
