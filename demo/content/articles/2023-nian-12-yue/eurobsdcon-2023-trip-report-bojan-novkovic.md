+++
title = "EuroBSDCon 2023 旅行报告——Bojan Novković"
template = "page.html"
weight = 77
date = 2023-11-27T02:10:34+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/Translated-articles/edit/main/2023-nian-12-yue/eurobsdcon-2023-trip-report-bojan-novkovic.md"
nav_key = "articles/2023-nian-12-yue/eurobsdcon-2023-trip-report-bojan-novkovic"
edit_path = "2023-nian-12-yue/eurobsdcon-2023-trip-report-bojan-novkovic.md"
updated = "2023-11-27T02:10:34+08:00"
prev = { title = "介绍来 FreeBSD 的学生", path = "@/articles/2023-nian-12-yue/introducing-students-to-freebsd.md" }
next = { title = "什么是开发播客？FreeBSD 项目的演变", path = "@/articles/2023-nian-12-yue/what-the-dev-podcast-the-evolution-of-the-freebsd-project.md" }
+++
# EuroBSDCon 2023 旅行报告——Bojan Novković {#eurobsdcon-2023-旅行报告——bojan-novkovic}

- 原文链接：<https://freebsdfoundation.org/blog/eurobsdcon-2023-trip-report-bojan-novkovic/>
- 作者：Bojan Novković
- 译者：Canvis-Me & ChatGPT

2023 年 10 月 20 日

今年，我有幸获得了 FreeBSD 基金会的差旅津贴，参加了在葡萄牙科英布拉举行的 EuroBSDcon。

我于 9 月 13 日抵达科英布拉，并在第二天参加了 FreeBSD 开发者峰会。峰会的第一天日程安排得很紧凑。在参加开幕会议并了解 FreeBSD 基金会团队的最新消息后，我与 Mark Johnston 会面，审查并提交了今年谷歌编程之夏项目中剩下的一些补丁。在附近的学生餐厅短暂用过午餐后，我参加了 Sergio 关于新的 FreeBSD.org 网站设计的演讲。

随后，Greg Wallace 介绍了 SWOT 分析的概念，并组织了一个互动环节。我们分成小组，集思广益，讨论了项目的优势、劣势等方面。这一天的最后一个环节是 Jordan Hubbard 关于 FreeBSD 项目早期历史的演讲，其中融入了他与该项目的个人历史。不幸的是，我的演讲被推迟到了第二天，因此在最后一场演讲后，我与 Li-Wen Hsu 讨论了我打算在 FreeBSD 的 CI 循环中用于性能回归测试的工作。

开发者峰会的第二天以一场关于我正在进行的旨在测试内核补丁的性能基准框架的演讲开始。这个想法得到了很好的响应，与其他开发人员的讨论也很有见地。之后，我参加了 Ruslan 关于 hwt 的演讲，这是一个用于 FreeBSD 的硬件性能跟踪框架。演讲后，我与 Ruslan 碰面，讨论了向 hwt 添加 Intel 性能跟踪支持的步骤。这标志着闪电演讲的结束，午餐休息后，我与 Christos Margiolis 结对进行了一个一直持续到下午的黑客会话。

接下来的一天以 Paula Alexandra Silva 的主题演讲开始。在主题演讲后，我参加了 Walter Belgers 的演讲，听取了关于 BSD 早期历史的各种故事和轶事。接下来是 Otto Moerbeek 关于 OpenBSD 的 malloc 的演讲。能够参加由安全堆内存分配器的先驱提供的讲座是一种荣幸，演讲充满了关于堆分配器在运行时防止对普通 C 内存管理错误的恶意滥用的机制的细节和见解。在会场外拍摄了全家福照片并短暂休息用午餐后，我参加了 Hiroki Sato 关于 USB 调试能力的演讲。演讲很棒，我对有一种新的调试实时机器的方式感到兴奋，因为在现代硬件上使用串口已经不再可能。演讲后，我与 Christos 进行了短暂的黑客会话。然后，我参加了 Toshaan 关于在 POWER 架构上运行 FreeBSD 的演讲。这一天在附近的场地结束了一场很棒的社交活动。

第二天以 Phillip Bueller 关于 EuroBSDcon 历史的精彩演讲开始。之后，我参加了 Eirik Øverby 的演讲，了解了 Modirum 的最新探索。接下来是 Christos 关于 kinst 的演讲，这是一个允许跟踪任意指令的新 DTrace provider 程序。他说了他的方法的一般架构和一些常见用例，并在与观众进行有趣而深入的技术讨论时引发了兴趣。在此之后，我参加了 Kirk 关于 gunion 的演讲。演讲非常有趣，它提供了对 GEOM 的良好概述以及 gunion 的几个有用的应用程序。我参加的下一个环节是 Yan Ka Chiu 关于他正在进行的 OCI 兼容 FreeBSD 容器运行时的演讲。演讲中充满了展示该运行时功能的出色短片。

我非常感谢 FreeBSD 基金会让我能够参加这次会议。这是一次极好的经历，让我能够与 FreeBSD 社区的其他成员建立联系，并讨论未来的工作。
