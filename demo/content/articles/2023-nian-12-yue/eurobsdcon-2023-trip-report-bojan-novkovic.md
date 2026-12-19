+++
title = "EuroBSDCon 2023 旅行报告——Bojan Novković"
template = "page.html"
weight = 77
date = 2026-12-17T03:05:37+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/Translated-articles/edit/main/2023-nian-12-yue/eurobsdcon-2023-trip-report-bojan-novkovic.md"
nav_key = "articles/2023-nian-12-yue/eurobsdcon-2023-trip-report-bojan-novkovic"
edit_path = "2023-nian-12-yue/eurobsdcon-2023-trip-report-bojan-novkovic.md"
updated = "2026-12-17T03:05:37+08:00"
prev = { title = "介绍来 FreeBSD 的学生", path = "@/articles/2023-nian-12-yue/introducing-students-to-freebsd.md" }
next = { title = "什么是开发播客？FreeBSD 项目的演变", path = "@/articles/2023-nian-12-yue/what-the-dev-podcast-the-evolution-of-the-freebsd-project.md" }
font_preload = [5, 6, 7, 8, 9, 13, 27, 28, 29, 30, 257]
critical_text = "EuroBSDCon 2023 旅行报告——Bojan Novković\nEuroBSDCon 2023 旅行报告——Bojan Novković { eurobsdcon 2023 旅行报告——bojan novkovic} 原文链接： 作者：Bojan Novković 译者：Canvis Me & ChatGPT 2023 年 10 月 20 日 今年，我十分荣幸地获得 FreeBSD 基金会的旅行资助，得以参加在葡萄牙科英布拉举行的 EuroBSDcon。 我于 9 月 13 日抵达科英布拉，次日一早便前往 FreeBSD 开发者峰会。峰会第一天的日程排得很满。参加完开幕会议、了解了 FreeBSD 基金会团队的最新动态后，我与 Mark Johnston 碰头，审查并提交了今年谷歌编程之夏项目剩下的一些补丁。在附近的学生食堂匆匆吃过午饭，我又去听了 Sergio 讲解 FreeBSD.org 新版网站设计的演讲。 随后，Greg Wallace 介绍了 SWOT 分析的概念，并组织了一个互动环节。我们分成小组，围绕项目的优势、劣势等方面集思广益。当天最后一场是 Jordan Hubbard 的演讲，讲 FreeBSD 项目的早期历史，也穿插了他个人与这个项目的渊源。可惜我的演讲挪到了第二天，所以最后一场结束后，我与 Li Wen Hsu 聊了聊如何把我准备展示的工作用于 FreeBSD CI 流程中的性能回归测试。 开发者峰会第二天以我的演讲开\nEuroBSDCon 2023 旅行报告——Bojan Novković {#eurobsdcon-2023-旅行报告——bojan-novkovic}\nFreeBSD 网络文章集锦\n目录\nFreeBSD 特色开发项目（滚动更新）\nzfs 速查手册\nFreeBSD 16.0 开发计划\nFreeBSD Jail 的安全性\nFreeBSD Jail 是容器吗？\nFrankenPad T25 上的 FreeBSD 14.3\nFreeBSD Jail 容器中的 Minecraft 服务器\nFreeBSD 15.0 开发计划\nZFS 启动环境中的其他 FreeBSD 版本\nZFS 启动环境详解\n使用 ZFS 启动环境更新 FreeBSD\nRealtek RTL8188CUS – USB 802.11n 无线网卡评测\n为什么是 FreeBSD？\n使用 Pacemaker 与 Corosync 构建 FreeBSD 集群\n在 FreeBSD 上以 lsblk(8) 风格列出块设备\n新型 ZFS 启动环境工具\nFreeBSD 企业级 1 PB 存储\n在 FreeBSD 容器上运行 RabbitMQ 集群"
+++
# EuroBSDCon 2023 旅行报告——Bojan Novković {#eurobsdcon-2023-旅行报告——bojan-novkovic}

