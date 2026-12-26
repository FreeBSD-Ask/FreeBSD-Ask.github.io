+++
title = "基金会来信：令人期待的这一年！"
template = "page.html"
weight = 579
date = 2026-12-20T05:57:03+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/freebsd-journal-cn/edit/main/2016-0102/letter-from-the-foundation.md"
nav_key = "journal/2016-0102/letter-from-the-foundation.md"
edit_path = "2016-0102/letter-from-the-foundation.md"
updated = "2026-12-20T05:57:03+08:00"
prev = { title = "Ports 报告", path = "@/journal/2016-0102/ports-report.md" }
next = { title = "活动日历", path = "@/journal/2016-0102/events-calendar.md" }
font_preload = [5, 6, 7, 8, 9, 12, 13, 27, 28, 29, 30, 257]
critical_text = "基金会来信：令人期待的这一年！\n基金会来信：令人期待的这一年！ 原文：Foundation Letter 作者： George Neville Neil 2016 年的第一期带来了三篇精彩文章。《文件系统基准测试的注意事项》探讨了常常被忽视的话题。许多人以为自己知道如何衡量系统性能，但大多数人都错了。撰写关于文件系统基准测试的奠基性文章，以教育更广泛的技术社区，是我们最重要的目标之一。 安全研究人员熟悉并在系统中使用模糊测试寻找安全漏洞，但这种方法可以更广泛地应用，并已成为寻找缺陷和改进系统的通用工具。Peter Holm 用非常个人化的视角，概述了他构建并应用于 FreeBSD 内核的工具，而该工具实际上适用于任何软件。 本月的最后一篇文章探讨较为流行的分布式协调系统 Zookeeper，相信你会读得津津有味。作者 Steven Kreuzer 不仅使用 Zookeeper，还维护着 FreeBSD Ports 系统中对应的 Port。 2016 年的《期刊》将推出对 FreeBSD 社区成员的访谈。Dru Lavigne 是《期刊》编辑委员会成员，也是《期刊》历史专栏和日历专栏的作者，她将采访 Allan Jude——后者最近与人合著了一本关于 ZFS 的书。这一年里，我们将陆续呈现对更多社区成员的访谈，了解是什么吸引他们来到 FreeBSD，以及他们从项目中获得了什么、又回馈了什么。 也别错过本期的信息专栏\n基金会来信：令人期待的这一年！\nFreeBSD 期刊\n编辑日志\n目录\n基金会来信\n活动日历\n读者来信：痛苦的抉择\n用 Sylve 整合家庭实验室\n使用 FreeBSD 计算资源开展云运维\n用户空间中的 USB\n在 FreeBSD 上进行可审计的凭证泄露检查，无需发送完整密码\nEuroBSDCon 参会报告\n基金会来信\n活动日历\n使用 CHERI 调试\nFreeBSD 上的现代 Java\n来吧，友好的 SBOM\nFreeBSD WiFi 开发第三部分：调试\n打包、CloudInit，以及重温“好的、坏的和丑陋的”\n读者来信\n基金会来信"
+++
# 基金会来信：令人期待的这一年！ {#基金会来信-令人期待的这一年}

- 原文：[Foundation Letter](https://freebsdfoundation.org/wp-content/uploads/2016/03/Letter-From-the-Foundation.pdf)
- 作者：**George Neville-Neil**

2016 年的第一期带来了三篇精彩文章。《文件系统基准测试的注意事项》探讨了常常被忽视的话题。许多人以为自己知道如何衡量系统性能，但大多数人都错了。撰写关于文件系统基准测试的奠基性文章，以教育更广泛的技术社区，是我们最重要的目标之一。

安全研究人员熟悉并在系统中使用模糊测试寻找安全漏洞，但这种方法可以更广泛地应用，并已成为寻找缺陷和改进系统的通用工具。Peter Holm 用非常个人化的视角，概述了他构建并应用于 FreeBSD 内核的工具，而该工具实际上适用于任何软件。

本月的最后一篇文章探讨较为流行的分布式协调系统 Zookeeper，相信你会读得津津有味。作者 Steven Kreuzer 不仅使用 Zookeeper，还维护着 FreeBSD Ports 系统中对应的 Port。

2016 年的《期刊》将推出对 FreeBSD 社区成员的访谈。Dru Lavigne 是《期刊》编辑委员会成员，也是《期刊》历史专栏和日历专栏的作者，她将采访 Allan Jude——后者最近与人合著了一本关于 ZFS 的书。这一年里，我们将陆续呈现对更多社区成员的访谈，了解是什么吸引他们来到 FreeBSD，以及他们从项目中获得了什么、又回馈了什么。

也别错过本期的信息专栏，其中包括 Simon Gerraty 撰写的一篇新书评，评的是 Joseph Kong 所著的《FreeBSD 设备驱动程序开发》——写给无畏者的指南。

新年伊始的这期，我们迎来《期刊》的新专栏作者。Steven Kreuzer 从 Glen Barber 手中接过 SVN 动态专栏——随着 FreeBSD 11.0 的临近，Glen 需要更多时间处理发行工程任务。Glen 加入我们是一件乐事，感谢他两年来贡献的精彩专栏，接力棒交到 Steven 手中，我们相信他也会做得非常出色。

最后，我们通常不会在《期刊》中剧透，但有件事实在太令人激动，不得不提醒读者：今年晚些时候，我们将专门为 FreeBSD 11 推出一整期特刊——FreeBSD 11 是计划于今年夏天发布的最新版本。我们不会把特刊将包含的所有文章和盘托出，但希望大家密切关注这次新版本，当然也关注随后推出的《期刊》特刊。

此致敬礼，

**George Neville-Neil**

代表 FreeBSD 期刊编辑委员会
