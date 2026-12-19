+++
title = "为 FreeBSD 发声：FOSDEM 2025 参会报告"
template = "page.html"
weight = 50
date = 2026-12-17T23:27:05+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/Translated-articles/edit/main/2025-01/fosd.md"
nav_key = "articles/2025-01/fosd"
edit_path = "2025-01/fosd.md"
updated = "2026-12-17T23:27:05+08:00"
prev = { title = "FreeBSD 上的 ZFS 日志压缩", path = "@/articles/2025-01/zfs-log.md" }
next = { title = "谁在使用 FreeBSD（基金会官方版本）", path = "@/articles/2025-01/di-1.5-jie-shui-zai-shi-yong-freebsd.md" }
font_preload = [5, 6, 8, 9, 10, 13, 27, 28, 29, 30, 257]
critical_text = "为 FreeBSD 发声：FOSDEM 2025 参会报告\n为 FreeBSD 发声：FOSDEM 2025 参会报告 { 为 freebsd 发声 fosdem 2025 参会报告} 原文：Advocating for FreeBSD: A FOSDEM 2025 Trip Report 作者：Tom Jones 2025 年 4 月 8 日 过去十年，我一直在开发开源软件，也常参加各种会议，但从没像上个周末那样回答过这么多关于 FreeBSD 的问题。 2025 年 2 月的第一个周末，我越过北海，第三次来到布鲁塞尔，以一种全新的方式体验 FOSDEM。 FOSDEM 可以说是全球规模最大的开源会议。每年 1 月底的一个周末，布鲁塞尔自由大学校园对外开放，近一万名开发者、用户、推广者和好奇人士涌进校园。 为了让这么多人尽兴，FOSDEM 2025 设了 78 条议程轨道：主轨道占据了能容纳 3000 人的巨型讲堂，还有许许多多 Devroom（开发者房间），为较小的社区提供分享最新想法和进展的窗口。今年 BSD Devroom 回归，共 8 场讲座，所有主流 BSD 项目都贡献了演讲。 我只抽空溜去 BSD Devroom 讲了一场“Writing About FreeBSD”（撰写 FreeBSD 相关内容），其余 1000 场讲座都放过了，周末剩下的时间都在 FreeBSD 展台值守。 除了 Devroom 里的讲座和活动，FOSD\n为 FreeBSD 发声：FOSDEM 2025 参会报告 {#为-freebsd-发声-fosdem-2025-参会报告}\nFreeBSD 网络文章集锦\n目录\nFreeBSD 特色开发项目（滚动更新）\nzfs 速查手册\nFreeBSD 16.0 开发计划\nFreeBSD Jail 的安全性\nFreeBSD Jail 是容器吗？\nFrankenPad T25 上的 FreeBSD 14.3\nFreeBSD Jail 容器中的 Minecraft 服务器\nFreeBSD 15.0 开发计划\nZFS 启动环境中的其他 FreeBSD 版本\nZFS 启动环境详解\n使用 ZFS 启动环境更新 FreeBSD\nRealtek RTL8188CUS – USB 802.11n 无线网卡评测\n为什么是 FreeBSD？\n使用 Pacemaker 与 Corosync 构建 FreeBSD 集群\n在 FreeBSD 上以 lsblk(8) 风格列出块设备\n新型 ZFS 启动环境工具\nFreeBSD 企业级 1 PB 存储\n在 FreeBSD 容器上运行 RabbitMQ 集群"
+++
# 为 FreeBSD 发声：FOSDEM 2025 参会报告 {#为-freebsd-发声-fosdem-2025-参会报告}