- 原文链接：<https://freebsdfoundation.org/blog/eurobsdcon-2023-trip-report-bojan-novkovic/>
- 作者：Bojan Novković
- 译者：Canvis-Me & ChatGPT

2023 年 10 月 20 日

今年，我十分荣幸地获得 FreeBSD 基金会的旅行资助，得以参加在葡萄牙科英布拉举行的 EuroBSDcon。

我于 9 月 13 日抵达科英布拉，次日一早便前往 FreeBSD 开发者峰会。峰会第一天的日程排得很满。参加完开幕会议、了解了 FreeBSD 基金会团队的最新动态后，我与 Mark Johnston 碰头，审查并提交了今年谷歌编程之夏项目剩下的一些补丁。在附近的学生食堂匆匆吃过午饭，我又去听了 Sergio 讲解 FreeBSD.org 新版网站设计的演讲。

随后，Greg Wallace 介绍了 SWOT 分析的概念，并组织了一个互动环节。我们分成小组，围绕项目的优势、劣势等方面集思广益。当天最后一场是 Jordan Hubbard 的演讲，讲 FreeBSD 项目的早期历史，也穿插了他个人与这个项目的渊源。可惜我的演讲挪到了第二天，所以最后一场结束后，我与 Li-Wen Hsu 聊了聊如何把我准备展示的工作用于 FreeBSD CI 流程中的性能回归测试。

开发者峰会第二天以我的演讲开场，我介绍了正在做的性能基准测试框架，用来测试内核补丁。大家对这个想法反响不错，随后与其他开发者的讨论也很有启发。之后，我去听了 Ruslan 介绍 hwt 的演讲，这是一个面向 FreeBSD 的硬件性能跟踪框架。演讲结束后，我找 Ruslan 碰头，讨论如何为 hwt 增加 Intel 性能跟踪支持。闪电演讲到此结束，午休之后，我与 Christos Margiolis 结对写代码，一直忙到下午过半。

次日以 Paula Alexandra Silva 的主题演讲开场。主题演讲结束后，我去听 Walter Belgers 的演讲，听了不少 BSD 早期历史的故事和轶事。接下来是 Otto Moerbeek 讲 OpenBSD 的 malloc。能聆听安全堆内存分配器先驱的讲座，我感到十分荣幸；演讲内容翔实，深入剖析了堆分配器如何在运行时防止有人恶意利用常见的 C 内存管理错误。在会场外拍完全体合影、匆匆吃过午饭后，我去听了 Hiroki Sato 讲 USB 调试功能的演讲。演讲非常精彩：现代硬件上已经没法再用串口调试，得知有了新的方式来调试运行中的机器，我很振奋。演讲结束后，我与 Christos 结对写了会儿代码，随后去听 Toshaan 讲如何在 POWER 架构上运行 FreeBSD。当天最后是附近场地一场很棒的社交活动。

第二天以 Phillip Bueller 的精彩演讲开场，讲的是 EuroBSDcon 的历史。之后，我去听 Eirik Øverby 的演讲，了解 Modirum 的最新探索。接下来是 Christos 讲 kinst，这是一个可以跟踪任意指令的新 DTrace provider。他介绍了自己方法的大致架构和几个常见用例，并引发了一场有趣而持久的技术讨论。随后，我去听 Kirk 讲 gunion。演讲很有意思，很好地概述了 GEOM，也介绍了 gunion 的几种实用场景。我听的下一场是 Yan Ka Chiu 的演讲，介绍他正在开发的 OCI 兼容 FreeBSD 容器运行时。演讲中有许多精彩的短视频演示，展示了该运行时的功能。

我深深感谢 FreeBSD 基金会资助我参加这次会议。这是一次很棒的经历，我得以与 FreeBSD 社区的其他成员交流，并讨论今后的工作。
