+++
title = "AsiaBSDCon 2023 旅行报告：Chih-Hsin Chang"
template = "page.html"
weight = 124
date = 2026-12-17T05:15:28+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/Translated-articles/edit/main/2000-2023/Chih-Hsin.md"
nav_key = "articles/2000-2023/Chih-Hsin"
edit_path = "2000-2023/Chih-Hsin.md"
updated = "2026-12-17T05:15:28+08:00"
prev = { title = "BSDCan 2023 旅行报告：Jake Freeland", path = "@/articles/2000-2023/Jake.md" }
next = { title = "FreeBSD 基金会欢迎新成员加入", path = "@/articles/2000-2023/ff-Members.md" }
font_preload = [5, 6, 7, 9, 11, 13, 27, 28, 29, 30, 166, 257]
critical_text = "AsiaBSDCon 2023 旅行报告：Chih-Hsin Chang\nAsiaBSDCon 2023 旅行报告：Chih Hsin Chang { asiabsdcon 2023 旅行报告 chih hsin chang} 原文：AsiaBSDCon 2023 Trip Report: Chih Hsin Chang 2023 年 5 月 4 日 作者：Chih Hsin Chang 我最近参加了开发峰会和 AsiaBSDCon 2023，很高兴在此汇报。FreeBSD 基金会慷慨资助了此次行程，我非常感激能有这个机会。在开发峰会上，我做了场演讲，介绍 FreeBSD 上的 OpenStack 项目现状。能向社区分享进展，并谈谈一路上遇到的挑战，我很兴奋。演讲反响不错，其他与会者也提出了宝贵意见和建议，有助于我们进一步完善项目。总的来说，能和大家分享我们的工作、与社区成员合作，是一次很棒的体验。 在我演讲的问答环节，Richard Yao 给了我一些技巧，用来排查我遇到的 bhyve 嵌套虚拟化问题。这些建议很有帮助，推进项目时能帮我们省下时间和资源。 项目的一大难题是，OpenStack Neutron 大量依赖 Linux bridge 和网络命名空间，而 FreeBSD 世界里没有这些东西。我有机会与 Kristof Provost 讨论了这一点。向他请教、与他交流之后，我对网络移植部分的下一步更有信心。我们打算用 FreeBSD 世界的对应方\nAsiaBSDCon 2023 旅行报告：Chih-Hsin Chang {#asiabsdcon-2023-旅行报告-chih-hsin-chang}\nFreeBSD 网络文章集锦\n目录\nFreeBSD 特色开发项目（滚动更新）\nzfs 速查手册\nFreeBSD 16.0 开发计划\nFreeBSD Jail 的安全性\nFreeBSD Jail 是容器吗？\nFrankenPad T25 上的 FreeBSD 14.3\nFreeBSD Jail 容器中的 Minecraft 服务器\nFreeBSD 15.0 开发计划\nZFS 启动环境中的其他 FreeBSD 版本\nZFS 启动环境详解\n使用 ZFS 启动环境更新 FreeBSD\nRealtek RTL8188CUS – USB 802.11n 无线网卡评测\n为什么是 FreeBSD？\n使用 Pacemaker 与 Corosync 构建 FreeBSD 集群\n在 FreeBSD 上以 lsblk(8) 风格列出块设备\n新型 ZFS 启动环境工具\nFreeBSD 企业级 1 PB 存储\n在 FreeBSD 容器上运行 RabbitMQ 集群"
+++
# AsiaBSDCon 2023 旅行报告：Chih-Hsin Chang {#asiabsdcon-2023-旅行报告-chih-hsin-chang}

- 原文：[AsiaBSDCon 2023 Trip Report: Chih-Hsin Chang](https://freebsdfoundation.org/blog/asiabsdcon-2023-trip-report/)
- 2023 年 5 月 4 日
- 作者：Chih-Hsin Chang

我最近参加了开发峰会和 AsiaBSDCon 2023，很高兴在此汇报。FreeBSD 基金会慷慨资助了此次行程，我非常感激能有这个机会。在开发峰会上，我做了场演讲，介绍 FreeBSD 上的 OpenStack 项目现状。能向社区分享进展，并谈谈一路上遇到的挑战，我很兴奋。演讲反响不错，其他与会者也提出了宝贵意见和建议，有助于我们进一步完善项目。总的来说，能和大家分享我们的工作、与社区成员合作，是一次很棒的体验。

在我演讲的问答环节，Richard Yao 给了我一些技巧，用来排查我遇到的 bhyve 嵌套虚拟化问题。这些建议很有帮助，推进项目时能帮我们省下时间和资源。

项目的一大难题是，OpenStack Neutron 大量依赖 Linux bridge 和网络命名空间，而 FreeBSD 世界里没有这些东西。我有机会与 Kristof Provost 讨论了这一点。向他请教、与他交流之后，我对网络移植部分的下一步更有信心。我们打算用 FreeBSD 世界的对应方案来解决：pf 对应 iptables，vnet 对应 Linux 命名空间，epair 对应 veth。这次交流极其宝贵，将帮助我们在项目的这一关键环节取得进展。

我还遇到一位来自 UPB 的演讲者，他承担了 OpenStack Nova 的移植任务。交谈中，我了解到项目可能面临哪些障碍，这些经验十分宝贵。这次交流让我受益匪浅，有助于我们预见潜在挑战并制定对策。

论文报告第一天，由 Mike Chu 的精彩演讲开场。我在云计算行业工作多年，主要在 Linux 世界里。我对 BSD 世界里类似的工具、方案乃至生态也很感兴趣。Mike 的演讲展示了 FreeBSD 容器生态中缺失的那块拼图，即构建、管理和分发 FreeBSD 容器的能力。演讲结束后，我们一起吃午饭，聊了聊 FreeBSD jail 和 Linux 容器的理念。这次讨论很有收获。

第一天有很多 bhyve 专题报告，我听了大部分。很高兴看到 bhyve 的功能如此丰富。这也提醒我，目前 FreeBSD 上的 OpenStack 项目只集成了 bhyve 的核心功能，今后还有很多工作要做。

AsiaBSDCon 2023 的最后一天，我听了两场演讲，主讲人是我大学的同学，主题分别是 VT-IME 和 wtap(4)。这两项工作都显示出为 FreeBSD 做贡献的巨大潜力，他们内核开发功底扎实，令我惊叹。我很荣幸能与他们面对面讨论这些出色的工作，了解他们是怎么走到今天的。得知这些开发者的非技术背景，也很有意思。

总的来说，参加 AsiaBSDCon 2023 是一次宝贵的经历。我展示了 FreeBSD 上的 OpenStack 项目现状，向该领域的其他专家学习，也获得了有价值的见解，这些都将帮助我们在这一重要项目上取得进展。
