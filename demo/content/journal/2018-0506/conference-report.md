+++
title = "会议报告"
template = "page.html"
weight = 438
date = 2026-12-15T18:15:55+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/freebsd-journal-cn/edit/main/2018-0506/conference-report.md"
nav_key = "journal/2018-0506/conference-report.md"
edit_path = "2018-0506/conference-report.md"
updated = "2026-12-15T18:15:55+08:00"
prev = { title = "选择 FreeBSD 作为生产环境", path = "@/journal/2018-0506/choosing-freebsd-as-a-production-environment.md" }
next = { title = "活动日历", path = "@/journal/2018-0506/events-calendar.md" }
font_preload = [5, 6, 7, 9, 12, 13, 27, 28, 29, 30, 257]
critical_text = "会议报告\n会议报告 原文：Conference Report AsiaBSDCon 2018 这是我第一次参加大型国际会议，体验确实超出了我的期望。我在论文会议开始前一天到达东京，因为我也想参加 bhyvecon 会议。bhyvecon 是关于 FreeBSD 管理程序 bhyve 的会议，这是我后来提交的论文主题。在主 AsiaBSDCon 会议上，我非常兴奋有机会与其他参会者谈论我将 bhyve 移植到 ARMv8 A 架构的工作。项目正在进行中，我收到的问题帮助我更清晰地概述项目的近期目标。 主题演讲是一个亮点。我喜欢内核编程，参加讲座后，我能更清楚地理解 anykernels 和 unikernels 的意义和目的。 我在 AsiaBSDCon 遇到的人对他们各种项目都充满热情，我非常喜欢这次会议，等不及明年再参加了。 AsiaBSDCon 2018 是我第一次参加 BSD 会议，太棒了。我遇到了很多来自 BSD 社区的人，了解到很多有趣的项目。 我到达东京的第二天，参加了 bhyvecon，一个 BSD 用户谈论 bhyve（FreeBSD 的管理程序）的会议。因为我工作的项目与 bhyve 相关，我知道那将是发现新事物以及与 bhyve 用户见面和交谈的绝佳机会。确实是一次有趣的经历。 我参加了两天的论文演讲。看到这么多人为 BSD 产品开发如此有趣的功能并谈论新功能和项目想法，\n会议报告\nAsiaBSDCon 2018\nFreeBSD 期刊\n编辑日志\n目录\n基金会来信\n活动日历\n读者来信：痛苦的抉择\n用 Sylve 整合家庭实验室\n使用 FreeBSD 计算资源开展云运维\n用户空间中的 USB\n在 FreeBSD 上进行可审计的凭证泄露检查，无需发送完整密码\nEuroBSDCon 参会报告\n基金会来信\n活动日历\n使用 CHERI 调试\nFreeBSD 上的现代 Java\n来吧，友好的 SBOM\nFreeBSD WiFi 开发第三部分：调试\n打包、CloudInit，以及重温“好的、坏的和丑陋的”\n读者来信\n基金会来信"
+++
# 会议报告 {#会议报告}

- 原文：[Conference Report](https://freebsdfoundation.org/wp-content/uploads/2018/06/Conference-Report.pdf)

## AsiaBSDCon 2018 {#asiabsdcon-2018}

这是我第一次参加大型国际会议，体验确实超出了我的期望。我在论文会议开始前一天到达东京，因为我也想参加 bhyvecon 会议。bhyvecon 是关于 FreeBSD 管理程序 bhyve 的会议，这是我后来提交的论文主题。在主 AsiaBSDCon 会议上，我非常兴奋有机会与其他参会者谈论我将 bhyve 移植到 ARMv8-A 架构的工作。项目正在进行中，我收到的问题帮助我更清晰地概述项目的近期目标。

主题演讲是一个亮点。我喜欢内核编程，参加讲座后，我能更清楚地理解 anykernels 和 unikernels 的意义和目的。

我在 AsiaBSDCon 遇到的人对他们各种项目都充满热情，我非常喜欢这次会议，等不及明年再参加了。

---

**Alexandru Elisei** 正在 University Politehnica of Bucharest 攻读计算机科学学士学位。他对计算机和开源软件充满热情，并为多个开源项目出过力，包括 Moodle 和 Gentoo。

---

AsiaBSDCon 2018 是我第一次参加 BSD 会议，太棒了。我遇到了很多来自 BSD 社区的人，了解到很多有趣的项目。

我到达东京的第二天，参加了 bhyvecon，一个 BSD 用户谈论 bhyve（FreeBSD 的管理程序）的会议。因为我工作的项目与 bhyve 相关，我知道那将是发现新事物以及与 bhyve 用户见面和交谈的绝佳机会。确实是一次有趣的经历。

我参加了两天的论文演讲。看到这么多人为 BSD 产品开发如此有趣的功能并谈论新功能和项目想法，令人惊叹。我有机会展示我为“bhyve 的 Save and Restore 功能”项目所做的工作，这是 University POLITEHNICA of Bucharest 的一个进行中的项目。这个特定功能允许你快照 bhyve 客户机并在未来恢复保存的状态——这是迈向实时迁移功能的重要第一步。在 AsiaBSDCon 2018 上我展示了“bhyve 的 Save and Restore 功能”项目的两个新功能。第一个与保存和恢复虚拟设备状态有关，第二个与保存和恢复 AMD CPU 的虚拟机 CPU 状态有关。

我发现很有趣的是，会议上有些使用类 BSD 操作系统的项目代表，你可以与他们的开发者互动。我非常喜欢的一个项目是用树莓派上的 FreeBSD 控制玩具车。

---

**Elena Mihailescu** 目前正在 University POLITEHNICA of Bucharest 自动控制与计算机科学学院攻读复杂网络安全硕士学位。她的兴趣领域包括操作系统内部和计算机安全。她于 2017 年 9 月开始从事 FreeBSD 虚拟化工作，当时她开始为 AMD CPU 实现 bhyve 的 Save and Restore 功能。
