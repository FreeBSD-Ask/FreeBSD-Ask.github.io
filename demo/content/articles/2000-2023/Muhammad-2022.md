+++
title = "EuroBSDCon 2022 旅行报告：Muhammad Moinur Rahman"
template = "page.html"
weight = 129
date = 2026-12-17T05:15:28+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/Translated-articles/edit/main/2000-2023/Muhammad-2022.md"
nav_key = "articles/2000-2023/Muhammad-2022"
edit_path = "2000-2023/Muhammad-2022.md"
updated = "2026-12-17T05:15:28+08:00"
prev = { title = "EuroBSDCon 2022 旅行报告：Patrick McEvoy", path = "@/articles/2000-2023/Patrick.md" }
next = { title = "遇见 2022 年 FreeBSD 谷歌编程之夏学生：Bojan Novković", path = "@/articles/2000-2023/Bojan-2022.md" }
font_preload = [5, 6, 7, 8, 9, 10, 11, 13, 27, 28, 29, 30, 257]
critical_text = "EuroBSDCon 2022 旅行报告：Muhammad Moinur Rahman\nEuroBSDCon 2022 旅行报告：Muhammad Moinur Rahman { eurobsdcon 2022 旅行报告 muhammad moinur rahman} EuroBSDCon 2022 Trip Report: Muhammad Moinur Rahman 2022 年 11 月 14 日 Muhammad Moinur Rahman FreeBSD 基金会慷慨资助了我参加 EuroBSDCon 的行程，我非常感激能够亲自参加此次活动。EuroBSDCon 2022 是我参加的首次 BSD 会议，但绝不会是最后一场。我从 2003 年起就为 ports 树提交补丁，从 2014 年起成为热心的 Ports 提交者。我维护着 800 多个 Ports，最近对 src 树产生了浓厚兴趣。我开始与基金会的工作人员合作，把 Pre Commit CI（持续集成）引入 src 树，由 Li Wen 指导我。最近我为 src 树移植了 Cirrus CI 流水线，目前仍在等待审核。我参加这次会议，就是想展示这些更新、听取反馈，更好地了解开发者对这套系统有什么期望，再把这些想法用到我们的 CI 系统里。 我比会议提前一天抵达维也纳，因为我刚刚卸任核心小组秘书长一职，便趁机和现任（第十二届核心小组）及前任核心小组的成员待了一段时间。核心小组的交接通常在 BSDCan 的\nEuroBSDCon 2022 旅行报告：Muhammad Moinur Rahman {#eurobsdcon-2022-旅行报告-muhammad-moinur-rahman}\nFreeBSD 网络文章集锦\n目录\nFreeBSD 特色开发项目（滚动更新）\nzfs 速查手册\nFreeBSD 16.0 开发计划\nFreeBSD Jail 的安全性\nFreeBSD Jail 是容器吗？\nFrankenPad T25 上的 FreeBSD 14.3\nFreeBSD Jail 容器中的 Minecraft 服务器\nFreeBSD 15.0 开发计划\nZFS 启动环境中的其他 FreeBSD 版本\nZFS 启动环境详解\n使用 ZFS 启动环境更新 FreeBSD\nRealtek RTL8188CUS – USB 802.11n 无线网卡评测\n为什么是 FreeBSD？\n使用 Pacemaker 与 Corosync 构建 FreeBSD 集群\n在 FreeBSD 上以 lsblk(8) 风格列出块设备\n新型 ZFS 启动环境工具\nFreeBSD 企业级 1 PB 存储\n在 FreeBSD 容器上运行 RabbitMQ 集群"
+++
# EuroBSDCon 2022 旅行报告：Muhammad Moinur Rahman {#eurobsdcon-2022-旅行报告-muhammad-moinur-rahman}

