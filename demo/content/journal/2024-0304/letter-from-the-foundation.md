+++
title = "基金会来信"
template = "page.html"
weight = 110
date = 2026-12-15T22:28:34+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/freebsd-journal-cn/edit/main/2024-0304/letter-from-the-foundation.md"
nav_key = "journal/2024-0304/letter-from-the-foundation.md"
edit_path = "2024-0304/letter-from-the-foundation.md"
updated = "2026-12-15T22:28:34+08:00"
prev = { title = "EuroBSDCon 2023", path = "@/journal/2024-0304/eurobsdcon-2023.md" }
next = { title = "活动日历", path = "@/journal/2024-0304/march-april-2024-events-calendar.md" }
font_preload = [5, 6, 7, 8, 9, 12, 13, 14, 27, 28, 29, 30, 257]
critical_text = "基金会来信\n基金会来信 原文：Letter from the Foundation 欢迎阅读 3/4 月刊《FreeBSD 期刊》！本期主题是开发，无论是 FreeBSD 本身的开发，还是以 FreeBSD 为平台开发其他软件。开篇是 Navdeep Parhar 撰写的 FreeBSD 内核开发实用指南，介绍了一套灵活而稳健的环境，借助虚拟机并使用 PCI 直通开发设备驱动。接着，Ben Cooksley 揭开 KDE CI 系统的面纱，概述 KDE 项目如何在 FreeBSD 上测试变更。Tom Jones 介绍 LLVM 调试器（lldb）的内核调试支持，并举例说明如何用 lua 编写新命令扩展 lldb。最后，Mark Johnston 讲述 makefs 工具支持 ZFS 的故事——这一功能对用户和开发者都颇为实用，而 Mark 正是借助 FreeBSD 独特的开发环境实现了它。 会议是交流开发心得的绝佳场所，无论是演讲间的走廊交流，还是晚间聚餐。Olivier Certner 带我们回顾在葡萄牙科英布拉举办的 EuroBSDCon 2023。今年安排了一系列 BSD 会议，包括 AsiaBSDCon（刚刚结束）、5/6 月在加拿大渥太华举办的 BSDCan，以及 9 月在爱尔兰都柏林举办的 EuroBSDCon。 一如既往，我们乐于倾听读者的声音。如果你对我们的文章有反馈、对未来文\n基金会来信\nFreeBSD 期刊\n编辑日志\n目录\n基金会来信\n活动日历\n读者来信：痛苦的抉择\n用 Sylve 整合家庭实验室\n使用 FreeBSD 计算资源开展云运维\n用户空间中的 USB\n在 FreeBSD 上进行可审计的凭证泄露检查，无需发送完整密码\nEuroBSDCon 参会报告\n基金会来信\n活动日历\n使用 CHERI 调试\nFreeBSD 上的现代 Java\n来吧，友好的 SBOM\nFreeBSD WiFi 开发第三部分：调试\n打包、CloudInit，以及重温“好的、坏的和丑陋的”\n读者来信\n基金会来信"
+++
# 基金会来信 {#基金会来信}

- 原文：[Letter from the Foundation](https://freebsdfoundation.org/our-work/journal/browser-based-edition/development-workflow-and-ci/letter-from-the-foundation)

欢迎阅读 3/4 月刊《FreeBSD 期刊》！本期主题是开发，无论是 FreeBSD 本身的开发，还是以 FreeBSD 为平台开发其他软件。开篇是 Navdeep Parhar 撰写的 FreeBSD 内核开发实用指南，介绍了一套灵活而稳健的环境，借助虚拟机并使用 PCI 直通开发设备驱动。接着，Ben Cooksley 揭开 KDE CI 系统的面纱，概述 KDE 项目如何在 FreeBSD 上测试变更。Tom Jones 介绍 LLVM 调试器（lldb）的内核调试支持，并举例说明如何用 lua 编写新命令扩展 lldb。最后，Mark Johnston 讲述 makefs 工具支持 ZFS 的故事——这一功能对用户和开发者都颇为实用，而 Mark 正是借助 FreeBSD 独特的开发环境实现了它。

会议是交流开发心得的绝佳场所，无论是演讲间的走廊交流，还是晚间聚餐。Olivier Certner 带我们回顾在葡萄牙科英布拉举办的 EuroBSDCon 2023。今年安排了一系列 BSD 会议，包括 AsiaBSDCon（刚刚结束）、5/6 月在加拿大渥太华举办的 BSDCan，以及 9 月在爱尔兰都柏林举办的 EuroBSDCon。

一如既往，我们乐于倾听读者的声音。如果你对我们的文章有反馈、对未来文章主题有建议，或者有兴趣撰稿，请通过 <info@freebsdjournal.com> 联系我们。

**John Baldwin**
《FreeBSD 期刊》编委会主席
