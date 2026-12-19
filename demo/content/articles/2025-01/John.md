+++
title = "FreeBSD 基金会欢迎董事会新成员：John Baldwin"
template = "page.html"
weight = 41
date = 2026-12-17T19:50:56+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/Translated-articles/edit/main/2025-01/John.md"
nav_key = "articles/2025-01/John"
edit_path = "2025-01/John.md"
updated = "2026-12-17T19:50:56+08:00"
prev = { title = "如何安装和配置 Galene 视频会议服务器", path = "@/articles/2025-01/Video-Meeting.md" }
next = { title = "FreeBSD 与 HiFi 音频设置：比特完美、均衡器、实时处理", path = "@/articles/2025-01/hifi.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 257]
critical_text = "FreeBSD 基金会欢迎董事会新成员：John Baldwin\nFreeBSD 基金会欢迎董事会新成员：John Baldwin { freebsd 基金会欢迎董事会新成员 john baldwin} 原文：FreeBSD Foundation Welcomes New Board Member: John Baldwin 2025 年 6 月 27 日 在 FreeBSD 社区活跃多年的 John Baldwin，于 2025 年 6 月 10 日的年度会议上当选为 FreeBSD 基金会董事。我们与 John 聊了聊他与 FreeBSD 的渊源，以及他在任期内最想做成的事。 请简单介绍一下你自己，以及你是怎么与 FreeBSD 结缘的？ 我是在读本科时第一次接触 FreeBSD 的（应该是大一），当时装的是 2.1.7 版。第二年（大二）我才真正认真用起来：在宿舍里用 2.2.2 搭了个 NAT/PPP 路由器。第三年，我开始为 FreeBSD 文档项目做贡献，并于 1999 年 8 月获得提交权限。毕业后第一份工作，我选择去 BSDi 全职开发 FreeBSD，也正是在那里开始参与 SMPng 项目。 除了代码贡献，我还曾在核心团队（7 届）、发布工程团队以及新成立的源代码管理（srcmgr）团队任职。自 FreeBSD 期刊创刊以来，我一直是编辑委员会成员，并多年担任主席。我还帮忙组织过多次开发者与厂商峰会（包括 2001 年在波士顿 \nFreeBSD 基金会欢迎董事会新成员：John Baldwin {#freebsd-基金会欢迎董事会新成员-john-baldwin}\nFreeBSD 网络文章集锦\n目录\nFreeBSD 特色开发项目（滚动更新）\nzfs 速查手册\nFreeBSD 16.0 开发计划\nFreeBSD Jail 的安全性\nFreeBSD Jail 是容器吗？\nFrankenPad T25 上的 FreeBSD 14.3\nFreeBSD Jail 容器中的 Minecraft 服务器\nFreeBSD 15.0 开发计划\nZFS 启动环境中的其他 FreeBSD 版本\nZFS 启动环境详解\n使用 ZFS 启动环境更新 FreeBSD\nRealtek RTL8188CUS – USB 802.11n 无线网卡评测\n为什么是 FreeBSD？\n使用 Pacemaker 与 Corosync 构建 FreeBSD 集群\n在 FreeBSD 上以 lsblk(8) 风格列出块设备\n新型 ZFS 启动环境工具\nFreeBSD 企业级 1 PB 存储\n在 FreeBSD 容器上运行 RabbitMQ 集群"
+++
# FreeBSD 基金会欢迎董事会新成员：John Baldwin {#freebsd-基金会欢迎董事会新成员-john-baldwin}

- 原文：[FreeBSD Foundation Welcomes New Board Member: John Baldwin](https://freebsdfoundation.org/blog/freebsd-foundation-welcomes-new-board-member-john-baldwin/)
- 2025 年 6 月 27 日

<img width="225" height="225" alt="image" src="https://github.com/user-attachments/assets/ffdaa63f-f51d-493f-a0fb-0fa74ec11b62" />

在 FreeBSD 社区活跃多年的 John Baldwin，于 2025 年 6 月 10 日的年度会议上当选为 FreeBSD 基金会董事。我们与 John 聊了聊他与 FreeBSD 的渊源，以及他在任期内最想做成的事。

**请简单介绍一下你自己，以及你是怎么与 FreeBSD 结缘的？**

我是在读本科时第一次接触 FreeBSD 的（应该是大一），当时装的是 2.1.7 版。第二年（大二）我才真正认真用起来：在宿舍里用 2.2.2 搭了个 NAT/PPP 路由器。第三年，我开始为 FreeBSD 文档项目做贡献，并于 1999 年 8 月获得提交权限。毕业后第一份工作，我选择去 BSDi 全职开发 FreeBSD，也正是在那里开始参与 SMPng 项目。

除了代码贡献，我还曾在核心团队（7 届）、发布工程团队以及新成立的源代码管理（srcmgr）团队任职。自 FreeBSD 期刊创刊以来，我一直是编辑委员会成员，并多年担任主席。我还帮忙组织过多次开发者与厂商峰会（包括 2001 年在波士顿 USENIX ATC 上提议举办首届“devsummit”，也就是开发者峰会）。

**你为什么热衷于在 FreeBSD 基金会董事会任职？**

过去我觉得，在“项目”一侧担任各种角色，比在基金会董事会更能发挥我的作用（而且我也不想当个挂名董事，只是为了“集齐所有头衔”）。不过，在最后一届核心团队任期结束后，再加上其间发生的一些事情，我认为现在可以帮上董事会的忙。我既能把开发者社区的脉搏带进去，也能驳斥外界所谓基金会与项目其他领域脱节的说法。

**基金会的工作中，什么让你感到兴奋？**

我亲眼见过基金会对项目的支持：在新泽西州 Bridgewater 的数据中心给机器上架、清点；与多位工作人员一起筹办峰会（帮助很大！）；在期刊编辑委员会任职，等等。基金会长期以来一直支持着项目。

**你希望通过新的领导角色为组织和社区带来什么？**

上面已经答了一部分，主要是加强开发者社区与基金会之间的联系。我对非营利组织也有一些有限的经验：既当过“大额”（姑且这么说）捐赠人，也在几个教会董事会任过职（其中一次是为购置场所筹款的专项活动）。

**你认为你的背景和经验如何补充现有的董事会？**

我认为，在当前董事会中，我能承担的主要角色，是一个外界看来仍活跃于开发者社区日常事务的人。