- [EuroBSDCon 2022 Trip Report: Muhammad Moinur Rahman](https://freebsdfoundation.org/blog/eurobsdcon-2022-trip-report-muhammad-moinur-rahman/)
- 2022 年 11 月 14 日
- Muhammad Moinur Rahman

FreeBSD 基金会慷慨资助了我参加 EuroBSDCon 的行程，我非常感激能够亲自参加此次活动。EuroBSDCon 2022 是我参加的首次 BSD 会议，但绝不会是最后一场。我从 2003 年起就为 ports 树提交补丁，从 2014 年起成为热心的 Ports 提交者。我维护着 800 多个 Ports，最近对 src 树产生了浓厚兴趣。我开始与基金会的工作人员合作，把 Pre Commit CI（持续集成）引入 src 树，由 Li-Wen 指导我。最近我为 src 树移植了 Cirrus-CI 流水线，目前仍在等待审核。我参加这次会议，就是想展示这些更新、听取反馈，更好地了解开发者对这套系统有什么期望，再把这些想法用到我们的 CI 系统里。

我比会议提前一天抵达维也纳，因为我刚刚卸任核心小组秘书长一职，便趁机和现任（第十二届核心小组）及前任核心小组的成员待了一段时间。核心小组的交接通常在 BSDCan 的晚宴上进行，但线下 BSDCan 已经取消，核心小组决定改在 EuroBSDCon 上完成。这也让我有机会与现任核心小组秘书长合作，交接一些流程工作。不幸的是，Sergio 因意外情况无法出席，这事没能办成。不过我们最后还是聊了聊第十一届和第十二届核心小组过去与现在的各项任务。

开发者峰会非常有趣，让我们了解其他开发者在做什么，以及开发者有哪些期望。会议重点关注 src/ports/doc 树的代码设计与实现。我也在一场分会中讲了我们 CI 流水线的情况。开幕环节有自我介绍，大家还聊了自己最喜欢 FreeBSD 的哪些方面，我觉得很受启发。这也让我有机会认识其他提交者：我和他们通过邮件、IRC 联系过，却从未见过面。

第二天，EuroBSDCon 正式开始。当天以 Frank Karlitschek 的主题演讲开场，内容重要，但最终偏向于宣传推介。Eirik Øverby 的合规性演讲也很有意思。他是 EuroBSDCon 的常客，讲的是如何只用 FreeBSD 及其衍生产品运行支付系统，总是很有启发性，尤其是他们必须满足不同支付网关要求、统一不同证书标准的那些案例。随后，我听了 Brooks Davis 关于如何添加系统调用（syscall）的讲座，这非常吸引我，也激发了我在 src 树上工作的兴趣。午餐很棒，之后会议继续，有趣的主题不少，我选了 Mateusz Piotrowski 的 DTrace 和 eBPF 讲座。这次讲座很有意思，他本人也在研究这个题目，并简要比较了 DTrace 与 eBPF 的性能开销。接着是 Allan Jude 讲 ZFS 上的 NVMe，介绍如何调优和定制，以充分发挥 ZFS 和 NVMe 的性能。这场演讲很不错；我也在研究同样的话题，不过只能在 Linux 上做，正好拿来对比。当天最后一场讲座是 bhyve 的 GPU 直通，我期待已久，内容却不如预期：讲者展示的还是去年的基准测试，近期没有做任何改进。当天最后是在维也纳一座老建筑里举行的联谊活动，建筑古典而雅致。

最后一天以 Dylan Beattie 关于遗留代码的有趣讲座开场。随后 John Baldwin 讲了如何为 DDB 内核调试器编写自定义命令；我也对 src 树感兴趣，所以这给我的阅读清单添了一项好内容。接着是 Drew Gallatin 的演讲。听人讲 Netflix 如何靠单台服务器以 800Gbps 的线速提供内容，总能学到各种技巧；他们每年都把规模翻一倍，看着很有意思。随后是 Goran Mekić 关于 FreeBSD 低延迟音频处理的讲座。最后我打算去听 Michael Dexter 的讲座，讲的是如何综合运用各种调整，把 FreeBSD 系统做得更小、启动更快。其他 BSD 发行版的论文也很有意思，但总是三个分会场同时进行，很难取舍；作为 FreeBSD 开发者，我尽量选择与 FreeBSD 相关的讲座。

总而言之，我非常感谢 FreeBSD 基金会支付我前往 EuroBSDCon 的差旅费用。这不仅是一次极好的学习经历，也让我能够与社区其他成员讨论若干问题。IRC 和邮件固然有用，却比不上面对面交流的沟通质量。用邮件或 IRC 沟通总少了一点东西，那就是讨论的沉浸感。我期待今后能参加更多的 BSD 开发峰会和会议。