- 原文：[Advocating for FreeBSD: A FOSDEM 2025 Trip Report](https://freebsdfoundation.org/blog/advocating-for-freebsd-a-fosdem-2025-trip-report/)
- 作者：Tom Jones
- 2025 年 4 月 8 日

过去十年，我一直在开发开源软件，也常参加各种会议，但从没像上个周末那样回答过这么多关于 FreeBSD 的问题。

2025 年 2 月的第一个周末，我越过北海，第三次来到布鲁塞尔，以一种全新的方式体验 [FOSDEM](https://fosdem.org/2025/)。

FOSDEM 可以说是全球规模最大的开源会议。每年 1 月底的一个周末，布鲁塞尔自由大学校园对外开放，近一万名开发者、用户、推广者和好奇人士涌进校园。

为了让这么多人尽兴，FOSDEM 2025 设了 78 条议程轨道：主轨道占据了能容纳 3000 人的巨型讲堂，还有许许多多 Devroom（开发者房间），为较小的社区提供分享最新想法和进展的窗口。今年 BSD Devroom 回归，共 8 场讲座，所有主流 BSD 项目都贡献了演讲。

![](https://freebsdfoundation.org/wp-content/uploads/2025/04/fosdem25-300x225.jpg "FreeBSD stickers and at BSD table")

我只抽空溜去 [BSD Devroom](https://fosdem.org/2025/schedule/track/bsd/) 讲了一场“Writing About FreeBSD”（撰写 FreeBSD 相关内容），其余 1000 场讲座都放过了，周末剩下的时间都在 FreeBSD 展台值守。

除了 Devroom 里的讲座和活动，FOSDEM 还给一些精选的开源项目提供展台空间。项目可以借此宣传，用户也能在这里见到开发者；项目还可以向全世界推销自己的优点和新版本，有时还能送出贴纸。

FOSDEM 2025 上，我答应帮忙组织 FreeBSD 项目的展台。几位项目成员一起帮忙，两天里几乎不停地跟人讲为什么值得用 FreeBSD。我们送出了寄给我的 750 张项目贴纸，还有一位社区成员带来的几千张。

新老 FreeBSD 用户都来跟我们打招呼，说了不少好话；我们也借机向许多对这个项目不熟悉甚至完全陌生的人“推销”了 FreeBSD。

Rodrigo（rodrigo@，他也协助组织 BSD Devroom）带来了更多贴纸，其中包括

![](https://freebsdfoundation.org/wp-content/uploads/2025/04/beastie-cup-225x300.jpg)

FreeBSD 项目早期的经典 logo（在“Orb”标志出现之前的版本），还有 Paduka Jorat 打印的 jail 速查表（很快就被人一抢而空），以及一些马克杯。Rodrigo 打印的马克杯上印着 Michael W. Lucas（译注：原文拼作 Lukas）所著《TLS Mastery》中的插画：BSD 小恶魔摆出蒙克《呐喊》里的姿态。他的妻子起初怀疑这些杯子卖不出去，但到周六正式开场前，10 个杯子已全部售罄。

除了给每个凑到桌前的人贴纸，我们还回答了许多问题。问题的范围之广，颇有启发性：一旦越过“什么是 FreeBSD”，这些问题就能很好地提示我们在哪些方面需要解释得更清楚，无论现场还是线上。

以下是一些典型问题：

- FreeBSD 支持什么桌面环境？
- FreeBSD 可以做什么？
- 我能拿个贴纸吗？
- 谁在用 FreeBSD？
- 为什么选择 FreeBSD 而不是某个 Linux 发行版？
- 你能说服我这位朋友用 FreeBSD 吗？
- FreeBSD 能跑容器吗？

我觉得“能运行什么”和“我能用 FreeBSD 做什么”这类问题非常有趣。这说明人们是在拿我们跟定位更专门的 Linux 发行版相比；而在这样的环境里，我们是一个通用操作系统，反而格外突出。

大家问的问题确实有一条主线。身在操作系统开发圈子里，很容易以为别人都知道你知道的事（其实我每天都在惊叹自己知识的边界）。能向别人解释清楚：我们不光有一整套操作系统，还能运行几乎你能想到的所有软件，而且跑得很好——这很有意义。人们有时确实会忽视我们，但在大多数使用场景中，我认为我们不止是有竞争力。

FOSDEM 2025 对我来说是一次很棒的经历。见到新老朋友，真让人愉快。这也是我第一次见到在 FreeBSD 基金会工作的其他几位工程师，大家一起聊了一个周末的 FreeBSD 有多棒。

来自社区的提问，以及大家对贴纸（和马克杯！）的反应，给了我一大堆点子：今后该怎样更好地展示这个项目。人际交流是把项目介绍给新人的最佳方式，不过演示也很有吸引力，是开启对话的好办法。

我希望 2026 年还能再去 FOSDEM。如果能成行，来 FreeBSD 展台的人会看到一些真正的新鲜玩意儿，可以现场体验，也许还能带回家。
