+++
title = "会议报告：FreeBSD 供应商峰会"
template = "page.html"
weight = 286
date = 2026-12-21T17:23:06+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/freebsd-journal-cn/edit/main/2021-0304/freebsd-vendor-summit.md"
nav_key = "journal/2021-0304/freebsd-vendor-summit.md"
edit_path = "2021-0304/freebsd-vendor-summit.md"
updated = "2026-12-21T17:23:06+08:00"
prev = { title = "OpenZFS 中的 Zstandard 压缩", path = "@/journal/2021-0304/zstandard-compression-in-openzfs.md" }
next = { title = "Git 不够吗？", path = "@/journal/2021-0304/practical-ports-cant-git-enough.md" }
font_preload = [5, 6, 7, 9, 12, 13, 27, 28, 29, 30, 257]
critical_text = "会议报告：FreeBSD 供应商峰会\n会议报告：FreeBSD 供应商峰会 原文：Conference Report: FreeBSD Vendor Summit 作者： Anne Dickison 开发者和供应商峰会是 FreeBSD 社区的核心。它们为面对面的讨论、集体决策和至关重要的 bug 修复提供了急需的途径。FreeBSD 峰会的组织者，包括 FreeBSD 基金会的成员，很快意识到 2020 年的线下活动将无法举行。考虑到这一点，组织者开始筹备 2020 FreeBSD 供应商峰会，这是首次线上举办。该峰会于 2020 年 11 月 11 日至 13 日举行，包含 3 场半天会议，内容涵盖供应商讲座和讨论主题。《FreeBSD 期刊》编辑委员会主席 John Baldwin 担任了此次活动的主持人。会议除了录制，还在 YouTube 上现场直播。11 月 11 日星期三，John 首先致欢迎辞，随后 FreeBSD 基金会执行董事 Deb Goodkin 作了工作汇报。接下来是供应商讲座：倍福的 Heiko Wilke、Seagate 的 Muhammad Ahmad 和 ARM 的 Andrew Wafaa。紧接着，Ed Maste 主持了当天的第一场讨论会，讨论了 ARM64 路线图，包括将平台升至一级架构。第一天的议程以 Peter Grehan 和 John Baldwin 主持的 bhyve 讨\n会议报告：FreeBSD 供应商峰会\nFreeBSD 期刊\n编辑日志\n目录\n基金会来信\n活动日历\n读者来信：痛苦的抉择\n用 Sylve 整合家庭实验室\n使用 FreeBSD 计算资源开展云运维\n用户空间中的 USB\n在 FreeBSD 上进行可审计的凭证泄露检查，无需发送完整密码\nEuroBSDCon 参会报告\n基金会来信\n活动日历\n使用 CHERI 调试\nFreeBSD 上的现代 Java\n来吧，友好的 SBOM\nFreeBSD WiFi 开发第三部分：调试\n打包、CloudInit，以及重温“好的、坏的和丑陋的”\n读者来信\n基金会来信"
+++
# 会议报告：FreeBSD 供应商峰会 {#会议报告-freebsd-供应商峰会}

- 原文：[Conference Report: FreeBSD Vendor Summit](https://freebsdfoundation.org/wp-content/uploads/2021/05/FreeBSd-Vendor-Summit.pdf)
- 作者：**Anne Dickison**

开发者和供应商峰会是 FreeBSD 社区的核心。它们为面对面的讨论、集体决策和至关重要的 bug 修复提供了急需的途径。FreeBSD 峰会的组织者，包括 FreeBSD 基金会的成员，很快意识到 2020 年的线下活动将无法举行。考虑到这一点，组织者开始筹备 2020 FreeBSD 供应商峰会，这是首次线上举办。该峰会于 2020 年 11 月 11 日至 13 日举行，包含 3 场半天会议，内容涵盖供应商讲座和讨论主题。《FreeBSD 期刊》编辑委员会主席 John Baldwin 担任了此次活动的主持人。会议除了录制，还在 YouTube 上现场直播。11 月 11 日星期三，John 首先致欢迎辞，随后 FreeBSD 基金会执行董事 Deb Goodkin 作了工作汇报。接下来是供应商讲座：倍福的 Heiko Wilke、Seagate 的 Muhammad Ahmad 和 ARM 的 Andrew Wafaa。紧接着，Ed Maste 主持了当天的第一场讨论会，讨论了 ARM64 路线图，包括将平台升至一级架构。第一天的议程以 Peter Grehan 和 John Baldwin 主持的 bhyve 讨论会结束。

第二天开始时，John Baldwin 欢迎大家回来并介绍了当天的议程。首先发言的是 Axiado 的 Axel Kloth，随后是 SimPRO 的 Jonathan Eastgate，接着是 Klara Systems 的 Allan Jude 和 Sabina Anaja。当天以一场热烈的讨论会结束，由 FreeBSD 基金会的技术总监兼核心团队成员 Ed Maste 和另一位核心团队成员 Warner Losh 共同主持，讨论了项目迁移到 Git 的问题，以及这一转变对供应商而言意味着什么。与会者可以通过活动频道、峰会 Slack 频道或 YouTube 直播参与讨论会和 Q&A 环节。

第三天的开场与第二天类似：简短的欢迎词和议程介绍。首先发言的是 NetApp 的 Alexander Sideropoulos。接下来是 Ed Maste、John Baldwin 以及 FreeBSD 基金会董事会兼核心团队成员 George Neville-Neil 主持的一向富有成效的 13.0 规划会议。短暂休息后，另一场富有成果的讨论会围绕 14.0 发行版的规划展开。Luca Pizzamiglio 以一场关于“基于容器的服务网格在 FreeBSD 上的实现”的讲座为峰会的技术部分收尾。当天最后一场讲座结束后，参会者受邀参加单独的社交时段，有更多机会与其他与会者交流。

可以在 2020 年 11 月 FreeBSD 供应商峰会的 Wiki 页面上查看各场视频、笔记以及整个直播的录像。下一次在线 FreeBSD 开发者峰会定于 2021 年 6 月 9 日至 11 日举行，现在注册已开放。

---

**Anne Dickison** 是 FreeBSD 基金会的营销总监。
